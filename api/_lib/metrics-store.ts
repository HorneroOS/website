import { createHmac } from 'node:crypto';
import { list, put } from '@vercel/blob';

export type DownloadBucket = 'iso' | 'vm';

export interface MediaDailyPoint {
  date: string;
  iso: number;
  vm: number;
  total: number;
}

export interface MediaDownloadStats {
  iso: number;
  vm: number;
  total: number;
  last30Days: number;
  daily: MediaDailyPoint[];
  store: 'upstash' | 'vercel-blob' | 'unconfigured';
}

const BOT_PATTERN =
  /bot\b|crawl|spider|slurp|uptime|pingdom|statuscake|datadog|newrelic|headless|lighthouse|pa11y|pagespeed|facebookexternalhit|twitterbot|discordbot|telegrambot|whatsapp|slackbot|linkedinbot|embedly|quora link preview|applebot|bytespider|gptbot|claudebot|petalbot|semrush|ahrefs|mj12bot|dotbot|yandex|baiduspider/i;

const DAY_MS = 24 * 60 * 60 * 1000;

export function utcDayString(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Filter out non-download probes:
 * - Only GET requests count (HEAD redirects cleanly without incrementing).
 * - Known crawlers / link previews / uptime monitors are excluded.
 * - Multi-connection HTTP Range chunks beyond byte 0 are excluded so a single
 *   download manager transfer counts once rather than once per chunk.
 * - Legitimate CLI downloaders (curl, wget, aria2, quickget) are allowed.
 */
export function shouldCountDownload(request: Request): boolean {
  if (request.method !== 'GET') return false;

  const ua = request.headers.get('user-agent') ?? '';
  if (BOT_PATTERN.test(ua)) return false;

  const range = request.headers.get('range');
  if (range) {
    const normalized = range.trim().toLowerCase();
    if (!normalized.startsWith('bytes=0-')) return false;
  }

  return true;
}

/**
 * Compute an irreversible 64-bit daily token for deduplication.
 * Uses a rotating daily salt derived from server-side credentials so no IP
 * address is ever stored or linkable across calendar days.
 */
export function computeDailyToken(ip: string, bucket: DownloadBucket, day: string): string {
  const seed =
    process.env.METRICS_SALT_SECRET ??
    process.env.UPSTASH_REDIS_REST_TOKEN ??
    process.env.KV_REST_API_TOKEN ??
    process.env.BLOB_READ_WRITE_TOKEN ??
    'hornero-ephemeral-fallback';

  const dailySalt = createHmac('sha256', seed).update(`hornero-dl-salt:${day}`).digest();
  return createHmac('sha256', dailySalt).update(`${ip}|${bucket}`).digest('hex').slice(0, 16);
}

export function extractClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return 'unknown';
}

interface UpstashConfig {
  url: string;
  token: string;
}

function getUpstashConfig(): UpstashConfig | null {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ''), token };
}

