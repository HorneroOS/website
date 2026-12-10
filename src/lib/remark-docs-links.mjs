// Rewrite links, strip GitHub README chrome, and upgrade product capture
// references inside HorneroOS/docs pages so they render cleanly on the site
// while the upstream Markdown stays GitHub-readable:
//   desktop/appearance.md#x   -> /docs/desktop/appearance/#x
//   ../architecture/README.md -> /docs/architecture/
//   https://horneroos.com/... -> canonical root-relative path (with legacy aliases)
//   LICENSE, scripts/...      -> GitHub blob at the pinned docs commit
//   badges (shields.io, etc.) -> stripped completely (and empty <p> pruned)
//   /captures/<file>          -> <figure class="doc-capture"> when captured,
//                                restrained note otherwise (never broken <img>)
import { posix, relative, resolve, sep } from 'node:path';

const LEGACY_ROUTE_ALIASES = {
  '/marketplace': '/extensions',
};

const KNOWN_SITE_ROUTES = new Set([
  '/',
  '/apps',
  '/chromatic',
  '/companion',
  '/desktop',
  '/docs',
  '/editions',
  '/extensions',
  '/gaming',
  '/greeter',
  '/install',
  '/install/arch',
  '/layouts',
  '/modes',
  '/nests',
  '/organizations',
  '/releases',
  '/roots',
  '/search',
  '/showroom',
  '/stats',
  '/studio',
  '/terminals',
  '/themes',
  '/try',
  '/validation',
  '/wallpapers',
  '/welcome',
  '/why-horneroos',
]);

const DIRECTORY_ROUTES = new Set(['/docs', '/stats', '/validation', '/search']);

const BADGE_URL_RE =
  /^https?:\/\/(?:(?:img\.)?shields\.io\/|github\.com\/[^/]+\/[^/]+\/(?:actions\/)?workflows\/[^/]+\/badge\.svg|github\.com\/.*\/badge\.svg)/i;

