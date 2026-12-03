#!/usr/bin/env node
// Generate the site's product data from pinned Hornero sources.
//
// Inputs:  src/data/product/pins.json  (repo + 40-hex SHA per source)
// Usage:   npm run data:sync   (regenerate from pins, refresh release tags)
//          npm run data:bump   (move pins to current mains, then sync)
//          npm run data:check  (CI: committed data == data from pins)
//          npm run build       (runs --fetch-only first: pinned docs checkout)
// Outputs: src/data/product/{layouts,themes,releases,editions,greeter,wallpapers,terminals,palette-applications,extensions,apps-catalog}.json
//
// Product facts on /layouts, /themes, /releases and /terminals come from these files, and
// these files come only from the pinned commits: never edit them by hand.
// `--check` regenerates into memory and fails when the committed files
// differ (CI), so the data can never drift from its pins.
//
// Sources are fetched with a shallow `git fetch <sha>` into .cache/, so the
// script needs git and network access but no GitHub token.

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = join(ROOT, 'src/data/product');
const CACHE = join(ROOT, '.cache/product-src');
const CHECK = process.argv.includes('--check');
const BUMP = process.argv.includes('--bump');
const LOCAL = process.argv.includes('--local');
// --fetch-only: check out the pinned sources (the docs pages read
// .cache/product-src/docs at build time) without regenerating any data.
const FETCH_ONLY = process.argv.includes('--fetch-only');

const MODULE_LABELS = {
  activeWindow: 'Active window',
  audioSlider: 'Volume',
  battery: 'Battery',
  brightnessSlider: 'Brightness',
  clock: 'Clock',
  kbLayout: 'Keyboard layout',
  logo: 'Logo',
  media: 'Media',
  pinnedApps: 'Pinned apps',
  power: 'Power',
  quickActions: 'Quick actions',
  resources: 'Resources',
  statusIcons: 'Status icons',
  tray: 'Tray',
  weather: 'Weather',
  workspaces: 'Workspaces',
};
const EDGES = ['top', 'bottom', 'left', 'right'];
const STYLES = ['attached', 'floating', 'dock', 'islands', 'inset'];

function fail(msg) {
  console.error(`sync-product-data: ${msg}`);
  process.exit(1);
}

