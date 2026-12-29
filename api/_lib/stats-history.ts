export interface GitHubRelease {
  tag_name?: string;
  draft?: boolean;
  published_at?: string | null;
  created_at?: string | null;
  assets?: Array<{ download_count?: number }>;
}

export interface ReleaseEntry {
  date: string;
  downloads: number;
}

export interface ReleaseTimelinePoint {
  date: string;
  total: number;
  byRepo: Record<string, number>;
  releases: number;
}

export interface ReleasesTimelineResult {
  releasesTimeline: ReleaseTimelinePoint[];
  releasesByRepo: Record<string, number>;
}

const ISO_DATE_PREFIX = /^\d{4}-\d{2}-\d{2}/;
const DAILY_ROLLUP_THRESHOLD = 150;

export function extractReleaseDate(release: GitHubRelease): string | null {
  if (release.draft) return null;
  const raw = release.published_at ?? release.created_at ?? '';
  if (!ISO_DATE_PREFIX.test(raw)) return null;
  return raw.slice(0, 10);
}

export function sumReleaseDownloads(release: GitHubRelease): number {
  let total = 0;
  for (const asset of release.assets ?? []) {
    total += Number(asset.download_count ?? 0) || 0;
  }
  return total;
}

/**
 * Aggregate per-release asset download counts chronologically across repos.
 * Keeps daily UTC granularity while the series stays compact, and rolls up
 * to YYYY-MM only if distinct dates ever exceed DAILY_ROLLUP_THRESHOLD so
 * /api/stats stays under ~15 KB.
 */
export function buildReleasesTimeline(
  repos: readonly string[],
  perRepo: Record<string, readonly ReleaseEntry[]>,
): ReleasesTimelineResult {
  const releasesByRepo: Record<string, number> = {};
  for (const repo of repos) {
    releasesByRepo[repo] = 0;
  }

  const allDates = new Set<string>();
  for (const repo of repos) {
    for (const entry of perRepo[repo] ?? []) {
      if (ISO_DATE_PREFIX.test(entry.date)) {
        allDates.add(entry.date.slice(0, 10));
      }
    }
  }
  const bucketKey = (date: string) =>
    allDates.size > DAILY_ROLLUP_THRESHOLD ? date.slice(0, 7) : date.slice(0, 10);

  const byKey = new Map<string, ReleaseTimelinePoint>();

  for (const repo of repos) {
    for (const entry of perRepo[repo] ?? []) {
      if (!ISO_DATE_PREFIX.test(entry.date)) continue;
      const key = bucketKey(entry.date);
      const count = Number(entry.downloads) || 0;
      releasesByRepo[repo] = (releasesByRepo[repo] ?? 0) + count;

      let point = byKey.get(key);
      if (!point) {
        point = { date: key, total: 0, byRepo: {}, releases: 0 };
        byKey.set(key, point);
      }
      point.total += count;
      point.releases += 1;
      if (count > 0) {
        point.byRepo[repo] = (point.byRepo[repo] ?? 0) + count;
      }
    }
  }

  const releasesTimeline = [...byKey.values()].sort((a, b) => a.date.localeCompare(b.date));
  return { releasesTimeline, releasesByRepo };
}