async function upstashPipeline(
  cfg: UpstashConfig,
  commands: Array<Array<string | number>>,
  timeoutMs: number,
): Promise<Array<{ result?: unknown; error?: string }>> {
  const res = await fetch(`${cfg.url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) {
    throw new Error(`Upstash pipeline HTTP ${res.status}`);
  }
  return (await res.json()) as Array<{ result?: unknown; error?: string }>;
}

/**
 * Record an anonymous daily-deduplicated download.
 * Never throws: download redirects must succeed even if metrics storage is
 * transiently unavailable.
 */
export async function recordDownload(bucket: DownloadBucket, request: Request): Promise<void> {
  if (!shouldCountDownload(request)) return;

  const day = utcDayString();
  const token = computeDailyToken(extractClientIp(request), bucket, day);

  const upstash = getUpstashConfig();
  if (upstash) {
    try {
      // Atomic 24h dedup via SET NX EX; only increment totals when new today.
      const dedupKey = `hornero:dl:seen:${bucket}:${day}:${token}`;
      const [seenRes] = await upstashPipeline(upstash, [['SET', dedupKey, '1', 'EX', 86400, 'NX']], 1500);
      if (seenRes?.result === 'OK') {
        await upstashPipeline(
          upstash,
          [
            ['INCR', `hornero:dl:total:${bucket}`],
            ['INCR', `hornero:dl:day:${day}:${bucket}`],
            ['EXPIRE', `hornero:dl:day:${day}:${bucket}`, 60 * 60 * 24 * 180],
          ],
          1500,
        );
      }
    } catch {
      // Best-effort metrics; never block the user's download.
    }
    return;
  }

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const pathname = `metrics/dl/${bucket}/${day}/${token}`;
      await Promise.race([
        put(pathname, '1', {
          access: 'public',
          allowOverwrite: true,
          addRandomSuffix: false,
          contentType: 'text/plain',
          cacheControlMaxAge: 60,
        }),
        new Promise<never>((_, reject) => {
          setTimeout(() => reject(new Error('blob-metrics-timeout')), 1500);
        }),
      ]);
    } catch {
      // Best-effort metrics; never block the user's download.
    }
  }
}

export async function readDownloadStats(): Promise<MediaDownloadStats> {
  const now = new Date();
  const chronologicalDays: string[] = [];
  for (let i = 29; i >= 0; i -= 1) {
    chronologicalDays.push(utcDayString(new Date(now.getTime() - i * DAY_MS)));
  }

  const upstash = getUpstashConfig();
  if (upstash) {
    try {
      const commands: Array<Array<string | number>> = [
        ['GET', 'hornero:dl:total:iso'],
        ['GET', 'hornero:dl:total:vm'],
      ];
      for (const day of chronologicalDays) {
        commands.push(['GET', `hornero:dl:day:${day}:iso`]);
        commands.push(['GET', `hornero:dl:day:${day}:vm`]);
      }
      const results = await upstashPipeline(upstash, commands, 3500);
      const iso = Number(results[0]?.result ?? 0) || 0;
      const vm = Number(results[1]?.result ?? 0) || 0;
      let last30Days = 0;
      const daily: MediaDailyPoint[] = chronologicalDays.map((date, idx) => {
        const dayIso = Number(results[2 + idx * 2]?.result ?? 0) || 0;
        const dayVm = Number(results[2 + idx * 2 + 1]?.result ?? 0) || 0;
        const dayTotal = dayIso + dayVm;
        last30Days += dayTotal;
        return { date, iso: dayIso, vm: dayVm, total: dayTotal };
      });
      return { iso, vm, total: iso + vm, last30Days, daily, store: 'upstash' };
    } catch {
      return { iso: 0, vm: 0, total: 0, last30Days: 0, daily: [], store: 'upstash' };
    }
  }

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const dailyMap = new Map<string, { iso: number; vm: number }>();
      for (const day of chronologicalDays) {
        dailyMap.set(day, { iso: 0, vm: 0 });
      }
      let iso = 0;
      let vm = 0;
      let last30Days = 0;
      let cursor: string | undefined;
      let pages = 0;

      do {
        const page = await list({ prefix: 'metrics/dl/', limit: 1000, cursor });
        for (const blob of page.blobs) {
          // Path format: metrics/dl/<bucket>/<YYYY-MM-DD>/<token>
          const parts = blob.pathname.split('/');
          const bucket = parts[2];
          const day = parts[3];
          if (bucket === 'iso') {
            iso += 1;
            const entry = day ? dailyMap.get(day) : undefined;
            if (entry) {
              entry.iso += 1;
              last30Days += 1;
            }
          } else if (bucket === 'vm') {
            vm += 1;
            const entry = day ? dailyMap.get(day) : undefined;
            if (entry) {
              entry.vm += 1;
              last30Days += 1;
            }
          }
        }
        cursor = page.hasMore ? page.cursor : undefined;
        pages += 1;
      } while (cursor && pages < 50);

      const daily: MediaDailyPoint[] = chronologicalDays.map((date) => {
        const entry = dailyMap.get(date) ?? { iso: 0, vm: 0 };
        return { date, iso: entry.iso, vm: entry.vm, total: entry.iso + entry.vm };
      });
      return { iso, vm, total: iso + vm, last30Days, daily, store: 'vercel-blob' };
    } catch {
      return { iso: 0, vm: 0, total: 0, last30Days: 0, daily: [], store: 'vercel-blob' };
    }
  }

  return { iso: 0, vm: 0, total: 0, last30Days: 0, daily: [], store: 'unconfigured' };
}
