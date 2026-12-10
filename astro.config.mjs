import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import remarkDocsLinks from './src/lib/remark-docs-links.mjs';
import rehypeTaskLabels from './src/lib/rehype-task-labels.mjs';
import rehypeInternalRefs from './src/lib/rehype-internal-refs.mjs';

// HorneroOS/docs is checked out at its pinned commit before every build
// (scripts/sync-product-data.mjs --fetch-only); see docs/PRODUCT_DATA.md.
const pins = JSON.parse(readFileSync(new URL('./src/data/product/pins.json', import.meta.url), 'utf8'));
const captureData = JSON.parse(readFileSync(new URL('./src/data/capture-slots.json', import.meta.url), 'utf8'));
const capturedSlots = (Array.isArray(captureData) ? captureData : captureData.slots).filter(
  (s) => s.status === 'captured' && s.file && s.kind !== 'clip',
);
const capturedFiles = Object.fromEntries(capturedSlots.map((s) => [s.id, s.file]));

// Copy website-master captures referenced by HorneroOS/docs into dist/captures/
// at build time so public/captures/ never duplicates src/assets/captures/.
function copyDocsCaptures() {
  return {
    name: 'copy-docs-captures',
    hooks: {
      'astro:build:done'({ dir }) {
        const docsRoot = fileURLToPath(new URL('./.cache/product-src/docs', import.meta.url));
        const needed = new Set(['cap-term-06.png', 'cap-term-01.png']);
        const walk = (d) => {
          if (!existsSync(d)) return;
          for (const entry of readdirSync(d)) {
            const p = join(d, entry);
            if (statSync(p).isDirectory()) walk(p);
            else if (p.endsWith('.md')) {
              for (const m of readFileSync(p, 'utf8').matchAll(/\/captures\/(cap-[^)"'\s]+)/g)) needed.add(m[1]);
            }
          }
        };
        walk(docsRoot);
        const distCaptures = join(fileURLToPath(dir), 'captures');
        mkdirSync(distCaptures, { recursive: true });
        for (const slot of capturedSlots) {
          if (slot.docsOnly || slot.kind === 'clip' || !needed.has(slot.file)) continue;
          const src = fileURLToPath(new URL(`./src/assets/captures/${slot.file}`, import.meta.url));
          if (existsSync(src)) copyFileSync(src, join(distCaptures, slot.file));
        }
      },
    },
  };
}

// Canonical origin used for <link rel="canonical">, OpenGraph URLs and the
// sitemap. The apex domain redirects to this www hostname.
export default defineConfig({
  site: 'https://www.horneroos.com',
  output: 'static',
  // Spanish is the default and priority locale (served at the root). English
  // keeps its own tree under /en/. Every page exists in both locales.
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false, redirectToDefaultLocale: false },
  },
  // The single global stylesheet is small; inline it to avoid a render-blocking request.
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es-AR', en: 'en' } }, filter: (page) => !page.includes('/search') }),
    copyDocsCaptures(),
  ],
  markdown: {
    // Dual Shiki themes: token colors come from CSS variables so code
    // meets WCAG AA contrast on both the night and newsprint surfaces
    // (see the `pre` rules in src/styles/global.css). The inherited
    // single theme rendered comments at 3.1:1 on the dark surface.
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
      defaultColor: false,
    },
    processor: unified({
      remarkPlugins: [[
        remarkDocsLinks,
        { docsRoot: './.cache/product-src/docs', repo: pins.sources.docs.repo, sha: pins.sources.docs.sha, capturedFiles },
      ]],
      rehypePlugins: [rehypeTaskLabels, rehypeInternalRefs],
    }),
  },
});
