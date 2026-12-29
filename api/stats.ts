import download from '../src/data/download.json' with { type: 'json' };
import playground from '../src/data/playground.json' with { type: 'json' };
import { readDownloadStats } from './_lib/metrics-store.js';
import {
  buildReleasesTimeline,
  extractReleaseDate,
  sumReleaseDownloads,
  type GitHubRelease,
  type ReleaseEntry,
  type ReleaseTimelinePoint,
} from './_lib/stats-history.js';

const DISPLAY_THRESHOLD = 100;
const GITHUB_ORG = 'HorneroOS';
const RELEASE_REPOS = ['hornero', 'installer', 'shell', 'config', 'greeter', 'plugins'];
const MAX_RELEASE_PAGES = 3;
const AUR_PACKAGES = [
  'hornero-shell',
  'hornero-config',
  'hornero-greeter',
  'hornero-greeter-greetd',
  'horneroctl-bin',
];

interface GitHubRepo {
  archived?: boolean;
  stargazers_count?: number;
  forks_count?: number;
}

interface AurPackageInfo {
  Name: string;
  Version: string;
  NumVotes: number;
  Popularity: number;
}

interface PkgstatsResponse {
  name?: string;
  samples?: number;
  count?: number;
  popularity?: number;
  startMonth?: number;
  endMonth?: number;
}

function githubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'horneroos-website-open-metrics',
  };
  const token = process.env.GITHUB_STATS_TOKEN ?? process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchRepoReleaseDownloads(
  repo: string,
  headers: Record<string, string>,
): Promise<{ ok: boolean; downloads: number; entries: ReleaseEntry[] }> {
  let ok = false;
  let downloads = 0;
  const entries: ReleaseEntry[] = [];

  for (let page = 1; page <= MAX_RELEASE_PAGES; page += 1) {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_ORG}/${repo}/releases?per_page=100&page=${page}`,
      {
        headers,
        signal: AbortSignal.timeout(4000),
      },
    );
    if (!res.ok) break;
    ok = true;
    const releases = (await res.json()) as GitHubRelease[];
    for (const rel of releases) {
      if (rel.draft) continue;
      const relDownloads = sumReleaseDownloads(rel);
      downloads += relDownloads;
      const date = extractReleaseDate(rel);
      if (date) {
        entries.push({ date, downloads: relDownloads });
      }
    }
    if (releases.length < 100) break;
  }

  return { ok, downloads, entries };
}

async function fetchGitHubStats(): Promise<{
  available: boolean;
  stars: number;
  forks: number;
  repositories: number;
  releaseDownloads: number;
  releasesTimeline: ReleaseTimelinePoint[];
  releasesByRepo: Record<string, number>;
}> {
  const headers = githubHeaders();

  const [reposRes, ...releaseResponses] = await Promise.allSettled([
    fetch(`https://api.github.com/orgs/${GITHUB_ORG}/repos?per_page=100&type=public`, {
      headers,
      signal: AbortSignal.timeout(4000),
    }),
    ...RELEASE_REPOS.map((repo) => fetchRepoReleaseDownloads(repo, headers)),
  ]);

  let available = false;
  let stars = 0;
  let forks = 0;
  let repositories = 0;
  let releaseDownloads = 0;
  const perRepo: Record<string, ReleaseEntry[]> = {};

  if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
    const repos = (await reposRes.value.json()) as GitHubRepo[];
    available = true;
    for (const repo of repos) {
      if (repo.archived) continue;
      repositories += 1;
      stars += Number(repo.stargazers_count ?? 0);
      forks += Number(repo.forks_count ?? 0);
    }
  }

  for (let i = 0; i < releaseResponses.length; i += 1) {
    const res = releaseResponses[i];
    const repo = RELEASE_REPOS[i];
    if (repo && res && res.status === 'fulfilled' && res.value.ok) {
      available = true;
      releaseDownloads += res.value.downloads;
      perRepo[repo] = res.value.entries;
    }
  }

  const { releasesTimeline, releasesByRepo } = buildReleasesTimeline(RELEASE_REPOS, perRepo);

  return {
    available,
    stars,
    forks,
    repositories,
    releaseDownloads,
    releasesTimeline,
    releasesByRepo,
  };
}