function checkout(name, { repo, sha }) {
  if (!/^[0-9a-f]{40}$/.test(sha)) fail(`${name}: pin must be a full 40-hex SHA, got ${sha}`);
  const dir = join(CACHE, name);
  const git = (...args) => execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8' }).trim();
  if (!existsSync(join(dir, '.git'))) {
    mkdirSync(dir, { recursive: true });
    git('init', '-q');
    git('remote', 'add', 'origin', repo);
  }
  let head = '';
  try {
    head = execFileSync('git', ['-C', dir, 'rev-parse', '--verify', '-q', 'HEAD'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    head = '';
  }
  if (head !== sha) {
    git('fetch', '-q', '--depth', '1', 'origin', sha);
    git('checkout', '-q', '--detach', sha);
  }
  if (git('rev-parse', 'HEAD') !== sha) fail(`${name}: checkout is not at ${sha}`);
  return dir;
}

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const label = (id) => MODULE_LABELS[id] ?? id;

function enabledIds(list) {
  return (Array.isArray(list) ? list : []).filter((e) => e && e.enabled !== false && e.id).map((e) => e.id);
}

function presetBars(bar) {
  const groupsOf = (g = {}) => ({
    start: enabledIds(g.start).map(label),
    center: enabledIds(g.center).map(label),
    end: enabledIds(g.end).map(label),
  });
  if (!Array.isArray(bar.bars) || bar.bars.length === 0) {
    throw new Error('preset must declare at least one bar in bar.bars');
  }
  const seen = new Set();
  const normalized = bar.bars
    .filter((b) => EDGES.includes(b.edge) && !seen.has(b.edge) && seen.add(b.edge))
    .map((b) => ({
      edge: b.edge,
      style: STYLES.includes(b.style) ? b.style : 'attached',
      clear: b.backdrop === 'clear',
      groups: groupsOf(b.groups),
    }));
  if (normalized.length === 0) throw new Error('preset has no bars with a valid edge');
  return normalized;
}

function layouts(shellDir) {
  const dir = join(shellDir, 'presets');
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => {
      const p = readJson(join(dir, f));
      return {
        id: f.replace(/\.json$/, ''),
        name: p._name ?? f,
        description: p._description ?? '',
        bars: presetBars(p.bar ?? {}),
      };
    });
}

// The official themes are the Hornero Signal built-ins that horneroctl
// accepts (`appearance theme set`), so read them from the pinned hornero source.
function officialThemes(horneroDir) {
  const src = readFileSync(join(horneroDir, 'cli/modules/hornero_core/signal.v'), 'utf8');
  const m = /pub const signal_builtin_theme_ids = \[([^\]]*)\]/.exec(src);
  if (!m) fail('signal_builtin_theme_ids not found in hornero signal.v');
  return [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
}

/**
 * Build the site's edition/compositor data from the pinned Hornero catalogue.
 * Editorial copy stays in Astro; readiness and composition remain canonical.
 * @param {string} horneroDir Checkout directory for the pinned Hornero source.
 * @returns {{version: number, editions: object[], compositors: object[]}}
 */
function editionCatalogue(horneroDir) {
  const source = parseYaml(readFileSync(join(horneroDir, 'editions/catalogue.yaml'), 'utf8'));
  const editions = Object.entries(source.editions ?? {}).map(([id, edition]) => ({
    id,
    title: edition.title,
    maturity: edition.maturity,
    role: edition.role,
    extends: edition.extends ?? null,
    packageSets: edition.packageSets ?? [],
    compositor: edition.compositor ?? null,
    ...(edition.defaultPerformanceProfile ? { defaultPerformanceProfile: edition.defaultPerformanceProfile } : {}),
    ...(Array.isArray(edition.recommendedPerformanceProfiles)
      ? { recommendedPerformanceProfiles: edition.recommendedPerformanceProfiles }
      : {}),
  }));
  const compositors = Object.entries(source.compositors ?? {}).map(([id, compositor]) => ({
    id,
    maturity: compositor.maturity,
    capabilities: compositor.capabilities ?? [],
  }));
  const hasPerfPlatform =
    Boolean(source.kernelProviders && Object.keys(source.kernelProviders).length > 0) ||
    Boolean(source.performanceProfiles && Object.keys(source.performanceProfiles).length > 0);
  const kernelProviders = source.kernelProviders
    ? Object.entries(source.kernelProviders).map(([id, provider]) => ({
        id,
        title: provider.title ?? id,
        repos: provider.repos ?? [],
        keyring: provider.keyring ?? null,
        sigLevel: provider.sigLevel ?? null,
        trustAnchor: provider.trustAnchor ?? null,
        repositoryLevel: typeof provider.repositoryLevel === 'number' ? provider.repositoryLevel : 0,
        url: provider.url ?? null,
        default: provider.default === true,
        levels: provider.levels
          ? Object.entries(provider.levels).map(([level, spec]) => ({
              level: Number(level),
              title: spec.title ?? `Level ${level}`,
              description: spec.description ?? '',
              allowlistedPackages: spec.allowlistedPackages ?? [],
              optInOnly: spec.optInOnly === true,
            }))
          : [],
      }))
    : undefined;
  const kernels =
    hasPerfPlatform && source.kernels
      ? Object.entries(source.kernels).map(([id, kernel]) => ({
          id,
          provider: kernel.provider ?? 'arch-official',
          packages: kernel.packages ?? [id],
          headers: kernel.headers ?? `${id}-headers`,
          image: kernel.image ?? `vmlinuz-${id}`,
          maturity: kernel.maturity ?? 'supported',
          default: kernel.default === true,
          repositoryLevel: typeof kernel.repositoryLevel === 'number' ? kernel.repositoryLevel : 0,
          nvidiaModule: kernel.nvidiaModule ?? null,
          eacSigned: kernel.eacSigned === true,
          schedExt: kernel.schedExt === true,
          notes: kernel.notes ?? null,
        }))
      : undefined;
  const performanceProfiles = source.performanceProfiles
    ? Object.entries(source.performanceProfiles).map(([id, profile]) => ({
        id,
        title: profile.title ?? id,
        default: profile.default === true,
        scxScheduler: profile.scxScheduler ?? null,
        powerProfile: profile.powerProfile ?? 'balanced',
        systemdSlice: profile.systemdSlice ?? 'user.slice',
        requiresRebootForEac: profile.requiresRebootForEac === true,
        fallbackScheduler: profile.fallbackScheduler ?? 'eevdf',
      }))
    : undefined;
  return {
    version: source.version,
    editions,
    compositors,
    ...(kernelProviders ? { kernelProviders } : {}),
    ...(kernels ? { kernels } : {}),
    ...(performanceProfiles ? { performanceProfiles } : {}),
    studio: studioProjection(source),
    gaming: gamingProjection(source),
  };
}

/**
 * Project the canonical Studio composition from the pinned Hornero
 * catalogue (HorneroOS/hornero editions/catalogue.yaml). The site never
 * duplicates product truth: titles, package names, provenance, license
 * class and maturity come only from this projection. Fails closed when
 * the catalogue shape drifts.
 * @param {object} source Parsed editions/catalogue.yaml.
 * @returns {{specializations: object[], applications: object[], audioModes: object[], performanceMode: object|null}}
 */
function studioProjection(source) {
  const applications = source.studioApplications ?? {};
  const provenance = source.studioProvenance ?? {};
  const apps = Object.entries(applications).map(([id, app]) => {
    if (!app || typeof app.title !== 'string' || !app.title.trim()) {
      fail(`studio application ${id} is missing a title`);
    }
    // Provenance is keyed by package name; an application's own id only
    // matches when it is also its package (the vendor entry
    // artcraft-launcher -> ai.storyteller.artcraft-launcher does not).
    const prov = provenance[id] ?? (app.packages ?? []).map((pkg) => provenance[pkg]).find((entry) => entry) ?? {};
    return {
      id,
      title: app.title,
      packages: app.packages ?? [],
      experimental: app.experimental === true,
      availability: app.availability ?? null,
      notes: app.notes ?? null,
      source: prov.source ?? null,
      licenses: prov.licenses ?? [],
      licenseClass: prov.licenseClass ?? null,
      optional: typeof prov.optional === 'boolean' ? prov.optional : null,
      support: prov.support ?? null,
      ...(app.launcherManaged === true ? { launcherManaged: true } : {}),
      ...(app.requiresLauncher ? { requiresLauncher: app.requiresLauncher } : {}),
      ...(app.antiCheat ? { antiCheat: app.antiCheat } : {}),
      ...(app.proprietaryConsentRequired === true ? { proprietaryConsentRequired: true } : {}),
    };
  });
  const appIds = new Set(apps.map((app) => app.id));
  const specializations = Object.entries(source.studioSpecializations ?? {}).map(([id, spec]) => {
    if (!spec || typeof spec.title !== 'string' || !spec.title.trim()) {
      fail(`studio specialization ${id} is missing a title`);
    }
    const members = spec.applications ?? [];
    for (const member of members) {
      if (!appIds.has(member)) fail(`studio specialization ${id} references unknown application ${member}`);
    }
    return { id, title: spec.title, applications: members };
  });
  if (apps.length === 0 || specializations.length === 0) {
    fail('studio catalogue projection is empty: studioApplications/studioSpecializations missing');
  }
  const audioModes = Object.entries(source.studioAudioModes ?? {}).map(([id, mode]) => ({
    id,
    title: mode.title ?? id,
    isDefault: mode.default === true,
    explicitOptIn: mode.explicitOptIn === true,
  }));
  const perf = source.studioPerformanceMode ?? null;
  return {
    specializations,
    applications: apps,
    audioModes,
    performanceMode: perf
      ? {
          title: perf.title ?? 'Temporary Performance',
          explicitOptIn: perf.explicitOptIn === true,
          temporary: perf.temporary === true,
          usesPowerProfilesDaemon: perf.usesPowerProfilesDaemon === true,
        }
      : null,
  };
}

/**
 * Project the canonical Gaming composition from the pinned Hornero
 * catalogue. Same contract as the Studio projection: the site never
 * duplicates product truth and fails closed on shape drift. Returns
 * null while the pinned catalogue has no gaming section (Gaming is
 * planned; the page must render its planned state without data).
 * @param {object} source Parsed editions/catalogue.yaml.
 * @returns {{specializations: object[], applications: object[]}|null}
 */
function gamingProjection(source) {
  const applications = source.gamingApplications ?? {};
  const provenance = source.gamingProvenance ?? {};
  const apps = Object.entries(applications).map(([id, app]) => {
    if (!app || typeof app.title !== 'string' || !app.title.trim()) {
      fail(`gaming application ${id} is missing a title`);
    }
    const prov = provenance[id] ?? {};
    return {
      id,
      title: app.title,
      packages: app.packages ?? [],
      experimental: app.experimental === true,
      availability: app.availability ?? null,
      notes: app.notes ?? null,
      source: prov.source ?? null,
      licenses: prov.licenses ?? [],
      licenseClass: prov.licenseClass ?? null,
      optional: typeof prov.optional === 'boolean' ? prov.optional : null,
      support: prov.support ?? null,
      ...(app.launcherManaged === true ? { launcherManaged: true } : {}),
      ...(app.requiresLauncher ? { requiresLauncher: app.requiresLauncher } : {}),
      ...(app.antiCheat ? { antiCheat: app.antiCheat } : {}),
      ...(app.proprietaryConsentRequired === true ? { proprietaryConsentRequired: true } : {}),
    };
  });
  const appIds = new Set(apps.map((app) => app.id));
  const specializations = Object.entries(source.gamingSpecializations ?? {}).map(([id, spec]) => {
    if (!spec || typeof spec.title !== 'string' || !spec.title.trim()) {
      fail(`gaming specialization ${id} is missing a title`);
    }
    const members = spec.applications ?? [];
    for (const member of members) {
      if (!appIds.has(member)) fail(`gaming specialization ${id} references unknown application ${member}`);
    }
    return { id, title: spec.title, applications: members, isDefault: spec.default === true };
  });
  if (apps.length === 0 && specializations.length === 0) return null;
  if (apps.length === 0 || specializations.length === 0) {
    fail('gaming catalogue projection is partial: gamingApplications/gamingSpecializations missing');
  }
  return { specializations, applications: apps };
}

// Terminal integrations and their package roles are owned by the pinned
// config factory profile. Keep the website a projection of that contract.
function terminalIntegrations(configDir) {
  const factory = readJson(join(configDir, 'profiles/factory.json'));
  const terminal = factory.terminal;
  if (!terminal || !Array.isArray(terminal.integrations)) {
    fail('factory profile is missing terminal.integrations');
  }
  const ids = new Set();
  const requiredMetadata = ['name', 'package', 'configPath', 'configExample', 'palette', 'palettePath', 'detail', 'note'];
  for (const item of terminal.integrations) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) fail('terminal integration must be an object');
    if (typeof item.id !== 'string' || !item.id.trim() || ids.has(item.id)) fail(`terminal integration has a missing or duplicate id: ${item.id}`);
    if (!requiredMetadata.every((key) => typeof item[key] === 'string' && item[key].trim())) {
      fail(`terminal integration ${item.id} is missing required display or configuration metadata`);
    }
    if (!['default', 'optional'].includes(item.role)) {
      fail(`terminal integration ${item.id} has unsupported role ${item.role}`);
    }
    ids.add(item.id);
  }
  if (!ids.has(terminal.default)) fail(`default terminal ${terminal.default} is not in terminal.integrations`);
  return {
    default: terminal.default,
    integrations: terminal.integrations.map((item) => ({
      id: item.id,
      name: item.name,
      role: item.role,
      package: item.package,
      detail: item.detail,
      configExample: item.configExample,
      configPath: item.configPath,
      palette: item.palette,
      palettePath: item.palettePath,
      note: item.note,
    })),
  };
}

