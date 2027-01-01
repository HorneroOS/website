import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  SITE_URL,
  buildLlmsTxt,
  decodeEntities,
  htmlRelToRoute,
  htmlToMarkdown,
  normalizeDashes,
  routeToMarkdownPath,
} from './generate-llms.mjs';

const DIST_DIR = path.resolve('dist');
const EM_EN_DASH_RE = /[\u2013\u2014]|&(?:mdash|ndash);/i;

test('routeToMarkdownPath maps root, localized, and nested routes deterministically', () => {
  assert.equal(routeToMarkdownPath('/'), '/index.md');
  assert.equal(routeToMarkdownPath('/en/'), '/en/index.md');
  assert.equal(routeToMarkdownPath('/en'), '/en/index.md');
  assert.equal(routeToMarkdownPath('/desktop/'), '/desktop.md');
  assert.equal(routeToMarkdownPath('/desktop'), '/desktop.md');
  assert.equal(routeToMarkdownPath('/install/arch/'), '/install/arch.md');
  assert.equal(routeToMarkdownPath('/docs/'), '/docs.md');
  assert.equal(routeToMarkdownPath('/docs/getting-started/'), '/docs/getting-started.md');
  assert.equal(routeToMarkdownPath('/en/docs/getting-started/?foo=1#bar'), '/en/docs/getting-started.md');
});

test('htmlRelToRoute converts dist HTML paths to canonical routes', () => {
  assert.equal(htmlRelToRoute('index.html'), '/');
  assert.equal(htmlRelToRoute('en/index.html'), '/en/');
  assert.equal(htmlRelToRoute('desktop/index.html'), '/desktop/');
  assert.equal(htmlRelToRoute('docs/getting-started/index.html'), '/docs/getting-started/');
});

test('decodeEntities and normalizeDashes convert em/en dashes to ASCII hyphen', () => {
  assert.equal(normalizeDashes('a\u2014b\u2013c &mdash; &ndash; &#8211; &#8212; &#x2013; &#x2014;'), 'a-b-c - - - - - -');
  assert.equal(decodeEntities('Hornero &mdash; Signal &ndash; &quot;v0.3.0&quot;'), 'Hornero - Signal - "v0.3.0"');
});