async function fetchAurStats(): Promise<{
  available: boolean;
  totalVotes: number;
  peakPopularity: number;
  packages: Array<{ name: string; version: string; votes: number; popularity: number }>;
}> {
  const query = AUR_PACKAGES.map((pkg) => `arg[]=${encodeURIComponent(pkg)}`).join('&');
  const res = await fetch(`https://aur.archlinux.org/rpc/v5/info?${query}`, {
    headers: { 'User-Agent': 'horneroos-website-open-metrics' },
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) {
    return { available: false, totalVotes: 0, peakPopularity: 0, packages: [] };
  }
  const data = (await res.json()) as { results?: AurPackageInfo[] };
  const rows = (data.results ?? []).map((pkg) => ({
    name: pkg.Name,
    version: pkg.Version,
    votes: Number(pkg.NumVotes ?? 0),
    popularity: Number(pkg.Popularity ?? 0),
  }));
  const totalVotes = rows.reduce((sum, item) => sum + item.votes, 0);
  const peakPopularity = rows.reduce((max, item) => Math.max(max, item.popularity), 0);
  return { available: true, totalVotes, peakPopularity, packages: rows };
}

async function fetchPkgstats(): Promise<{
  available: boolean;
  packageName: string;
  count: number;
  samples: number;
  popularity: number;
  month: number | null;
}> {
  const res = await fetch('https://pkgstats.archlinux.de/api/packages/hornero-shell', {
    headers: { 'User-Agent': 'horneroos-website-open-metrics' },
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) {
    return {
      available: false,
      packageName: 'hornero-shell',
      count: 0,
      samples: 0,
      popularity: 0,
      month: null,
    };
  }
  const data = (await res.json()) as PkgstatsResponse;
  return {
    available: true,
    packageName: data.name ?? 'hornero-shell',
    count: Number(data.count ?? 0),
    samples: Number(data.samples ?? 0),
    popularity: Number(data.popularity ?? 0),
    month: typeof data.endMonth === 'number' ? data.endMonth : null,
  };
}

export async function GET(): Promise<Response> {
  const [mediaRes, githubRes, aurRes, pkgstatsRes] = await Promise.allSettled([
    readDownloadStats(),
    fetchGitHubStats(),
    fetchAurStats(),
    fetchPkgstats(),
  ]);

  const media =
    mediaRes.status === 'fulfilled'
      ? mediaRes.value
      : { iso: 0, vm: 0, total: 0, last30Days: 0, daily: [], store: 'unconfigured' as const };
  const github =
    githubRes.status === 'fulfilled'
      ? githubRes.value
      : {
          available: false,
          stars: 0,
          forks: 0,
          repositories: 0,
          releaseDownloads: 0,
          releasesTimeline: [],
          releasesByRepo: {},
        };
  const aur =
    aurRes.status === 'fulfilled'
      ? aurRes.value
      : { available: false, totalVotes: 0, peakPopularity: 0, packages: [] };
  const pkgstats =
    pkgstatsRes.status === 'fulfilled'
      ? pkgstatsRes.value
      : { available: false, packageName: 'hornero-shell', count: 0, samples: 0, popularity: 0, month: null };

  const totalDownloads = media.total + github.releaseDownloads;

  const payload = {
    schema: 'hornero.website.stats/1',
    updatedAt: new Date().toISOString(),
    displayThreshold: DISPLAY_THRESHOLD,
    releases: {
      isoVersion: download.version,
      vmVersion: playground.vmImage.version,
    },
    downloads: {
      iso: media.iso,
      vm: media.vm,
      mediaTotal: media.total,
      mediaLast30Days: media.last30Days,
      githubReleases: github.releaseDownloads,
      total: totalDownloads,
      store: media.store,
    },
    github: {
      available: github.available,
      stars: github.stars,
      forks: github.forks,
      repositories: github.repositories,
    },
    aur,
    pkgstats,
    history: {
      mediaDaily: media.daily,
      releasesTimeline: github.releasesTimeline,
      releasesByRepo: github.releasesByRepo,
    },
    privacy: {
      cookies: false,
      clientAnalytics: false,
      ipStored: false,
      osTelemetry: false,
      deduplicationWindow: '24h rotating daily HMAC',
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
    },
  });
}
