#!/usr/bin/env node
/**
 * Rendered-UI gate (M6a.1): serve the production build from dist/ and drive
 * headless Chromium over the core ES/EN routes.
 *
 * Fails (exit 1) on any of:
 *  - console error or uncaught page error
 *  - horizontal overflow at 1440 / 1024 / 390 CSS px
 *  - a missing <main> landmark or more than one <main>
 * Checked in Light and Dark (prefers-color-scheme) plus a
 * prefers-reduced-motion pass. No screenshots, no invented metrics.
 *
 * Usage: npm run build && node scripts/verify-ui.mjs [--routes /,/en/]
 * Use Puppeteer's browser by default. Set CHROME to override the executable.
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import puppeteer from 'puppeteer';

const DIST = path.resolve('dist');
const WIDTHS = [1440, 1024, 390];
const DEFAULT_ROUTES = [
  '/', '/en/', '/desktop/', '/en/desktop/', '/modes/', '/chromatic/',
  '/wallpapers/', '/en/wallpapers/', '/organizations/', '/en/organizations/',
  '/extensions/', '/themes/', '/layouts/', '/apps/', '/studio/', '/gaming/',
  '/install/', '/install/arch/', '/releases/', '/editions/', '/try/',
  '/nests/', '/en/nests/', '/showroom/', '/en/showroom/', '/validation/', '/en/validation/',
  '/docs/', '/en/docs/', '/docs/getting-started/',
  '/stats/', '/en/stats/', '/search/', '/en/search/',
  '/why-horneroos/', '/en/why-horneroos/', '/roots/', '/en/roots/',
];
const routesArg = process.argv.find((a) => a.startsWith('--routes='));
const ROUTES = routesArg ? routesArg.slice('--routes='.length).split(',') : DEFAULT_ROUTES;

const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain', '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.avif': 'image/avif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.webm': 'video/webm', '.mp4': 'video/mp4',
  '.wasm': 'application/wasm',
};

const MOCK_STATS_PAYLOAD = JSON.stringify({
  schema: 'hornero.website.stats/1',
  updatedAt: '2026-12-10T00:00:00.000Z',
  displayThreshold: 100,
  releases: { isoVersion: '0.3.0', vmVersion: '0.3.0' },
  downloads: {
    iso: 1420,
    vm: 380,
    mediaTotal: 1800,
    mediaLast30Days: 640,
    githubReleases: 210,
    total: 2010,
    store: 'mock-verify-ui',
  },
  github: { available: true, stars: 320, forks: 24, repositories: 8 },
  aur: {
    available: true,
    totalVotes: 42,
    peakPopularity: 1.25,
    packages: [
      { name: 'hornero-shell', version: '2.2.1-1', votes: 18, popularity: 1.25 },
      { name: 'horneroctl-bin', version: '0.3.0-1', votes: 12, popularity: 0.85 },
    ],
  },
  pkgstats: {
    available: true,
    packageName: 'hornero-shell',
    count: 64,
    samples: 33000,
    popularity: 0.19,
    month: 202611,
  },
  history: {
    mediaDaily: Array.from({ length: 30 }, (_, i) => {
      const d = new Date(Date.UTC(2026, 11, 10) - (29 - i) * 86400000).toISOString().slice(0, 10);
      const iso = i % 5 === 0 ? 3 : i % 3 === 0 ? 1 : 0;
      const vm = i % 4 === 0 ? 2 : i % 7 === 0 ? 1 : 0;
      return { date: d, iso, vm, total: iso + vm };
    }),
    releasesTimeline: [
      { date: '2026-09-14', total: 89, byRepo: { greeter: 89 }, releases: 1 },
      { date: '2026-09-15', total: 15, byRepo: { hornero: 15 }, releases: 1 },
      { date: '2026-10-04', total: 42, byRepo: { hornero: 42 }, releases: 3 },
      { date: '2026-11-19', total: 18, byRepo: { hornero: 18 }, releases: 2 },
      { date: '2026-12-03', total: 46, byRepo: { hornero: 46 }, releases: 2 },
    ],
    releasesByRepo: { hornero: 121, greeter: 89, shell: 0, config: 0, installer: 0, plugins: 0 },
  },
  privacy: {
    cookies: false,
    clientAnalytics: false,
    ipStored: false,
    osTelemetry: false,
    deduplicationWindow: '24h rotating daily HMAC',
  },
});

const server = createServer(async (req, res) => {
  try {
    let urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (urlPath === '/api/stats') {
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      res.end(MOCK_STATS_PAYLOAD);
      return;
    }
    if (urlPath.endsWith('/')) urlPath += 'index.html';
    const file = path.join(DIST, urlPath);
    if (!file.startsWith(DIST)) throw new Error('escape');
    if (!(await stat(file)).isFile()) throw new Error('not a file');
    res.writeHead(200, { 'content-type': MIME[path.extname(file)] ?? 'application/octet-stream' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404); res.end('not found');
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || undefined,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});

const failures = [];
let checks = 0;
async function checkRoute(route, width, scheme, reducedMotion) {
  const page = await browser.newPage();
  const label = `${route} @${width} ${scheme}${reducedMotion ? ' reduced-motion' : ''}`;
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(`console: ${msg.text()}`); });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  await page.setViewport({ width, height: 900 });
  await page.emulateMediaFeatures([
    { name: 'prefers-color-scheme', value: scheme },
    { name: 'prefers-reduced-motion', value: reducedMotion ? 'reduce' : 'no-preference' },
  ]);
  const response = await page.goto(base + route, { waitUntil: 'networkidle0', timeout: 45000 });
  if (!response || response.status() !== 200) errors.push(`http: ${response?.status() ?? 'no response'}`);
  const audit = await page.evaluate((currentRoute) => {
    const isDocs = currentRoute.startsWith('/docs/') || currentRoute.startsWith('/en/docs/');
    const mobileToolbar = document.querySelector('.docs-mobile-toolbar');
    const toolbarVisible = mobileToolbar
      ? getComputedStyle(mobileToolbar).display !== 'none' && mobileToolbar.getBoundingClientRect().height > 0
      : false;
    const badDocLinks = isDocs
      ? [...document.querySelectorAll('.prose a[href]')]
          .map((a) => a.getAttribute('href') || '')
          .filter(
            (href) =>
              /^https?:\/\/(?:www\.)?horneroos\.com(?:\/|$)/i.test(href) ||
              (!/^https?:\/\//i.test(href) && /\.md(?:$|[?#])/i.test(href)),
          )
      : [];
    return {
      isDocs,
      mains: document.querySelectorAll('main').length,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      headerHeight: document.querySelector('header.site-nav')?.getBoundingClientRect().height ?? 0,
      toolbarVisible,
      badDocLinks,
    };
  }, route);
  if (audit.mains !== 1) errors.push(`landmark: ${audit.mains} <main> elements`);
  if (audit.scrollWidth > audit.innerWidth + 1) {
    errors.push(`overflow: scrollWidth ${audit.scrollWidth} > viewport ${audit.innerWidth}`);
  }
  if ((width === 1440 || width === 390) && audit.headerHeight > 80) {
    errors.push(`header: wrapped height ${Math.round(audit.headerHeight)}px > 80px single-row budget`);
  }
  if (audit.isDocs && width === 1440 && audit.toolbarVisible) {
    errors.push('docs: .docs-mobile-toolbar is visible at 1440px desktop width');
  }
  if (audit.isDocs && audit.badDocLinks.length > 0) {
    errors.push(`docs: unrewritten .prose link(s): ${audit.badDocLinks.slice(0, 5).join(', ')}`);
  }
  checks += 1;
  if (errors.length) failures.push(`${label}\n  - ${errors.join('\n  - ')}`);
  await page.close();
}

try {
  for (const route of ROUTES) {
    for (const width of WIDTHS) {
      for (const scheme of ['light', 'dark']) await checkRoute(route, width, scheme, false);
    }
    await checkRoute(route, 390, 'dark', true);
  }
} finally {
  await browser.close();
  server.close();
}

console.log(`verify-ui: ${checks} page checks (${ROUTES.length} routes x ${WIDTHS.length} widths x light/dark + reduced-motion)`);
if (failures.length) {
  console.error(`verify-ui: FAIL (${failures.length} failing checks)\n${failures.join('\n')}`);
  process.exit(1);
}
console.log('verify-ui: PASS (0 console/page errors, 0 horizontal overflow, exactly one <main> per page)');