// Optional non-terminal applications with native wallpaper-derived themes
// are catalogued by the same factory profile and projected onto the site.
function paletteApplications(configDir) {
  const factory = readJson(join(configDir, 'profiles/factory.json'));
  const items = factory.paletteApplications;
  if (!Array.isArray(items)) fail('factory profile is missing paletteApplications');
  const ids = new Set();
  const requiredMetadata = ['name', 'package', 'category', 'configSource', 'configPath', 'theme', 'themeSource', 'themePath', 'detail', 'note'];
  for (const item of items) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) fail('palette application must be an object');
    if (typeof item.id !== 'string' || !item.id.trim() || ids.has(item.id)) {
      fail(`palette application has a missing or duplicate id: ${item.id}`);
    }
    if (!requiredMetadata.every((key) => typeof item[key] === 'string' && item[key].trim())) {
      fail(`palette application ${item.id} is missing required display or configuration metadata`);
    }
    if (item.role !== 'optional') fail(`palette application ${item.id} must remain explicitly optional`);
    ids.add(item.id);
  }
  return items.map(({ id, name, package: packageName, category, theme, detail, note }) => ({
    id,
    name,
    package: packageName,
    category,
    theme,
    detail,
    note,
    role: 'optional',
  }));
}

// The Signal-native greeter (HorneroOS/greeter#51) bundles no media: there
// is no scene catalogue to project any more. This projection carries the
// facts the /greeter page states about the theme itself, read from the
// pinned checkout and failing closed on drift: the theme.conf defaults,
// the components that make up the design, the built-in palettes and
// languages, and the offscreen renders the greeter repository publishes
// under screens/ (renders of the real sddm-greeter-qt6 --test-mode, not
// captures of a real login; the website links to them, it does not serve
// them as screenshots \u2014 see docs/CAPTURES.md).
function greeter(greeterDir) {
  if (existsSync(join(greeterDir, 'media'))) {
    fail('greeter checkout has a media/ tree: the Signal-native greeter bundles no media, so this projection would be wrong');
  }
  const components = ['HorizonField.qml', 'ChannelStrip.qml', 'HorneroSprite.qml', 'Signal.js', 'Strings.js', 'UserVideo.qml'];
  for (const name of components) {
    if (!existsSync(join(greeterDir, 'components', name))) fail(`greeter component components/${name} is missing`);
  }
  const themeText = readFileSync(join(greeterDir, 'theme.conf'), 'utf8');
  const raw = {};
  for (const line of themeText.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('[')) continue;
    const eq = trimmed.indexOf('=');
    if (eq > 0) raw[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim();
  }
  const stringKey = (key, allowed) => {
    if (!(key in raw)) fail(`greeter theme.conf is missing ${key}`);
    if (allowed && !allowed.includes(raw[key])) fail(`greeter theme.conf ${key}=${raw[key]} is not one of ${allowed.join(', ')}`);
    return raw[key];
  };
  const boolKey = (key) => {
    const value = stringKey(key, ['true', 'false']);
    return value === 'true';
  };
  const backgroundDim = Number(stringKey('backgroundDim'));
  if (!Number.isFinite(backgroundDim) || backgroundDim < 0.3 || backgroundDim > 0.9) {
    fail(`greeter theme.conf backgroundDim=${raw.backgroundDim} is outside its documented 0.3-0.9 range`);
  }
  if (stringKey('backgroundImage') !== '') {
    fail('greeter theme.conf backgroundImage default must stay empty (nothing is bundled)');
  }
  if (stringKey('backgroundSeed') !== '') {
    fail('greeter theme.conf backgroundSeed default must stay empty (a new sky each day per machine)');
  }
  const defaults = {
    colorScheme: stringKey('colorScheme', ['auto', 'night', 'day']),
    highContrast: boolKey('highContrast'),
    largeText: boolKey('largeText'),
    reducedMotion: boolKey('reducedMotion'),
    language: stringKey('language'),
    voice: stringKey('voice', ['cozy', 'plain']),
    mascot: boolKey('mascot'),
    background: stringKey('background', ['horizon', 'plain']),
    backgroundMotion: boolKey('backgroundMotion'),
    backgroundDim,
    showUserChannels: boolKey('showUserChannels'),
    allowOtherUser: boolKey('allowOtherUser'),
    confirmPower: boolKey('confirmPower'),
  };
  const signal = readFileSync(join(greeterDir, 'components/Signal.js'), 'utf8');
  const palettes = [
    ['night', 'Signal Night', 'var NIGHT'],
    ['day', 'Signal Day', 'var DAY'],
    ['highContrast', 'Signal High Contrast', 'var CONTRAST'],
  ]
    .filter(([, , marker]) => signal.includes(marker))
    .map(([id, name]) => ({ id, name }));
  if (palettes.length !== 3) fail('greeter Signal.js must define the Night, Day and High Contrast palettes');
  const strings = readFileSync(join(greeterDir, 'components/Strings.js'), 'utf8');
  const languages = [
    ['en', 'var EN'],
    ['es', 'var ES'],
  ]
    .filter(([, marker]) => strings.includes(marker))
    .map(([id]) => id);
  if (languages.length !== 2) fail('greeter Strings.js must define the English and Spanish tables');
  const pngSize = (path) => {
    const bytes = readFileSync(path);
    if (bytes.length < 24 || bytes.toString('latin1', 1, 4) !== 'PNG') fail(`${path} is not a PNG`);
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
  };
  const renderFiles = [
    'screens/screenshot.png',
    ...readdirSync(join(greeterDir, 'screens/signal'))
      .filter((file) => file.endsWith('.png'))
      .sort()
      .map((file) => `screens/signal/${file}`),
  ];
  const renders = renderFiles.map((file) => ({ file, ...pngSize(join(greeterDir, file)) }));
  if (renders.length === 0) fail('greeter screens/ has no offscreen renders');
  return {
    version: 1,
    design: 'signal',
    bundledMedia: false,
    components,
    palettes,
    languages,
    defaults,
    renders,
  };
}

