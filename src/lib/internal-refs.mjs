// Shared classification and SVG icon geometry for ClickUp/Linear-style
// internal reference chips across Markdown docs (rehype) and Astro pages.

const HORNERO_ORIGIN_RE = /^https?:\/\/(?:www\.)?horneroos\.com(\/[^#?]*)?(\?[^#]*)?(#.*)?$/i;

const NON_PAGE_PREFIXES = ['/dl/', '/captures/', '/api/', '/og/'];

const NON_PAGE_EXT_RE =
  /\.(?:json|png|jpe?g|webp|gif|svg|ico|pdf|iso|img|zst|sig|sha256|asc|txt|xml|woff2?)$/i;

const decodeSafe = (value) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

const normalizeForCompare = (value) =>
  String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const delocalize = (pathname) => {
  if (pathname === '/en' || pathname === '/en/') return '/';
  return pathname.startsWith('/en/') ? pathname.slice(3) : pathname;
};

const kindForPath = (noSlash) => {
  if (noSlash === '/docs' || noSlash.startsWith('/docs/')) return { type: 'doc', kind: 'docs' };
  if (noSlash === '/install' || noSlash.startsWith('/install/')) return { type: 'page', kind: 'install' };
  if (noSlash === '/try' || noSlash === '/showroom') return { type: 'page', kind: 'try' };
  if (noSlash === '/nests') return { type: 'page', kind: 'nests' };
  if (noSlash === '/themes' || noSlash === '/chromatic' || noSlash === '/wallpapers') {
    return { type: 'page', kind: 'themes' };
  }
  if (
    noSlash === '/modes' ||
    noSlash === '/layouts' ||
    noSlash === '/greeter' ||
    noSlash === '/welcome' ||
    noSlash === '/personalities'
  ) {
    return { type: 'page', kind: 'modes' };
  }
  if (noSlash === '/extensions') return { type: 'page', kind: 'extensions' };
  if (noSlash === '/terminals' || noSlash === '/apps' || noSlash === '/companion') {
    return { type: 'page', kind: 'terminals' };
  }
  if (noSlash === '/stats' || noSlash === '/validation') return { type: 'page', kind: 'stats' };
  if (noSlash === '/releases') return { type: 'page', kind: 'releases' };
  if (
    noSlash === '/editions' ||
    noSlash === '/desktop' ||
    noSlash === '/studio' ||
    noSlash === '/gaming' ||
    noSlash === '/organizations'
  ) {
    return { type: 'page', kind: 'editions' };
  }
  return { type: 'page', kind: 'page' };
};

/**
 * Classify an href into an internal reference descriptor, or null when the href
 * is external, a binary/data asset, or not a page/section reference.
 */
export function classifyInternalRef(rawHref) {
  if (typeof rawHref !== 'string') return null;
  const href = rawHref.trim();
  if (!href || href === '#' || href.startsWith('//')) return null;

  if (href.startsWith('#')) {
    const hash = decodeSafe(href.slice(1)).trim();
    if (!hash) return null;
    return { type: 'section', kind: 'section', path: '', hash };
  }

  let rawPath = '';
  let rawHash = '';

  if (href.startsWith('/')) {
    const hashIdx = href.indexOf('#');
    const beforeHash = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
    rawHash = hashIdx >= 0 ? href.slice(hashIdx + 1) : '';
    const queryIdx = beforeHash.indexOf('?');
    rawPath = queryIdx >= 0 ? beforeHash.slice(0, queryIdx) : beforeHash;
  } else {
    const match = HORNERO_ORIGIN_RE.exec(href);
    if (!match) return null;
    rawPath = match[1] || '/';
    rawHash = match[3] ? match[3].slice(1) : '';
  }

  if (
    NON_PAGE_PREFIXES.some((prefix) => rawPath === prefix.slice(0, -1) || rawPath.startsWith(prefix)) ||
    NON_PAGE_EXT_RE.test(rawPath)
  ) {
    return null;
  }

  const delocalized = delocalize(rawPath || '/');
  const noSlash = delocalized.length > 1 ? delocalized.replace(/\/+$/, '') : delocalized;
  const { type, kind } = kindForPath(noSlash);
  const hash = rawHash ? decodeSafe(rawHash).trim() : '';

  return { type, kind, path: noSlash, hash };
}

export function isExternalHttpHref(rawHref) {
  if (typeof rawHref !== 'string') return false;
  const href = rawHref.trim();
  return /^https?:\/\//i.test(href) && !HORNERO_ORIGIN_RE.test(href);
}

/**
 * Decide whether a cross-page `#hash` fragment adds meaningful context
 * beyond the visible link label (suppressing redundant badges like
 * `v0.2.0 › #v0.2.0` or `Configuración › #configuración`).
 */
export function shouldShowSectionBadge(ref, labelText) {
  if (!ref || ref.type === 'section' || !ref.hash) return false;
  const normHash = normalizeForCompare(ref.hash);
  if (!normHash) return false;
  const normLabel = normalizeForCompare(labelText);
  if (!normLabel) return true;
  if (normLabel.includes(normHash)) return false;
  if (normLabel.length >= 4 && normHash.includes(normLabel)) return false;
  return true;
}

export function formatSectionBadge(hash) {
  return `#${String(hash ?? '').trim()}`;
}

export const REF_ICON_SHAPES = {
  docs: [
    {
      tag: 'path',
      attrs: { d: 'M4 2.25h5.25L12.5 5.5v8.25a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V3.25a1 1 0 0 1 1-1Z' },
    },
    { tag: 'path', attrs: { d: 'M9 2.5v3.25h3.25' } },
    { tag: 'path', attrs: { d: 'M5.25 8.5h5' } },
    { tag: 'path', attrs: { d: 'M5.25 11.25h3.5' } },
  ],
  section: [
    { tag: 'path', attrs: { d: 'M6.25 3 4.75 13' } },
    { tag: 'path', attrs: { d: 'M11.25 3 9.75 13' } },
    { tag: 'path', attrs: { d: 'M3 6.25h10.25' } },
    { tag: 'path', attrs: { d: 'M2.5 10h10.25' } },
  ],
  install: [
    { tag: 'path', attrs: { d: 'M8 2.5v7' } },
    { tag: 'path', attrs: { d: 'M5.25 7.25 8 10l2.75-2.75' } },
    { tag: 'path', attrs: { d: 'M3 11.25v1.5a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1.5' } },
  ],
  try: [{ tag: 'path', attrs: { d: 'M5 3.5 12.5 8 5 12.5V3.5Z' } }],
  nests: [
    { tag: 'path', attrs: { d: 'M8 2.5 13.25 5.4 8 8.3 2.75 5.4 8 2.5Z' } },
    { tag: 'path', attrs: { d: 'M2.75 8.15 8 11.05l5.25-2.9' } },
    { tag: 'path', attrs: { d: 'M2.75 10.9 8 13.8l5.25-2.9' } },
  ],
  themes: [
    {
      tag: 'path',
      attrs: {
        d: 'M8 2.5a5.5 5.5 0 1 0 0 11h.75a1.5 1.5 0 0 0 1.5-1.5c0-.4-.15-.75-.4-1.02a1.1 1.1 0 0 1 .8-1.83H12a1.5 1.5 0 0 0 1.5-1.5A5.15 5.15 0 0 0 8 2.5Z',
      },
    },
    { tag: 'circle', attrs: { cx: '5.75', cy: '6.75', r: '0.65', fill: 'currentColor', stroke: 'none' } },
    { tag: 'circle', attrs: { cx: '8', cy: '5.25', r: '0.65', fill: 'currentColor', stroke: 'none' } },
    { tag: 'circle', attrs: { cx: '10.25', cy: '6.75', r: '0.65', fill: 'currentColor', stroke: 'none' } },
  ],
  modes: [
    { tag: 'path', attrs: { d: 'M2.75 4.75h10.5' } },
    { tag: 'path', attrs: { d: 'M2.75 8h10.5' } },
    { tag: 'path', attrs: { d: 'M2.75 11.25h10.5' } },
    { tag: 'path', attrs: { d: 'M6 3.5v2.5' } },
    { tag: 'path', attrs: { d: 'M10.25 6.75v2.5' } },
    { tag: 'path', attrs: { d: 'M6.75 10v2.5' } },
  ],
  extensions: [
    { tag: 'rect', attrs: { x: '2.75', y: '2.75', width: '4.25', height: '4.25', rx: '0.75' } },
    { tag: 'rect', attrs: { x: '9', y: '2.75', width: '4.25', height: '4.25', rx: '0.75' } },
    { tag: 'rect', attrs: { x: '2.75', y: '9', width: '4.25', height: '4.25', rx: '0.75' } },
    { tag: 'path', attrs: { d: 'M11.125 9v4.25' } },
    { tag: 'path', attrs: { d: 'M9 11.125h4.25' } },
  ],
  terminals: [
    { tag: 'rect', attrs: { x: '2.25', y: '3', width: '11.5', height: '10', rx: '1.5' } },
    { tag: 'path', attrs: { d: 'M5 6.5 7 8.25 5 10' } },
    { tag: 'path', attrs: { d: 'M8.5 10h2.5' } },
  ],
  stats: [
    { tag: 'path', attrs: { d: 'M2.75 13h10.5' } },
    { tag: 'path', attrs: { d: 'M5 13V8.75' } },
    { tag: 'path', attrs: { d: 'M8 13V4.5' } },
    { tag: 'path', attrs: { d: 'M11 13V6.75' } },
  ],
  releases: [
    {
      tag: 'path',
      attrs: {
        d: 'M3 8.2V3.75a.75.75 0 0 1 .75-.75H8.2l5.15 5.15a1 1 0 0 1 0 1.4l-3.8 3.8a1 1 0 0 1-1.4 0L3 8.2Z',
      },
    },
    { tag: 'circle', attrs: { cx: '6', cy: '6', r: '0.75', fill: 'currentColor', stroke: 'none' } },
  ],
  editions: [
    { tag: 'rect', attrs: { x: '2.25', y: '2.75', width: '11.5', height: '8', rx: '1.25' } },
    { tag: 'path', attrs: { d: 'M5.5 13.25h5' } },
    { tag: 'path', attrs: { d: 'M8 10.75v2.5' } },
  ],
  page: [
    { tag: 'circle', attrs: { cx: '8', cy: '8', r: '5.5' } },
    { tag: 'path', attrs: { d: 'M10.4 5.6 9.1 9.1 5.6 10.4 6.9 6.9 10.4 5.6Z' } },
  ],
};

export function getRefIconShapes(kind) {
  return REF_ICON_SHAPES[kind] ?? REF_ICON_SHAPES.page;
}