test('htmlToMarkdown strips chrome, scripts, SVGs, and AgentDocsBar while preserving content', () => {
  const sampleHtml = `
    <!doctype html>
    <html>
      <body>
        <main id="main">
          <aside data-agent-docs-bar><button>For Humans</button><a href="/index.md">Markdown</a></aside>
          <aside class="docs-sidebar"><nav><a href="/docs/">Sidebar nav</a></nav></aside>
          <div class="docs-mobile-toolbar"><button>Sections</button></div>
          <aside class="docs-toc-rail"><ul><li>TOC item</li></ul></aside>
          <nav class="docs-breadcrumbs"><ol><li>Docs</li></ol></nav>
          <article class="prose">
            <h1>HorneroOS &mdash; Desktop</h1>
            <p>Install via <a href="/install/">ISO</a> or <code>horneroctl</code>.</p>
            <svg><path d="M0 0"></path></svg>
            <script>console.log('nope')</script>
            <style>.x{color:red}</style>
            <div class="doc-code-block">
              <div class="doc-code-bar"><span>sh</span><button>Copy</button></div>
              <pre data-language="sh"><code>horneroctl status\n</code></pre>
            </div>
            <table>
              <tr><th>Mode</th><th>Desc</th></tr>
              <tr><td>Signal Night</td><td>Dark theme &ndash; default</td></tr>
            </table>
          </article>
          <nav class="docs-pagination"><a href="/next/">Next</a></nav>
        </main>
      </body>
    </html>
  `;

  const md = htmlToMarkdown(sampleHtml, { route: '/desktop/', mdPath: '/desktop.md' });
  assert.match(md, new RegExp(`^Source: ${SITE_URL}/desktop/`));
  assert.match(md, new RegExp(`Markdown: ${SITE_URL}/desktop\\.md`));
  assert.match(md, new RegExp(`Index: ${SITE_URL}/llms\\.txt`));
  assert.match(md, /# HorneroOS - Desktop/);
  assert.match(md, /\[ISO\]\(https:\/\/www\.horneroos\.com\/install\/\)/);
  assert.match(md, /`horneroctl`/);
  assert.match(md, /```sh\nhorneroctl status\n```/);
  assert.match(md, /\| Mode \| Desc \|/);
  assert.match(md, /Dark theme - default/);
  assert.doesNotMatch(md, /For Humans|Sidebar nav|TOC item|console\.log|doc-code-bar|Sections/);
  assert.doesNotMatch(md, EM_EN_DASH_RE);
});

test('htmlToMarkdown preserves angle-bracket placeholders, content buttons, blockquote links, nested lists, and code indentation', () => {
  const html = `
    <main>
      <p>Run <code>sudo pacman -S &lt;pkg&gt;</code> carefully.</p>
      <table>
        <tr><th>Mode</th><th>Command</th></tr>
        <tr><th><button type="button" data-mm-mode="focus">CH 01 · Focus</button></th><td><code>horneroctl store install &lt;pkg&gt;</code></td></tr>
      </table>
      <blockquote>
        <p>Start with <a href="/install/arch/">AUR guide</a> or <a href="/try/">VM guide</a>.</p>
      </blockquote>
      <ul>
        <li>Parent
          <ul>
            <li>Child</li>
          </ul>
        </li>
      </ul>
      <pre data-language="text"><code>  - 10 (indented)\n    + 5 (nested)</code></pre>
      <button type="button" class="copy-btn" data-copy-btn>Copy</button>
    </main>
  `;

  const md = htmlToMarkdown(html, { route: '/modes/', mdPath: '/modes.md' });
  assert.match(md, /`sudo pacman -S <pkg>`/);
  assert.match(md, /\| CH 01 · Focus \| `horneroctl store install <pkg>` \|/);
  assert.match(md, /> Start with \[AUR guide\]\(https:\/\/www\.horneroos\.com\/install\/arch\/\) or \[VM guide\]\(https:\/\/www\.horneroos\.com\/try\/\)\./);
  assert.match(md, /- Parent\n  - Child/);
  assert.match(md, /```text\n  - 10 \(indented\)\n    \+ 5 \(nested\)\n```/);
  assert.doesNotMatch(md, /^Copy$/m);
  assert.doesNotMatch(md, /@@(?:BC|IC)_/);
});

test('buildLlmsTxt emits strict llmstxt.org v2.1 format with canonical URLs and zero em/en dashes', () => {
  const samplePages = [
    { route: '/', mdPath: '/index.md', title: 'HorneroOS', description: 'Workstation home' },
    { route: '/install/', mdPath: '/install.md', title: 'Install', description: 'Download and verify ISO' },
    { route: '/en/', mdPath: '/en/index.md', title: 'HorneroOS (EN)', description: 'English home' },
    { route: '/docs/', mdPath: '/docs.md', title: 'Documentation', description: 'Handbook index' },
    { route: '/en/docs/', mdPath: '/en/docs.md', title: 'Documentation', description: 'English handbook index' },
  ];
  const txt = buildLlmsTxt(samplePages, {
    version: '0.3.0',
    iso: { name: 'horneroos-0.3.0-x86_64.iso', sizeLabel: '3.2 GB' },
  });

  assert.ok(txt.startsWith('# HorneroOS\n\n> '));
  assert.match(txt, /https:\/\/www\.horneroos\.com\/llms-full\.txt/);
  assert.match(txt, /^## Overview & Editions$/m);
  assert.match(txt, /^## Install, Try & Releases$/m);
  assert.match(txt, /^## English Site \(\/en\/\)$/m);
  assert.match(txt, /^## Documentation \(Handbook\)$/m);
  assert.match(txt, /^## Optional$/m);
  assert.match(txt, /https:\/\/github\.com\/HorneroOS/);
  assert.match(txt, /https:\/\/github\.com\/HorneroOS\/hornero/);
  assert.match(txt, /https:\/\/github\.com\/HorneroOS\/shell/);
  assert.match(txt, /https:\/\/github\.com\/HorneroOS\/config/);
  assert.match(txt, /https:\/\/github\.com\/HorneroOS\/installer/);
  assert.match(txt, /https:\/\/github\.com\/HorneroOS\/docs/);
  assert.doesNotMatch(txt, EM_EN_DASH_RE);
});

test('built dist/ contains valid llms.txt, llms-full.txt, and clean .md mirrors', { skip: !fs.existsSync(path.join(DIST_DIR, 'llms.txt')) }, () => {
  const llmsTxt = fs.readFileSync(path.join(DIST_DIR, 'llms.txt'), 'utf8');
  const llmsFull = fs.readFileSync(path.join(DIST_DIR, 'llms-full.txt'), 'utf8');

  assert.ok(llmsTxt.startsWith('# HorneroOS\n\n> '));
  assert.match(llmsTxt, /## Optional/);
  assert.doesNotMatch(llmsTxt, EM_EN_DASH_RE);
  assert.doesNotMatch(llmsFull, EM_EN_DASH_RE);
  assert.doesNotMatch(llmsFull, /data-agent-docs-bar|<script\b/i);

  const mdLinks = [...llmsTxt.matchAll(/\(https:\/\/www\.horneroos\.com(\/[^)\s]+\.md)\)/g)].map((m) => m[1]);
  assert.ok(mdLinks.length > 50, `Expected >50 .md mirror links in llms.txt, got ${mdLinks.length}`);

  for (const rel of mdLinks) {
    const file = path.join(DIST_DIR, rel.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(file), `Missing .md mirror referenced by llms.txt: ${rel}`);
  }

  for (const sampleRel of ['index.md', 'en/index.md', 'desktop.md', 'docs.md', 'install.md']) {
    const content = fs.readFileSync(path.join(DIST_DIR, sampleRel), 'utf8');
    assert.match(content, /^Source: https:\/\/www\.horneroos\.com\//);
    assert.doesNotMatch(content, /data-agent-docs-bar|For Humans|For Agents|<script\b|<svg\b/i);
    assert.doesNotMatch(content, EM_EN_DASH_RE);
  }
});