function themes(configDir, official) {
  const dir = join(configDir, 'profiles/themes');
  // The site's six-swatch study reads the Hornero Signal roles under
  // editorial names: ground, panel, ink, signal (amber), cue (celeste), phosphor.
  const keep = {
    background: 'ground',
    surface: 'panel',
    text: 'ink',
    primary: 'signal',
    secondary: 'cue',
    accent: 'phosphor',
  };
  const list = readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(dir, d.name, 'theme.json')))
    .map((d) => {
      const t = readJson(join(dir, d.name, 'theme.json'));
      return {
        id: t.id,
        name: t.name,
        mode: t.mode ?? (t.darkMode ? 'dark' : 'light'),
        description: t.description ?? '',
        official: official.includes(t.id),
        collection: t.collection ?? null,
        collectionOrder: t.collectionOrder ?? null,
        paletteModel: t.palette?.signal ? 'semantic' : 'wallpaper',
        gtkTheme: t.gtkTheme ?? null,
        iconTheme: t.iconTheme ?? null,
        // Packs without a static palette derive their colours from the
        // wallpaper when applied.
        palette: Object.fromEntries(
          Object.entries(keep).filter(([, role]) => t.palette?.[role]).map(([k, role]) => [k, t.palette[role].toUpperCase()]),
        ),
      };
    });
  const rank = (t) => (t.collection === 'hornero-originals' ? t.collectionOrder : 1000);
  return list.sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}

