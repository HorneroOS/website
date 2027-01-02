#!/usr/bin/env node
/**
 * Build-time llmstxt.org v2.1 generator for www.horneroos.com.
 * Converts built Astro HTML pages under dist/ into clean Markdown mirrors,
 * /llms.txt, and /llms-full.txt so agent context never drifts from live pages.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SITE_URL,
  htmlRelToRoute,
  normalizeDashes,
  routeToMarkdownPath,
} from '../src/lib/llms-paths.mjs';

export { SITE_URL, htmlRelToRoute, normalizeDashes, routeToMarkdownPath };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

const EXCLUDED_ROUTES = new Set(['/404', '/en/404/', '/search/', '/en/search/']);

export const CORE_SECTIONS = [
  {
    heading: 'Overview & Editions',
    routes: [
      { route: '/', title: 'HorneroOS Home', desc: 'Arch-based workstation for building, creating, and playing (Spanish default)' },
      { route: '/why-horneroos/', title: 'Why HorneroOS', desc: 'Comparison with other operating systems and shells, declared limits, and FAQ' },
      { route: '/editions/', title: 'Editions', desc: 'Desktop, Studio, and Gaming (Supported); Server and Agents (Planned)' },
      { route: '/desktop/', title: 'Desktop Edition', desc: 'Hyprland (default), Niri, Hornero Shell, and daily workstation workflows' },
      { route: '/studio/', title: 'Studio Edition', desc: 'Pro audio, video, 2D/3D creative workflows, and low-latency profiles' },
      { route: '/gaming/', title: 'Gaming Edition', desc: 'Proton, Gamescope, MangoHud, GameMode, and controller-ready gaming tools' },
      { route: '/organizations/', title: 'Organizations', desc: 'Shared upstream with lightweight org overlay, fleet provisioning, and maintainer collaboration' },
    ],
  },
  {
    heading: 'Install, Try & Releases',
    routes: [
      { route: '/install/', title: 'Install HorneroOS', desc: 'Signed ISO download, SHA-256 and GPG verification, and hardware requirements' },
      { route: '/install/arch/', title: 'Install on Existing Arch', desc: 'AUR package installation path for existing Arch Linux systems' },
      { route: '/try/', title: 'Try HorneroOS', desc: 'Hornero Playground (KVM + WebRTC), preinstalled QCOW2 VM, and Live USB' },
      { route: '/releases/', title: 'Releases', desc: 'Tagged releases, package waves, and verification links' },
      { route: '/validation/', title: 'QA Validation', desc: 'Compositor and installation validation matrix with evidence status' },
      { route: '/stats/', title: 'Open Metrics', desc: 'Privacy-preserving download counts, AUR stats, and release history' },
    ],
  },
  {
    heading: 'Experience & Hornero Signal',
    routes: [
      { route: '/nests/', title: 'Hornero Nests', desc: 'Workspace and environment presets tailored by task' },
      { route: '/modes/', title: 'Atmospheres (Modes)', desc: 'Experience modes across density, motion, and focus' },
      { route: '/layouts/', title: 'Layouts', desc: 'Bar, dock, island, and rail shell arrangements' },
      { route: '/themes/', title: 'Themes', desc: 'Coordinated look catalogue and palette generation' },
      { route: '/chromatic/', title: 'Chromatic', desc: 'Optional dynamic color generation and live reload' },
      { route: '/wallpapers/', title: 'Wallpapers', desc: 'Curated wallpaper gallery with provenance and licenses' },
      { route: '/greeter/', title: 'Greeter', desc: 'Hornero Signal login greeter for greetd and SDDM' },
      { route: '/apps/', title: 'Hornero Apps', desc: 'Declarative signed application catalogue across Arch, Flathub, AppImage, and AUR' },
      { route: '/extensions/', title: 'Extensions', desc: 'Official signed Hornero Shell extension catalogue' },
      { route: '/terminals/', title: 'Terminals', desc: 'Witty (default GPU-accelerated terminal in V) and supported terminal presets' },
      { route: '/companion/', title: 'Companion (Javi)', desc: 'Optional desktop companion platform and official add-ons' },
      { route: '/welcome/', title: 'Hornero Welcome', desc: 'Signal Flight onboarding hub: First Flight, Explore, and What\'s New' },
      { route: '/showroom/', title: 'Showroom', desc: 'Real desktop captures with source provenance' },
      { route: '/roots/', title: 'Roots & History', desc: 'Project origin from personal dotfiles to HorneroOS and repository map' },
    ],
  },
];

export const OPTIONAL_LINKS = [
  {
    title: 'HorneroOS GitHub Organization',
    url: 'https://github.com/HorneroOS',
    desc: 'All public HorneroOS repositories, issues, and releases',
  },
  {
    title: 'HorneroOS/hornero',
    url: 'https://github.com/HorneroOS/hornero',
    desc: 'OS composition manifests, editions, release metadata, and horneroctl CLI',
  },
  {
    title: 'HorneroOS/shell',
    url: 'https://github.com/HorneroOS/shell',
    desc: 'Hornero Shell built on Quickshell',
  },
  {
    title: 'HorneroOS/config',
    url: 'https://github.com/HorneroOS/config',
    desc: 'Default desktop configuration, themes, wallpapers, and brand assets',
  },
  {
    title: 'HorneroOS/installer',
    url: 'https://github.com/HorneroOS/installer',
    desc: 'ISO builder, Calamares contract, and VM image pipeline',
  },
  {
    title: 'HorneroOS/docs',
    url: 'https://github.com/HorneroOS/docs',
    desc: 'Source repository for the user and contributor handbook rendered under /docs/',
  },
  {
    title: 'HorneroOS/greeter',
    url: 'https://github.com/HorneroOS/greeter',
    desc: 'Hornero Signal login greeter for greetd and SDDM',
  },
  {
    title: 'HorneroOS/plugins',
    url: 'https://github.com/HorneroOS/plugins',
    desc: 'Signed official extension catalogue',
  },
  {
    title: 'HorneroOS/org-template',
    url: 'https://github.com/HorneroOS/org-template',
    desc: 'Organization overlay template for team provisioning',
  },
  {
    title: 'HorneroOS/website',
    url: 'https://github.com/HorneroOS/website',
    desc: 'Source code for www.horneroos.com',
  },
  {
    title: 'Releases',
    url: 'https://github.com/HorneroOS/hornero/releases',
    desc: 'Published tags, release notes, checksums, and signatures',
  },
  {
    title: 'Discord Community',
    url: 'https://discord.gg/bR5VyATgka',
    desc: 'Community chat with HorneroOS users and maintainers',
  },
  {
    title: 'GitHub Sponsors',
    url: 'https://github.com/sponsors/ulises-jeremias',
    desc: 'Voluntary sponsorship supporting HorneroOS maintenance',
  },
  {
    title: 'Sitemap',
    url: `${SITE_URL}/sitemap-index.xml`,
    desc: 'XML sitemap covering Spanish and English routes',
  },
];

export function decodeEntities(input) {
  const decoded = String(input)
    .replace(/&nbsp;/g, ' ')
    .replace(/&(?:mdash|ndash);/gi, '-')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&rarr;/g, '->')
    .replace(/&larr;/g, '<-')
    .replace(/&middot;/g, '·')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCharCode(parseInt(n, 16)));
  return normalizeDashes(decoded);
}

function stripTags(input) {
  return decodeEntities(String(input).replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
}

function resolveHref(href) {
  if (!href) return '';
  if (href.startsWith('//')) return `https:${href}`;
  if (href.startsWith('/')) return `${SITE_URL}${href}`;
  return href;
}

function protectInlineCode(html, inlineCodes) {
  return String(html).replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, inner) => {
    const code = decodeEntities(inner.replace(/<[^>]+>/g, '')).trim();
    if (!code) return '';
    const idx = inlineCodes.length;
    inlineCodes.push(`\`${code}\``);
    return `@@IC_${idx}@@`;
  });
}

function inlineToMd(html, inlineCodes) {
  let s = String(html);
  s = s.replace(/<a\b[^>]*class="[^"]*anchor-link[^"]*"[^>]*>[\s\S]*?<\/a>/gi, '');
  s = protectInlineCode(s, inlineCodes);
  s = s.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, inner) => {
    const txt = inner.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    return txt ? `**${txt}**` : '';
  });
  s = s.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, inner) => {
    const txt = inner.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    return txt ? `*${txt}*` : '';
  });
  s = s.replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, inner) => {
    const label = inner.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (!label) return '';
    if (href.startsWith('#')) return label;
    return `[${label}](${resolveHref(href)})`;
  });
  s = s.replace(/<[^>]+>/g, '');
  return s.replace(/[ \t]+/g, ' ').trim();
}

function tableToMarkdown(tableHtml, inlineCodes) {
  const rows = [];
  for (const trMatch of tableHtml.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells = [];
    for (const cMatch of trMatch[1].matchAll(/<(th|td)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
      const cell = inlineToMd(cMatch[2], inlineCodes).replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
      cells.push(cell);
    }
    if (cells.length > 0) rows.push(cells);
  }
  if (rows.length === 0) return '';
  const cols = Math.max(...rows.map((r) => r.length));
  const padRow = (r) => {
    const out = [...r];
    while (out.length < cols) out.push('');
    return `| ${out.join(' | ')} |`;
  };
  const lines = [padRow(rows[0]), `| ${Array(cols).fill('---').join(' | ')} |`];
  for (let i = 1; i < rows.length; i += 1) {
    lines.push(padRow(rows[i]));
  }
  return `\n\n${lines.join('\n')}\n\n`;
}

function convertLists(html, inlineCodes) {
  const tokenRe = /<(\/?)(ul|ol|li)\b[^>]*>/gi;
  let out = '';
  let lastIdx = 0;
  const listDepthStack = [];
  let inLi = false;
  let liBuf = '';

  const flushLiText = (rawText) => {
    const trimmed = inlineToMd(rawText, inlineCodes);
    if (!trimmed) return;
    const depth = Math.max(1, listDepthStack.length);
    const indent = '  '.repeat(depth - 1);
    out += `\n${indent}- ${trimmed}`;
  };

  for (const match of html.matchAll(tokenRe)) {
    const segment = html.slice(lastIdx, match.index);
    const isClose = match[1] === '/';
    const tag = match[2].toLowerCase();
    lastIdx = match.index + match[0].length;

    if (tag === 'ul' || tag === 'ol') {
      if (!isClose) {
        if (inLi) {
          flushLiText(liBuf + segment);
          liBuf = '';
          inLi = false;
        } else if (listDepthStack.length === 0 || segment.trim()) {
          out += segment;
        }
        listDepthStack.push(tag);
      } else {
        if (inLi) {
          flushLiText(liBuf + segment);
          liBuf = '';
          inLi = false;
        } else if (listDepthStack.length === 0 || segment.trim()) {
          out += segment;
        }
        listDepthStack.pop();
        if (listDepthStack.length === 0) out += '\n\n';
      }
    } else if (tag === 'li') {
      if (!isClose) {
        if (inLi) {
          flushLiText(liBuf + segment);
        } else if (listDepthStack.length === 0 || segment.trim()) {
          out += segment;
        }
        inLi = true;
        liBuf = '';
      } else {
        if (inLi) {
          flushLiText(liBuf + segment);
          liBuf = '';
          inLi = false;
        } else {
          out += segment;
        }
      }
    }
  }

  const tail = html.slice(lastIdx);
  if (inLi) flushLiText(liBuf + tail);
  else out += tail;

  return out;
}

function convertBlockquotes(html, inlineCodes) {
  return html.replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, inner) => {
    let q = inner;
    q = convertLists(q, inlineCodes);
    q = q.replace(/<p\b[^>]*>([\s\S]*?)<\/p>/gi, (__, pInner) => {
      const md = inlineToMd(pInner, inlineCodes);
      return md ? `${md}\n\n` : '';
    });
    q = inlineToMd(q.replace(/<br\s*\/?>/gi, '\n'), inlineCodes);
    const lines = q
      .split('\n')
      .map((l) => l.trim())
      .filter((l, i, arr) => !(l === '' && (i === 0 || i === arr.length - 1 || arr[i - 1] === '')));
    if (lines.length === 0) return '';
    return `\n\n${lines.map((l) => (l ? `> ${l}` : '>')).join('\n')}\n\n`;
  });
}

function stripElementByMarker(html, markerPattern) {
  let out = html;
  const startRegex = new RegExp(`<([a-z0-9]+)\\b[^>]*${markerPattern}[^>]*>`, 'i');
  while (true) {
    const match = startRegex.exec(out);
    if (!match) break;
    const tagName = match[1].toLowerCase();
    const openEnd = match.index + match[0].length;
    const tokenRegex = new RegExp(`<(\\/)?${tagName}\\b[^>]*>`, 'gi');
    tokenRegex.lastIndex = openEnd;
    let depth = 1;
    let closeEnd = out.length;
    while (depth > 0) {
      const next = tokenRegex.exec(out);
      if (!next) {
        closeEnd = out.length;
        break;
      }
      if (next[1] === '/') {
        depth -= 1;
        if (depth === 0) {
          closeEnd = next.index + next[0].length;
        }
      } else if (!next[0].endsWith('/>')) {
        depth += 1;
      }
    }
    out = out.slice(0, match.index) + out.slice(closeEnd);
  }
  return out;
}

export function extractHtmlMeta(fullHtml, fallbackRoute = '/') {
  const titleMatch = fullHtml.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch =
    fullHtml.match(/<meta\b[^>]*name="description"[^>]*content="([^"]*)"/i) ||
    fullHtml.match(/<meta\b[^>]*content="([^"]*)"[^>]*name="description"/i);
  const h1Match = fullHtml.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const rawTitle = titleMatch ? stripTags(titleMatch[1]) : '';
  const cleanTitle = rawTitle.replace(/\s*[|:-]\s*HorneroOS.*$/i, '').trim();
  const h1 = h1Match ? stripTags(h1Match[1]) : '';
  return {
    title: h1 || cleanTitle || fallbackRoute,
    pageTitle: rawTitle || h1 || fallbackRoute,
    description: descMatch ? stripTags(descMatch[1]) : '',
  };
}

export function htmlToMarkdown(fullHtml, pageMeta) {
  const mainMatch = fullHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  let body = mainMatch ? mainMatch[1] : fullHtml;

  // Strip scripts, styles, SVGs, canvases, noscript, nav chrome, and AgentDocsBar
  body = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  body = body.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
  body = body.replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '');
  body = body.replace(/<canvas\b[^>]*>[\s\S]*?<\/canvas>/gi, '');
  body = body.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, '');
  body = body.replace(/<form\b[^>]*>[\s\S]*?<\/form>/gi, '');

  const markersToStrip = [
    'data-agent-docs-bar',
    'class="[^"]*\\bdocs-sidebar\\b[^"]*"',
    'class="[^"]*\\bdocs-mobile-toolbar\\b[^"]*"',
    'class="[^"]*\\bdocs-toc-rail\\b[^"]*"',
    'class="[^"]*\\bdocs-breadcrumbs\\b[^"]*"',
    'class="[^"]*\\bdocs-pagination\\b[^"]*"',
    'class="[^"]*\\bdoc-code-bar\\b[^"]*"',
    'class="[^"]*\\bsection-anchor\\b[^"]*"',
    'class="[^"]*\\bskip-link\\b[^"]*"',
  ];
  for (const marker of markersToStrip) {
    body = stripElementByMarker(body, marker);
  }

  // Strip utility copy/anchor buttons, but unwrap content buttons (e.g. ModeMatrix row labels).
  body = body.replace(
    /<button\b([^>]*(?:data-copy-btn|data-copy-text|copy-btn|section-anchor)[^>]*)>[\s\S]*?<\/button>/gi,
    '',
  );
  body = body.replace(/<\/?button\b[^>]*>/gi, '');
  body = body.replace(/<select\b[^>]*>[\s\S]*?<\/select>/gi, '');
  body = body.replace(/<input\b[^>]*>/gi, '');
  body = body.replace(/<label\b[^>]*>[\s\S]*?<\/label>/gi, '');

  const blockCodes = [];
  const inlineCodes = [];

  // Protect <pre><code> and bare <pre> blocks with language detection
  body = body.replace(/<pre\b([^>]*)>\s*<code\b([^>]*)>([\s\S]*?)<\/code>\s*<\/pre>/gi, (_, preAttrs, codeAttrs, inner) => {
    const langMatch =
      preAttrs.match(/data-language="([a-z0-9_+-]+)"/i) ||
      codeAttrs.match(/language-([a-z0-9_+-]+)/i);
    const lang = langMatch ? langMatch[1] : '';
    const code = decodeEntities(inner.replace(/<[^>]+>/g, '')).replace(/\n$/, '');
    if (!code.trim()) return '';
    const idx = blockCodes.length;
    blockCodes.push(`\n\n\`\`\`${lang}\n${code}\n\`\`\`\n\n`);
    return `@@BC_${idx}@@`;
  });
  body = body.replace(/<pre\b([^>]*)>([\s\S]*?)<\/pre>/gi, (_, preAttrs, inner) => {
    const langMatch = preAttrs.match(/data-language="([a-z0-9_+-]+)"/i);
    const lang = langMatch ? langMatch[1] : '';
    const code = decodeEntities(inner.replace(/<[^>]+>/g, '')).replace(/\n$/, '');
    if (!code.trim()) return '';
    const idx = blockCodes.length;
    blockCodes.push(`\n\n\`\`\`${lang}\n${code}\n\`\`\`\n\n`);
    return `@@BC_${idx}@@`;
  });

  // Protect tables (inline code inside cells becomes @@IC_N@@)
  body = body.replace(/<table\b[^>]*>([\s\S]*?)<\/table>/gi, (tbl) => {
    const mdTbl = tableToMarkdown(tbl, inlineCodes);
    if (!mdTbl) return '';
    const idx = blockCodes.length;
    blockCodes.push(mdTbl);
    return `@@BC_${idx}@@`;
  });

  // Convert blockquotes while preserving links, inline code, and nested lists
  body = convertBlockquotes(body, inlineCodes);

  // Convert headings (protecting any inline code inside headings)
  body = body.replace(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi, (_, inner) => {
    const txt = inlineToMd(inner, inlineCodes);
    return txt ? `\n\n# ${txt}\n\n` : '';
  });
  body = body.replace(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi, (_, inner) => {
    const txt = inlineToMd(inner, inlineCodes);
    return txt ? `\n\n## ${txt}\n\n` : '';
  });
  body = body.replace(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi, (_, inner) => {
    const txt = inlineToMd(inner, inlineCodes);
    return txt ? `\n\n### ${txt}\n\n` : '';
  });
  body = body.replace(/<h4\b[^>]*>([\s\S]*?)<\/h4>/gi, (_, inner) => {
    const txt = inlineToMd(inner, inlineCodes);
    return txt ? `\n\n#### ${txt}\n\n` : '';
  });

  // Convert nested lists without consuming child list items
  body = convertLists(body, inlineCodes);

  // Convert paragraphs and definition lists
  body = body.replace(/<p\b[^>]*>([\s\S]*?)<\/p>/gi, (_, inner) => {
    const md = inlineToMd(inner, inlineCodes);
    return md ? `\n\n${md}\n\n` : '';
  });
  body = body.replace(/<dt\b[^>]*>([\s\S]*?)<\/dt>/gi, (_, inner) => {
    const md = inlineToMd(inner, inlineCodes);
    return md ? `\n\n**${md}**` : '';
  });
  body = body.replace(/<dd\b[^>]*>([\s\S]*?)<\/dd>/gi, (_, inner) => {
    const md = inlineToMd(inner, inlineCodes);
    return md ? `\n${md}\n` : '';
  });
  body = body.replace(/<br\s*\/?>/gi, '\n');

  // Protect remaining inline <code> tags before stripping remaining HTML tags
  body = protectInlineCode(body, inlineCodes);

  // Preserve standalone links that were not inside <p>/<li>/<blockquote>
  body = body.replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, inner) => {
    const label = inner.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (!label || href.startsWith('#')) return label ? ` ${label} ` : '';
    return ` [${label}](${resolveHref(href)}) `;
  });

  // Strip remaining HTML tags FIRST, then decode entities in prose
  body = body.replace(/<[^>]+>/g, '\n');
  body = decodeEntities(body);

  // Clean whitespace BEFORE restoring protected code blocks & tables so indentation stays intact
  const cleanedLines = body
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, '').replace(/^ {2,}(?=[#|])/g, ''))
    .filter((line, i, arr) => !(line === '' && arr[i - 1] === ''));

  let restored = cleanedLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();

  // Restore block placeholders (fenced code blocks & tables), then inline code placeholders
  restored = restored.replace(/@@BC_(\d+)@@/g, (_, idx) => blockCodes[Number(idx)] || '');
  restored = restored.replace(/@@IC_(\d+)@@/g, (_, idx) => inlineCodes[Number(idx)] || '');
  restored = restored.replace(/^[ \t]+$/gm, '');
  restored = normalizeDashes(restored.replace(/\n{3,}/g, '\n\n').trim());

  const mdPath = pageMeta.mdPath || routeToMarkdownPath(pageMeta.route);
  const headerLines = [
    `Source: ${SITE_URL}${pageMeta.route}`,
    `Markdown: ${SITE_URL}${mdPath}`,
    `Index: ${SITE_URL}/llms.txt`,
  ];

  return normalizeDashes(`${headerLines.join('\n')}\n\n${restored}\n`);
}

function loadDownloadMeta() {
  const downloadPath = path.join(REPO_ROOT, 'src/data/download.json');
  if (!fs.existsSync(downloadPath)) return null;
  try {
    return JSON.parse(fs.readFileSync(downloadPath, 'utf8'));
  } catch {
    return null;
  }
}

export function buildLlmsTxt(pages, downloadMeta = null) {
  const byRoute = new Map(pages.map((p) => [p.route, p]));
  const versionLine = downloadMeta?.version && downloadMeta?.iso?.name
    ? ` Current published ISO: v${downloadMeta.version} (${downloadMeta.iso.name}, ${downloadMeta.iso.sizeLabel}).`
    : '';

  const lines = [
    '# HorneroOS',
    '',
    `> HorneroOS is an Arch-based workstation for building, creating, and playing: Desktop, Studio, and Gaming editions, Hyprland (default) and Niri Wayland compositors, Hornero Shell, horneroctl, and the Hornero Signal design language.${versionLine}`,
    '',
    'Spanish (Argentina) is the default locale at the root (`/`), and English mirrors live under `/en/`. Every indexable HTML page on this site has a clean Markdown `.md` mirror stripped of navigation chrome, SVGs, and scripts. Start with the sections below, or load `/llms-full.txt` when your context window allows full single-file ingestion.',
    '',
    `- Full single-file context: [llms-full.txt](${SITE_URL}/llms-full.txt)`,
    `- English home mirror: [HorneroOS Home (EN)](${SITE_URL}/en/index.md)`,
    `- Install guide: [Install HorneroOS](${SITE_URL}/install.md)`,
    '',
  ];

  const used = new Set();

  for (const section of CORE_SECTIONS) {
    lines.push(`## ${section.heading}`);
    lines.push('');
    for (const item of section.routes) {
      const page = byRoute.get(item.route);
      if (!page) continue;
      used.add(item.route);
      const mdUrl = `${SITE_URL}${page.mdPath}`;
      const desc = normalizeDashes(item.desc || page.description || item.title);
      lines.push(`- [${item.title}](${mdUrl}): ${desc}`);
    }
    lines.push('');
  }

  const enCore = pages
    .filter((p) => p.route.startsWith('/en/') && !p.route.startsWith('/en/docs/'))
    .sort((a, b) => a.route.localeCompare(b.route));
  if (enCore.length > 0) {
    lines.push('## English Site (/en/)');
    lines.push('');
    for (const p of enCore) {
      used.add(p.route);
      const desc = normalizeDashes(p.description || p.title);
      lines.push(`- [${p.title}](${SITE_URL}${p.mdPath}): ${desc}`);
    }
    lines.push('');
  }

  const esDocs = pages
    .filter((p) => p.route === '/docs/' || p.route.startsWith('/docs/'))
    .sort((a, b) => a.route.localeCompare(b.route));
  if (esDocs.length > 0) {
    lines.push('## Documentation (Handbook)');
    lines.push('');
    for (const p of esDocs) {
      used.add(p.route);
      const desc = normalizeDashes(p.description || p.title);
      lines.push(`- [${p.title}](${SITE_URL}${p.mdPath}): ${desc}`);
    }
    lines.push('');
  }

  const enDocs = pages
    .filter((p) => p.route === '/en/docs/' || p.route.startsWith('/en/docs/'))
    .sort((a, b) => a.route.localeCompare(b.route));
  if (enDocs.length > 0) {
    lines.push('## Documentation (English Mirrors)');
    lines.push('');
    for (const p of enDocs) {
      used.add(p.route);
      const desc = normalizeDashes(p.description || p.title);
      lines.push(`- [${p.title}](${SITE_URL}${p.mdPath}): ${desc}`);
    }
    lines.push('');
  }

  const remaining = pages.filter((p) => !used.has(p.route)).sort((a, b) => a.route.localeCompare(b.route));
  if (remaining.length > 0) {
    lines.push('## Additional Pages');
    lines.push('');
    for (const p of remaining) {
      const desc = normalizeDashes(p.description || p.title);
      lines.push(`- [${p.title}](${SITE_URL}${p.mdPath}): ${desc}`);
    }
    lines.push('');
  }

  lines.push('## Optional');
  lines.push('');
  for (const opt of OPTIONAL_LINKS) {
    lines.push(`- [${opt.title}](${opt.url}): ${normalizeDashes(opt.desc)}`);
  }
  lines.push('');

  return normalizeDashes(lines.join('\n'));
}

function walkHtmlFiles(dir, baseDir = dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(full, baseDir));
    } else if (entry.name.endsWith('.html')) {
      results.push(path.relative(baseDir, full).replace(/\\/g, '/'));
    }
  }
  return results.sort();
}

export function generateLlmsArtifacts(distDir) {
  if (!fs.existsSync(distDir)) {
    throw new Error(`dist directory not found: ${distDir}`);
  }

  const downloadMeta = loadDownloadMeta();
  const htmlFiles = walkHtmlFiles(distDir);
  const pages = [];
  const fullParts = [
    '# HorneroOS (Full Documentation Context)',
    '',
    '> Complete clean Markdown export of all indexable HorneroOS website and handbook pages.',
    '',
    `Canonical index: ${SITE_URL}/llms.txt`,
    '',
  ];

  for (const rel of htmlFiles) {
    const route = htmlRelToRoute(rel);
    if (EXCLUDED_ROUTES.has(route)) continue;
    const htmlPath = path.join(distDir, rel);
    const html = fs.readFileSync(htmlPath, 'utf8');
    if (/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html)) continue;

    const mdPath = routeToMarkdownPath(route);
    const meta = extractHtmlMeta(html, route);
    const page = {
      route,
      mdPath,
      title: meta.title,
      description: meta.description,
    };
    const md = htmlToMarkdown(html, page);
    const outPath = path.join(distDir, mdPath.replace(/^\/+/, ''));
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, md, 'utf8');
    pages.push(page);
  }

  // Keep llms-full.txt deterministic and start with core pages before docs
  const ordered = [...pages].sort((a, b) => {
    const rank = (r) => {
      if (r === '/') return 0;
      if (r === '/en/') return 1;
      if (!r.includes('/docs/')) return 2;
      if (r.startsWith('/docs/')) return 3;
      return 4;
    };
    const ra = rank(a.route);
    const rb = rank(b.route);
    return ra !== rb ? ra - rb : a.route.localeCompare(b.route);
  });

  for (const page of ordered) {
    const mdFile = path.join(distDir, page.mdPath.replace(/^\/+/, ''));
    const md = fs.readFileSync(mdFile, 'utf8');
    fullParts.push('---\n');
    fullParts.push(md);
  }

  const llmsTxt = buildLlmsTxt(pages, downloadMeta);
  const llmsFullTxt = normalizeDashes(fullParts.join('\n'));
  fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf8');
  fs.writeFileSync(path.join(distDir, 'llms-full.txt'), llmsFullTxt, 'utf8');

  return {
    count: pages.length,
    llmsTxtBytes: Buffer.byteLength(llmsTxt, 'utf8'),
    llmsFullBytes: Buffer.byteLength(llmsFullTxt, 'utf8'),
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const distDir = path.resolve(REPO_ROOT, process.argv[2] || 'dist');
  const { count, llmsTxtBytes, llmsFullBytes } = generateLlmsArtifacts(distDir);
  console.log(
    `generate-llms: wrote llms.txt (${(llmsTxtBytes / 1024).toFixed(1)} KiB), llms-full.txt (${(llmsFullBytes / 1024).toFixed(1)} KiB), and ${count} .md mirrors in ${path.relative(REPO_ROOT, distDir)}/`,
  );
}
