import assert from 'node:assert/strict';
import test from 'node:test';
import { readDownloadStats, recordDownload, utcDayString } from '../api/_lib/metrics-store.ts';
import {
  buildReleasesTimeline,
  extractReleaseDate,
  sumReleaseDownloads,
} from '../api/_lib/stats-history.ts';

test('extractReleaseDate skips drafts and prefers published_at', () => {
  assert.equal(
    extractReleaseDate({ draft: true, published_at: null, created_at: '2026-11-27T05:23:49Z' }),
    null,
  );
  assert.equal(
    extractReleaseDate({
      draft: false,
      published_at: '2026-12-17T10:00:00Z',
      created_at: '2026-12-16T08:00:00Z',
    }),
    '2026-12-17',
  );
  assert.equal(
    extractReleaseDate({ draft: false, published_at: null, created_at: '2026-12-10T01:02:03Z' }),
    '2026-12-10',
  );
  assert.equal(extractReleaseDate({ draft: false, published_at: null, created_at: null }), null);
});

test('sumReleaseDownloads sums asset download counts safely', () => {
  assert.equal(sumReleaseDownloads({ assets: [{ download_count: 12 }, { download_count: 30 }] }), 42);
  assert.equal(sumReleaseDownloads({ assets: [] }), 0);
  assert.equal(sumReleaseDownloads({}), 0);
});

test('buildReleasesTimeline aggregates chronologically and omits zero-download keys from byRepo', () => {
  const { releasesTimeline, releasesByRepo } = buildReleasesTimeline(
    ['hornero', 'greeter', 'shell'],
    {
      hornero: [
        { date: '2026-12-17', downloads: 33 },
        { date: '2026-12-17', downloads: 31 },
        { date: '2026-09-15', downloads: 15 },
      ],
      greeter: [
        { date: '2026-09-14', downloads: 89 },
        { date: '2026-12-17', downloads: 0 },
      ],
      shell: [{ date: '2026-12-22', downloads: 0 }],
    },
  );

  assert.deepEqual(releasesByRepo, { hornero: 79, greeter: 89, shell: 0 });
  assert.deepEqual(releasesTimeline, [
    { date: '2026-09-14', total: 89, byRepo: { greeter: 89 }, releases: 1 },
    { date: '2026-09-15', total: 15, byRepo: { hornero: 15 }, releases: 1 },
    { date: '2026-12-17', total: 64, byRepo: { hornero: 64 }, releases: 3 },
    { date: '2026-12-22', total: 0, byRepo: {}, releases: 1 },
  ]);
});

test('buildReleasesTimeline rolls up by month when distinct dates exceed 150', () => {
  const entries = Array.from({ length: 160 }, (_, i) => {
    const d = new Date(Date.UTC(2026, 0, 1) + i * 86400000).toISOString().slice(0, 10);
    return { date: d, downloads: 1 };
  });
  const { releasesTimeline, releasesByRepo } = buildReleasesTimeline(['hornero'], { hornero: entries });
  assert.equal(releasesByRepo.hornero, 160);
  assert.ok(releasesTimeline.length < 12);
  assert.match(releasesTimeline[0].date, /^\d{4}-\d{2}$/);
});

test('recordDownload sets 180-day EXPIRE and readDownloadStats returns 30 chronological days from Upstash', async () => {
  const prevUrl = process.env.UPSTASH_REDIS_REST_URL;
  const prevToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const prevFetch = globalThis.fetch;

  const calls = [];
  process.env.UPSTASH_REDIS_REST_URL = 'https://upstash.example';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'test-token';

  const today = utcDayString();
  const oldest = utcDayString(new Date(Date.now() - 29 * 86400000));

  globalThis.fetch = async (_url, init) => {
    const body = JSON.parse(String(init?.body ?? '[]'));
    calls.push(body);
    if (body.length === 1 && body[0][0] === 'SET') {
      return new Response(JSON.stringify([{ result: 'OK' }]), { status: 200 });
    }
    if (body.length === 3 && body[0][0] === 'INCR') {
      return new Response(JSON.stringify([{ result: 1 }, { result: 1 }, { result: 1 }]), { status: 200 });
    }
    const results = body.map((cmd) => {
      const key = String(cmd[1]);
      if (key === 'hornero:dl:total:iso') return { result: '19' };
      if (key === 'hornero:dl:total:vm') return { result: '17' };
      if (key === `hornero:dl:day:${oldest}:iso`) return { result: '2' };
      if (key === `hornero:dl:day:${today}:iso`) return { result: '3' };
      if (key === `hornero:dl:day:${today}:vm`) return { result: '4' };
      return { result: null };
    });
    return new Response(JSON.stringify(results), { status: 200 });
  };

  try {
    await recordDownload(
      'iso',
      new Request('https://horneroos.com/dl/iso', {
        headers: { 'user-agent': 'curl/8.10.0', 'x-forwarded-for': '203.0.113.7' },
      }),
    );

    const expireCall = calls.find((batch) => batch.some((cmd) => cmd[0] === 'EXPIRE'));
    assert.ok(expireCall, 'Expected an EXPIRE command batch');
    const expireCmd = expireCall.find((cmd) => cmd[0] === 'EXPIRE');
    assert.equal(expireCmd[2], 60 * 60 * 24 * 180);

    const stats = await readDownloadStats();
    assert.equal(stats.store, 'upstash');
    assert.equal(stats.iso, 19);
    assert.equal(stats.vm, 17);
    assert.equal(stats.total, 36);
    assert.equal(stats.daily.length, 30);
    assert.equal(stats.daily[0].date, oldest);
    assert.equal(stats.daily[0].iso, 2);
    assert.equal(stats.daily[0].vm, 0);
    assert.equal(stats.daily[0].total, 2);
    assert.equal(stats.daily[29].date, today);
    assert.equal(stats.daily[29].iso, 3);
    assert.equal(stats.daily[29].vm, 4);
    assert.equal(stats.daily[29].total, 7);
    assert.equal(stats.last30Days, 9);
  } finally {
    globalThis.fetch = prevFetch;
    if (prevUrl === undefined) delete process.env.UPSTASH_REDIS_REST_URL;
    else process.env.UPSTASH_REDIS_REST_URL = prevUrl;
    if (prevToken === undefined) delete process.env.UPSTASH_REDIS_REST_TOKEN;
    else process.env.UPSTASH_REDIS_REST_TOKEN = prevToken;
  }
});

test('readDownloadStats returns empty daily array when store is unconfigured', async () => {
  const prevUrl = process.env.UPSTASH_REDIS_REST_URL;
  const prevKvUrl = process.env.KV_REST_API_URL;
  const prevToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const prevKvToken = process.env.KV_REST_API_TOKEN;
  const prevBlob = process.env.BLOB_READ_WRITE_TOKEN;

  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.KV_REST_API_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  delete process.env.KV_REST_API_TOKEN;
  delete process.env.BLOB_READ_WRITE_TOKEN;

  try {
    const stats = await readDownloadStats();
    assert.equal(stats.store, 'unconfigured');
    assert.deepEqual(stats.daily, []);
  } finally {
    if (prevUrl !== undefined) process.env.UPSTASH_REDIS_REST_URL = prevUrl;
    if (prevKvUrl !== undefined) process.env.KV_REST_API_URL = prevKvUrl;
    if (prevToken !== undefined) process.env.UPSTASH_REDIS_REST_TOKEN = prevToken;
    if (prevKvToken !== undefined) process.env.KV_REST_API_TOKEN = prevKvToken;
    if (prevBlob !== undefined) process.env.BLOB_READ_WRITE_TOKEN = prevBlob;
  }
});