// The wallpaper photo catalogue is a projection of the config repository's
// provenance manifest. Website cards must not invent or duplicate credits.
function wallpapers(configDir) {
  const source = readJson(join(configDir, 'profiles/themes/wallpaper-provenance.json'));
  if (source.schemaVersion !== 1 || !Array.isArray(source.items)) {
    fail('wallpaper provenance manifest has an unsupported shape');
  }
  return source.items.map((item) => {
    for (const width of [720, 1280]) {
      const path = join(ROOT, 'public/wallpapers/argentina', `${item.id}-${width}.webp`);
      if (!existsSync(path)) fail(`wallpaper ${item.id} has no ${width}px website preview ${path}`);
      const hash = createHash('sha256').update(readFileSync(path)).digest('hex');
      if (item[`websitePreview${width}Sha256`] && hash !== item[`websitePreview${width}Sha256`]) {
        fail(`wallpaper ${item.id} ${width}px preview SHA-256 differs from config provenance`);
      }
    }
    const previewPath = join(ROOT, 'public/wallpapers/argentina', `${item.id}-1280.webp`);
    const previewHash = createHash('sha256').update(readFileSync(previewPath)).digest('hex');
    return {
    id: item.id,
    title: item.title,
    place: item.place,
    themeId: item.themeId,
    aestheticTags: item.aestheticTags,
    photographer: item.photographer,
    sourcePage: item.sourcePage,
    license: item.license,
    licenseUrl: item.licenseUrl,
    attribution: item.attribution,
    modification: item.modification,
    preview: `/wallpapers/argentina/${item.id}-1280.webp`,
    previewSmall: `/wallpapers/argentina/${item.id}-720.webp`,
    previewAlt: `${item.title}, a photograph of ${item.place}.`,
    previewSha256: previewHash,
    };
  });
}

