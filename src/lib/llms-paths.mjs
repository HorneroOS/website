// Shared canonical URL and Markdown mirror path helpers for llmstxt.org v2.1.
export const SITE_URL = 'https://www.horneroos.com';

/**
 * Map a site route pathname to its build-time clean Markdown mirror path.
 * Examples:
 *   "/" -> "/index.md"
 *   "/en/" -> "/en/index.md"
 *   "/desktop/" -> "/desktop.md"
 *   "/install/arch/" -> "/install/arch.md"
 *   "/docs/" -> "/docs.md"
 *   "/docs/getting-started/" -> "/docs/getting-started.md"
 */
export function routeToMarkdownPath(pathname) {
  const withoutQuery = String(pathname || '/').split(/[?#]/)[0];
  const withLeadingSlash = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
  const clean = withLeadingSlash.replace(/\/+$/, '') || '/';
  if (clean === '/') return '/index.md';
  if (clean === '/en') return '/en/index.md';
  if (clean.endsWith('.md')) return clean;
  return `${clean}.md`;
}

/**
 * Convert a dist-relative HTML file path to its public route pathname.
 * Examples:
 *   "index.html" -> "/"
 *   "en/index.html" -> "/en/"
 *   "desktop/index.html" -> "/desktop/"
 *   "docs/getting-started/index.html" -> "/docs/getting-started/"
 */
export function htmlRelToRoute(htmlRel) {
  const normalized = String(htmlRel).replace(/\\/g, '/').replace(/^\/+/, '');
  if (normalized === 'index.html') return '/';
  if (normalized.endsWith('/index.html')) {
    return `/${normalized.slice(0, -'index.html'.length)}`;
  }
  return `/${normalized.replace(/\.html$/, '')}`;
}

/**
 * Normalize Unicode em-dashes and en-dashes (plus HTML entities) to ASCII "-".
 */
export function normalizeDashes(input) {
  return String(input)
    .replace(/&(?:mdash|ndash);/gi, '-')
    .replace(/&#(?:8211|8212);/g, '-')
    .replace(/&#x(?:2013|2014);/gi, '-')
    .replace(/[\u2013\u2014]/g, '-');
}