const HORNERO_URL_RE = /^https?:\/\/(?:www\.)?horneroos\.com(\/[^#?]*)?(\?[^#]*)?(#.*)?$/i;
const CAPTURE_URL_RE = /^(?:https?:\/\/(?:www\.)?horneroos\.com)?\/captures\/([^/?#]+)(?:[?#].*)?$/i;

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function docsRoute(relPath) {
  // Spanish translations mirror English paths under es/; they serve at
  // the same canonical /docs/ route as their English counterpart.
  const clean = relPath.replace(/\.md$/i, '').replace(/^es\//, '').replace(/^es$/, 'README');
  if (clean === 'README') return '/docs/';
  if (clean.endsWith('/README')) return `/docs/${clean.slice(0, -'/README'.length)}/`;
  return `/docs/${clean}/`;
}

function normalizeInternalUrl(url) {
  const match = HORNERO_URL_RE.exec(url);
  if (!match) return null;
  const rawPath = match[1] || '/';
  const search = match[2] || '';
  const hash = match[3] || '';

  let noSlash = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
  if (noSlash === '/en') noSlash = '/';
  else if (noSlash.startsWith('/en/')) noSlash = noSlash.slice(3);

  const mapped = LEGACY_ROUTE_ALIASES[noSlash] ?? noSlash;
  if (!KNOWN_SITE_ROUTES.has(mapped) && !mapped.startsWith('/docs/')) {
    return null;
  }

  let resolved = mapped;
  if (resolved !== '/') {
    if (DIRECTORY_ROUTES.has(resolved) || resolved.startsWith('/docs/') || rawPath.endsWith('/')) {
      resolved = resolved.endsWith('/') ? resolved : `${resolved}/`;
    }
  }
  return `${resolved}${search}${hash}`;
}

const isBadgeImage = (node) =>
  node?.type === 'image' && typeof node.url === 'string' && BADGE_URL_RE.test(node.url);

const isWhitespaceText = (node) => node?.type === 'text' && !node.value.trim();

const isBadgeOnlyLink = (node) =>
  node?.type === 'link' &&
  Array.isArray(node.children) &&
  node.children.some(isBadgeImage) &&
  node.children.every((child) => isBadgeImage(child) || isWhitespaceText(child));

const isRepoFooterParagraph = (node) => {
  if (node?.type !== 'paragraph' || !Array.isArray(node.children) || node.children.length === 0) {
    return false;
  }
  let linkCount = 0;
  for (const child of node.children) {
    if (child.type === 'link') {
      linkCount += 1;
      const u = String(child.url ?? '');
      const isRepoFooterTarget =
        u === '/' ||
        u.startsWith('/docs') ||
        /^https?:\/\/(?:www\.)?horneroos\.com/i.test(u) ||
        /^https?:\/\/github\.com\/HorneroOS\//i.test(u) ||
        /\/LICENSE$/i.test(u);
      if (!isRepoFooterTarget) return false;
    } else if (child.type === 'text') {
      if (!/^[\s·•|,\-.]+$/.test(child.value)) return false;
    } else {
      return false;
    }
  }
  return linkCount >= 3;
};

export default function remarkDocsLinks({ docsRoot, repo, sha, capturedFiles = {} }) {
  const root = resolve(docsRoot);
  const slotByFile = new Map(
    Object.entries(capturedFiles)
      .filter(([, file]) => typeof file === 'string' && file.length > 0)
      .map(([slotId, file]) => [file, slotId]),
  );

  return (tree, file) => {
    const filePath = file?.history?.[0] ?? file?.path;
    if (!filePath || !resolve(filePath).startsWith(root + sep)) return;
    const relFile = relative(root, resolve(filePath)).split(sep).join('/');
    const fromDir = posix.dirname(relFile);
    const spanish = relFile.startsWith('es/');
    const pendingSlots = {
      '/images/apps/thunar-wallpapers.webp': 'CAP-TERM-06',
      '/images/apps/yazi-wallpapers.webp': 'CAP-TERM-06',
      '/images/apps/kitty-appearance.webp': 'CAP-TERM-01',
    };

    const transformInlineAndLinks = (node) => {
      if (!node || typeof node !== 'object') return node;

      if (isBadgeImage(node) || isBadgeOnlyLink(node)) {
        return null;
      }

      if (node.type === 'image' && typeof node.url === 'string') {
        const alt = (node.alt ?? '').replace(/\s+/g, ' ').trim();
        const captureMatch = CAPTURE_URL_RE.exec(node.url);

        if (captureMatch) {
          const reqFile = captureMatch[1];
          const slotId = slotByFile.get(reqFile);
          if (slotId) {
            return {
              type: 'html',
              value: `<img data-capture-slot="${escapeHtml(slotId)}" src="/captures/${escapeHtml(reqFile)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" />`,
              _docCapture: { slotId, file: reqFile, alt },
            };
          }
          const pendingLabel = spanish ? 'Captura pendiente' : 'Capture pending';
          return {
            type: 'html',
            value: `<span class="doc-capture-note"><em>${escapeHtml(pendingLabel)}: ${escapeHtml(alt || reqFile)}</em></span>`,
          };
        }

        if (node.url.startsWith('/images/apps/')) {
          const slotId = pendingSlots[node.url];
          const capturedFile = slotId ? capturedFiles[slotId] : undefined;
          if (slotId && capturedFile) {
            return {
              type: 'html',
              value: `<img data-capture-slot="${escapeHtml(slotId)}" src="/captures/${escapeHtml(capturedFile)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" />`,
              _docCapture: { slotId, file: capturedFile, alt },
            };
          }
          const pendingLabel = spanish ? 'Captura pendiente' : 'Capture pending';
          return {
            type: 'html',
            value: `<span class="doc-capture-note"><em>${escapeHtml(pendingLabel)}: ${escapeHtml(alt || node.url)}</em></span>`,
          };
        }

        // Production CSP (img-src 'self' data:) blocks remaining external images.
        if (/^https?:\/\//i.test(node.url)) {
          return alt ? { type: 'text', value: alt } : null;
        }
      }

      if ((node.type === 'link' || node.type === 'definition') && typeof node.url === 'string') {
        const url = node.url;
        if (/^https?:\/\/(?:www\.)?horneroos\.com/i.test(url)) {
          const rewritten = normalizeInternalUrl(url);
          if (rewritten) node.url = rewritten;
        } else if (!/^(?:[a-z][a-z0-9+.-]*:|#|\/)/i.test(url)) {
          const [path, hash = ''] = url.split('#');
          const target = posix.normalize(posix.join(fromDir, path));
          if (target.startsWith('..')) {
            node.url = `${repo}/blob/${sha}/${target}`;
          } else if (/\.md$/i.test(target)) {
            node.url = docsRoute(target) + (hash ? `#${hash}` : '');
          } else {
            node.url = `${repo}/blob/${sha}/${target}${hash ? `#${hash}` : ''}`;
          }
        }
      }

      if (Array.isArray(node.children)) {
        const nextChildren = [];
        for (const child of node.children) {
          const mapped = transformInlineAndLinks(child);
          if (mapped) nextChildren.push(mapped);
        }
        node.children = nextChildren;

        // Prune paragraphs left empty or whitespace-only after badge removal.
        if (node.type === 'paragraph' && node.children.every(isWhitespaceText)) {
          return null;
        }
      }

      return node;
    };

    transformInlineAndLinks(tree);

    // Strip redundant GitHub README repo-footer block (`---` + repo link line).
    if (Array.isArray(tree.children) && tree.children.length >= 2) {
      const lastIdx = tree.children.length - 1;
      const last = tree.children[lastIdx];
      const prev = tree.children[lastIdx - 1];
      if (prev?.type === 'thematicBreak' && isRepoFooterParagraph(last)) {
        tree.children.splice(lastIdx - 1, 2);
      }
    }

    // Wrap standalone capture paragraphs in <figure class="doc-capture"> and
    // merge an immediately following italic caption paragraph into <figcaption>.
    const upgradeCaptures = (container) => {
      if (!Array.isArray(container.children)) return;
      const out = [];
      const items = container.children;
      for (let i = 0; i < items.length; i += 1) {
        const current = items[i];
        if (current.type === 'paragraph') {
          const nonEmpty = current.children.filter((c) => !isWhitespaceText(c));
          if (nonEmpty.length === 1 && nonEmpty[0]._docCapture) {
            const cap = nonEmpty[0]._docCapture;
            let figcaptionChildren = cap.alt ? [{ type: 'text', value: cap.alt }] : [];

            const next = items[i + 1];
            if (next?.type === 'paragraph') {
              const nextNonEmpty = next.children.filter((c) => !isWhitespaceText(c));
              if (nextNonEmpty.length === 1 && nextNonEmpty[0].type === 'emphasis') {
                figcaptionChildren = nextNonEmpty[0].children;
                i += 1;
              }
            }

            const figureNode = {
              type: 'paragraph',
              data: { hName: 'figure', hProperties: { className: ['doc-capture'] } },
              children: [
                {
                  type: 'html',
                  value: `<img data-capture-slot="${escapeHtml(cap.slotId)}" src="/captures/${escapeHtml(cap.file)}" alt="${escapeHtml(cap.alt)}" loading="lazy" decoding="async" />`,
                },
                ...(figcaptionChildren.length > 0
                  ? [
                      {
                        type: 'paragraph',
                        data: { hName: 'figcaption' },
                        children: figcaptionChildren,
                      },
                    ]
                  : []),
              ],
            };
            out.push(figureNode);
            continue;
          }
        }
        upgradeCaptures(current);
        out.push(current);
      }
      container.children = out;
    };

    upgradeCaptures(tree);
  };
}