function releases(horneroDir, tags) {
  const relDir = join(horneroDir, 'releases');
  const manDir = join(horneroDir, 'manifests');
  const candidate = readFileSync(join(manDir, 'candidate'), 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .find((l) => l && !l.startsWith('#'));
  const manifests = new Map();
  for (const f of readdirSync(manDir).filter((f) => f.endsWith('.yaml'))) {
    const m = parseYaml(readFileSync(join(manDir, f), 'utf8'));
    manifests.set(m.name, { file: f, ...m });
  }
  const out = readdirSync(relDir)
    .filter((f) => /^v.*\.yaml$/.test(f))
    .map((f) => {
      const r = parseYaml(readFileSync(join(relDir, f), 'utf8'));
      // One release = one version = one manifest (hornero check-manifests).
      if (r.name !== `v${r.version}` || r.manifest !== `hornero-${r.version}`) {
        fail(`${f}: name ${r.name}, version ${r.version} and manifest ${r.manifest} disagree`);
      }
      const m = manifests.get(r.manifest);
      if (!m) fail(`${f}: manifest ${r.manifest} not found`);
      // Git tags are the truth (checklists were not always ticked): tagged,
      // else a record the maintainers marked `published: true` (a reviewed
      // release that reached users, e.g. AUR-only package releases cut
      // before the git tag), else the current candidate, else an untagged
      // composition record.
      const tagged = tags.includes(r.tag ?? r.name);
      const pin = (c) =>
        m.components?.[c]?.sha ? { sha: m.components[c].sha, subject: m.components[c].subject ?? '' } : null;
      return {
        name: r.name,
        version: r.version,
        date: String(m.date),
        status: tagged ? 'tagged' : r.published === true ? 'published' : m.file === candidate ? 'candidate' : 'untagged',
        summary: (r.summary ?? '').trim(),
        manifest: r.manifest,
        shell: pin('shell'),
        config: pin('config'),
        installer: m.components?.installer?.status ?? 'future',
        iso: m.components?.iso?.status ?? 'future',
      };
    });
  // Newest first: compare major.minor.patch, then the pre-release number
  // (draft < preview2 < preview14 < final).
  const key = (v) => {
    const [core, pre = ''] = v.version.split('-');
    const nums = core.split('.').map(Number);
    if (!pre) return [...nums, Number.MAX_SAFE_INTEGER];
    const n = /(\d+)$/.exec(pre);
    return [...nums, pre.startsWith('draft') ? -1 : n ? Number(n[1]) : 0];
  };
  const cmp = (a, b) => {
    const [ka, kb] = [key(a), key(b)];
    for (let i = 0; i < ka.length; i += 1) if (ka[i] !== kb[i]) return kb[i] - ka[i];
    return 0;
  };
  return out.sort(cmp);
}

const pinsPath = join(DATA, 'pins.json');
const pins = readJson(pinsPath);
if (BUMP && CHECK) fail('--bump and --check are exclusive');
// --bump moves every pin to its repository's current main (reviewed through
// the product-data pull request, never deployed unreviewed).
if (BUMP) {
  for (const [name, pin] of Object.entries(pins.sources)) {
    const line = execFileSync('git', ['ls-remote', pin.repo, 'refs/heads/main'], { encoding: 'utf8' });
    const sha = line.split('\t')[0].trim();
    if (!/^[0-9a-f]{40}$/.test(sha)) fail(`${name}: could not resolve main of ${pin.repo}`);
    if (sha !== pin.sha) console.log(`bump ${name}: ${pin.sha.slice(0, 7)} -> ${sha.slice(0, 7)}`);
    pin.sha = sha;
  }
}
function localDirFor(name) {
  const candidates = [
    resolve(ROOT, '../github.com/HorneroOS', name),
    resolve(ROOT, '..', name),
  ];
  return candidates.find((candidate) => existsSync(candidate)) ?? null;
}

const dirs = Object.fromEntries(
  Object.entries(pins.sources).map(([name, pin]) => {
    if (LOCAL) {
      const local = localDirFor(name);
      if (local) return [name, local];
      fail(`--local requested, but no sibling checkout found for ${name}`);
    }
    return [name, checkout(name, pin)];
  }),
);
if (FETCH_ONLY) {
  console.log(`fetched ${Object.keys(dirs).join(', ')} at their pins`);
  process.exit(0);
}

// Release tags and package tags at the pinned SHAs are snapshotted into
// pins.json by a sync, so --check stays deterministic (it never asks the
// network what was tagged since).
if (!CHECK) {
  const lsRemoteTags = (repo) =>
    execFileSync('git', ['ls-remote', '--tags', repo], { encoding: 'utf8' })
      .split('\n')
      .filter(Boolean)
      .map((l) => {
        const [sha = '', ref = ''] = l.split('\t');
        return { sha: sha.trim(), tag: ref.replace('refs/tags/', '') };
      });

  const cmpSemverDesc = (a, b) => {
    const pa = a.split('.').map(Number);
    const pb = b.split('.').map(Number);
    for (let i = 0; i < 3; i += 1) if (pa[i] !== pb[i]) return pb[i] - pa[i];
    return 0;
  };

  const versionForPin = (entries, targetSha, prefixRe, prev) => {
    const deref = new Map();
    for (const { sha, tag } of entries) {
      if (tag.endsWith('^{}')) deref.set(tag.slice(0, -3), sha);
    }
    const clean = entries.filter((e) => e.tag && !e.tag.endsWith('^{}'));
    const exact = clean
      .filter((e) => (deref.get(e.tag) ?? e.sha) === targetSha)
      .map((e) => prefixRe.exec(e.tag)?.[1])
      .filter(Boolean)
      .sort(cmpSemverDesc);
    if (exact[0]) return exact[0];
    if (!BUMP && prev) return prev;
    return clean
      .map((e) => prefixRe.exec(e.tag)?.[1])
      .filter(Boolean)
      .sort(cmpSemverDesc)[0] ?? prev ?? null;
  };

  const horneroEntries = lsRemoteTags(pins.sources.hornero.repo);
  pins.releaseTags = [
    ...new Set(
      horneroEntries
        .filter((e) => !e.tag.endsWith('^{}') && /^v\d/.test(e.tag))
        .map((e) => e.tag),
    ),
  ].sort();

  const prevVer = pins.packageVersions ?? {};
  const shellVer = versionForPin(lsRemoteTags(pins.sources.shell.repo), pins.sources.shell.sha, /^pkg\/hornero-shell-v(\d+\.\d+\.\d+)$/, prevVer.shell);
  const configVer = versionForPin(lsRemoteTags(pins.sources.config.repo), pins.sources.config.sha, /^pkg\/hornero-config-v(\d+\.\d+\.\d+)$/, prevVer.config);
  const horneroctlVer = versionForPin(horneroEntries, pins.sources.hornero.sha, /^horneroctl-v(\d+\.\d+\.\d+)$/, prevVer.horneroctl);
  const greeterVer = versionForPin(lsRemoteTags(pins.sources.greeter.repo), pins.sources.greeter.sha, /^pkg\/hornero-greeter-v(\d+\.\d+\.\d+)$/, prevVer.greeter);

  pins.packageVersions = {
    ...prevVer,
    ...(shellVer ? { shell: shellVer } : {}),
    ...(configVer ? { config: configVer } : {}),
    ...(horneroctlVer ? { horneroctl: horneroctlVer } : {}),
    ...(greeterVer ? { greeter: greeterVer } : {}),
  };

  writeFileSync(pinsPath, `${JSON.stringify(pins, null, 2)}\n`);
}


// Catalog entries stay authoritative for identity and capabilities.
// Manifest v2 surfaces and marketplace compatibility live only in each
// pinned plugin manifest, so project them from the same checkout; the
// site still renders generated data only, never a second database.
function extensions(pluginsDir) {
  const catalog = readJson(join(pluginsDir, 'catalog.json'));
  if (!Array.isArray(catalog.plugins)) fail('plugins catalog.json has no plugins array');
  return {
    // Provenance is the pinned plugins revision these entries were
    // actually read from, not the catalogue's internal stamp (which
    // records the commit that last regenerated it and can predate the
    // entries it lists after squash merges).
    generatedFrom: pins.sources.plugins.sha,
    plugins: catalog.plugins.map((e) => {
      const manifestPath = join(pluginsDir, e.path ?? '', 'manifest.json');
      if (!e.path || !existsSync(manifestPath)) fail(`plugins catalog entry ${e.id} has no manifest at ${e.path}/manifest.json`);
      const manifest = readJson(manifestPath);
      if (manifest.id !== e.id) fail(`plugins catalog entry ${e.id} does not match manifest id ${manifest.id}`);
      const surfaces = manifest.surfaces && typeof manifest.surfaces === 'object' && !Array.isArray(manifest.surfaces)
        ? Object.keys(manifest.surfaces).sort()
        : [];
      return {
        id: e.id,
        name: e.name,
        version: e.version,
        description: e.description,
        author: e.author,
        license: e.license,
        homepage: e.homepage ?? '',
        placement: e.placement ?? 'background',
        surfaces,
        manifestSchema: typeof manifest.schemaVersion === 'number' ? manifest.schemaVersion : null,
        minShellVersion: manifest.marketplace?.compatibility?.minShellVersion ?? null,
        category: e.category ?? 'utilities',
        trust: e.trust ?? 'community',
        path: e.path ?? '',
        sha256: e.sha256 ?? '',
        processCommands: e.capabilities?.processCommands ?? [],
        networkHosts: e.capabilities?.networkHosts ?? [],
        settings: e.capabilities?.settings ?? {},
      };
    }),
  };
}

// Canonical Hornero Apps catalog (HorneroOS/hornero catalog/apps.v1.json).
// Emits a compact, deterministic projection for /apps and /en/apps.
function appsCatalog(horneroDir) {
  const catalog = readJson(join(horneroDir, 'catalog/apps.v1.json'));
  if (catalog.apiVersion !== 'hornero.os/v1' || catalog.kind !== 'ApplicationCatalog') {
    fail('catalog/apps.v1.json has an unsupported apiVersion or kind');
  }
  for (const key of ['categories', 'collections', 'profiles', 'apps']) {
    if (!Array.isArray(catalog[key])) fail(`catalog/apps.v1.json is missing ${key} array`);
  }
  const categories = [...catalog.categories]
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.id.localeCompare(b.id))
    .map(({ id, name, name_es, description, description_es, icon, order }) => ({
      id,
      name,
      name_es,
      description,
      description_es,
      icon,
      order,
    }));
  const collections = catalog.collections.map(({ id, name, name_es, description, description_es, icon, apps }) => ({
    id,
    name,
    name_es,
    description,
    description_es,
    icon,
    apps: [...(apps ?? [])],
  }));
  const profiles = catalog.profiles.map(({ id, name, name_es, description, description_es, apps, proprietaryOptIn }) => ({
    id,
    name,
    name_es,
    description,
    description_es,
    apps: [...(apps ?? [])],
    proprietaryOptIn: [...(proprietaryOptIn ?? [])],
  }));
  const apps = [...catalog.apps]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((app) => ({
      id: app.id,
      name: app.name,
      publisher: app.publisher,
      summary: app.summary,
      summary_es: app.summary_es,
      category: app.category,
      tags: [...(app.tags ?? [])],
      collections: [...(app.collections ?? [])],
      profiles: [...(app.profiles ?? [])],
      featured: app.featured === true,
      license: app.license,
      is_open_source: app.is_open_source === true,
      pricing: app.pricing ?? 'free',
      requires_account: app.requires_account === true,
      wayland_support: app.wayland_support ?? 'unknown',
      maturity: app.stability ?? 'stable',
      status: app.status ?? 'installable_validated',
      recommended_source: app.recommended_source ?? '',
      sources: (app.sources ?? []).map((src) => ({
        backend: src.backend,
        provenance: src.provenance,
        package_id: src.package_id,
        remote: src.remote ?? '',
        verified: src.verified === true,
        sandboxed: src.sandboxed === true,
        recommended_reason: src.recommended_reason ?? '',
        recommended_reason_es: src.recommended_reason_es ?? '',
      })),
      known_limitations: app.known_limitations ?? '',
      homepage: app.homepage ?? '',
      ...(app.launcher_managed === true ? { launcher_managed: true } : {}),
      ...(app.requires_launcher ? { requires_launcher: app.requires_launcher } : {}),
      ...(app.anti_cheat ? { anti_cheat: app.anti_cheat } : {}),
      ...(app.proprietary_consent ? { proprietary_consent: app.proprietary_consent } : {}),
    }));
  return {
    version: catalog.schemaVersion ?? 1,
    verified_at: catalog.verifiedAt ?? '',
    total_apps: apps.length,
    categories,
    collections,
    profiles,
    apps,
  };
}

const generated = {
  'layouts.json': layouts(dirs.shell),
  'themes.json': themes(dirs.config, officialThemes(dirs.hornero)),
  'wallpapers.json': wallpapers(dirs.config),
  'releases.json': releases(dirs.hornero, pins.releaseTags ?? []),
  'editions.json': editionCatalogue(dirs.hornero),
  'greeter.json': greeter(dirs.greeter),
  'terminals.json': terminalIntegrations(dirs.config),
  'palette-applications.json': paletteApplications(dirs.config),
  'extensions.json': extensions(dirs.plugins),
  'apps-catalog.json': appsCatalog(dirs.hornero),
};

let drift = 0;
for (const [file, data] of Object.entries(generated)) {
  const body = `${JSON.stringify(data, null, 2)}\n`;
  const path = join(DATA, file);
  if (CHECK) {
    const current = existsSync(path) ? readFileSync(path, 'utf8') : '';
    if (current !== body) {
      console.error(`DRIFT: src/data/product/${file} does not match its pins (run npm run data:sync)`);
      drift += 1;
    }
  } else {
    writeFileSync(path, body);
    const count = Array.isArray(data) ? `${data.length} entries` : 'catalogue';
    console.log(`wrote src/data/product/${file} (${count})`);
  }
}
if (drift) process.exit(1);
if (CHECK) console.log('product data matches pins');
