// Typed access to the generated product data. The JSON files are written by
// scripts/sync-product-data.mjs from the pins in pins.json; never edit them
// by hand (CI fails when they drift from their pins).
import layoutsJson from './layouts.json';
import editionsJson from './editions.json';
import pinsJson from './pins.json';
import releasesJson from './releases.json';
import themesJson from './themes.json';
import greeterJson from './greeter.json';
import wallpapersJson from './wallpapers.json';
import terminalsJson from './terminals.json';
import paletteApplicationsJson from './palette-applications.json';
import extensionsJson from './extensions.json';
import appsCatalogJson from './apps-catalog.json';

export interface LayoutBar {
  edge: 'top' | 'bottom' | 'left' | 'right';
  style: 'attached' | 'floating' | 'dock' | 'islands' | 'inset';
  clear: boolean;
  groups: { start: string[]; center: string[]; end: string[] };
}

export interface Layout {
  id: string;
  name: string;
  description: string;
  bars: LayoutBar[];
}

export interface Theme {
  id: string;
  name: string;
  mode: 'dark' | 'light';
  description: string;
  official: boolean;
  collection: string | null;
  collectionOrder: number | null;
  paletteModel: 'semantic' | 'wallpaper';
  gtkTheme: string | null;
  iconTheme: string | null;
  schemeType: string | null;
  palette: Partial<Record<'background' | 'surface' | 'text' | 'primary' | 'secondary' | 'accent', string>>;
}

export interface Pin {
  sha: string;
  subject: string;
}

export interface Release {
  name: string;
  version: string;
  date: string;
  status: 'tagged' | 'published' | 'candidate' | 'untagged';
  summary: string;
  manifest: string;
  shell: Pin | null;
  config: Pin | null;
  installer: string;
  iso: string;
}

export type Maturity = 'planned' | 'experimental' | 'preview' | 'supported';

export interface CompositorChoice {
  default: string;
  supported: string[];
}

export interface Edition {
  id: string;
  title: string;
  maturity: Maturity;
  role: string;
  extends: string | null;
  packageSets: string[];
  compositor: CompositorChoice | null;
  defaultPerformanceProfile?: string;
  recommendedPerformanceProfiles?: string[];
}

export interface KernelProviderLevel {
  level: number;
  title: string;
  description: string;
  allowlistedPackages: string[];
  optInOnly: boolean;
}

export interface KernelProvider {
  id: string;
  title: string;
  repos: string[];
  keyring: string | null;
  sigLevel: string | null;
  trustAnchor: string | null;
  repositoryLevel: number;
  url: string | null;
  default: boolean;
  levels: KernelProviderLevel[];
}

export interface KernelEntry {
  id: string;
  provider: string;
  packages: string[];
  headers: string;
  image: string;
  maturity: Maturity;
  default: boolean;
  repositoryLevel: number;
  nvidiaModule: { open: string | null; dkms: string | null; prebuiltCachyos: string | null } | null;
  eacSigned: boolean;
  schedExt: boolean;
  notes: string | null;
}

export interface PerformanceProfile {
  id: string;
  title: string;
  default: boolean;
  scxScheduler: string | null;
  powerProfile: string;
  systemdSlice: string;
  requiresRebootForEac: boolean;
  fallbackScheduler: string;
}

export interface Compositor {
  id: string;
  maturity: Maturity;
  capabilities: string[];
}

export interface StudioApplication {
  id: string;
  title: string;
  packages: string[];
  experimental: boolean;
  availability: string | null;
  notes: string | null;
  source: string | null;
  licenses: string[];
  licenseClass: string | null;
  optional: boolean | null;
  support: string | null;
}

export interface StudioSpecialization {
  id: string;
  title: string;
  applications: string[];
}

export interface StudioAudioMode {
  id: string;
  title: string;
  isDefault: boolean;
  explicitOptIn: boolean;
}

export interface StudioCatalogue {
  specializations: StudioSpecialization[];
  applications: StudioApplication[];
  audioModes: StudioAudioMode[];
  performanceMode: {
    title: string;
    explicitOptIn: boolean;
    temporary: boolean;
    usesPowerProfilesDaemon: boolean;
  } | null;
}

export interface GamingApplication {
  id: string;
  title: string;
  packages: string[];
  experimental: boolean;
  availability: string | null;
  notes: string | null;
  source: string | null;
  licenses: string[];
  licenseClass: string | null;
  optional: boolean | null;
  support: string | null;
  launcherManaged?: boolean;
  requiresLauncher?: string;
  antiCheat?: string;
  proprietaryConsentRequired?: boolean;
}

export interface GamingSpecialization {
  id: string;
  title: string;
  applications: string[];
  isDefault: boolean;
}

export interface GamingCatalogue {
  specializations: GamingSpecialization[];
  applications: GamingApplication[];
}

export interface EditionCatalogue {
  version: number;
  editions: Edition[];
  compositors: Compositor[];
  kernelProviders?: KernelProvider[];
  kernels?: KernelEntry[];
  performanceProfiles?: PerformanceProfile[];
  studio: StudioCatalogue;
  gaming: GamingCatalogue | null;
}


export interface GreeterPalette {
  id: 'night' | 'day' | 'highContrast';
  name: string;
}

export interface GreeterDefaults {
  colorScheme: 'auto' | 'night' | 'day';
  highContrast: boolean;
  largeText: boolean;
  reducedMotion: boolean;
  language: string;
  voice: 'cozy' | 'plain';
  mascot: boolean;
  background: 'horizon' | 'plain';
  backgroundMotion: boolean;
  backgroundDim: number;
  showUserChannels: boolean;
  allowOtherUser: boolean;
  confirmPower: boolean;
}

export interface GreeterRender {
  file: string;
  width: number;
  height: number;
}

export interface Greeter {
  version: number;
  design: 'signal';
  bundledMedia: boolean;
  components: string[];
  palettes: GreeterPalette[];
  languages: string[];
  defaults: GreeterDefaults;
  renders: GreeterRender[];
}

export interface Wallpaper {
  id: string;
  title: string;
  place: string;
  themeId: string;
  aestheticTags: string[];
  photographer: string;
  sourcePage: string;
  license: string;
  licenseUrl: string;
  attribution: string;
  modification: string;
  preview: string;
  previewSmall: string;
  previewAlt: string;
  previewSha256: string | null;
}

export interface TerminalIntegration {
  id: string;
  name: string;
  role: 'default' | 'optional';
  package: string;
  detail: string;
  configExample: string;
  configPath: string;
  palette: string;
  palettePath: string;
  note: string;
}

export interface TerminalCatalogue {
  default: string;
  integrations: TerminalIntegration[];
}

export interface PaletteApplication {
  id: string;
  name: string;
  package: string;
  category: string;
  theme: string;
  detail: string;
  note: string;
  role: 'optional';
}

export const layouts = layoutsJson as Layout[];
export const themes = themesJson as Theme[];
export const releases = releasesJson as Release[];
export const editionCatalogue = editionsJson as EditionCatalogue;
export const greeter = greeterJson as Greeter;
export const wallpapers = wallpapersJson as Wallpaper[];
export const terminalCatalogue = terminalsJson as TerminalCatalogue;
export const paletteApplications = paletteApplicationsJson as PaletteApplication[];
export const editions = editionCatalogue.editions;
export const kernelProviders = editionCatalogue.kernelProviders ?? [];
export const kernels = editionCatalogue.kernels ?? [];
export const performanceProfiles = editionCatalogue.performanceProfiles ?? [];
export const studioCatalogue = editionCatalogue.studio;
export const gamingCatalogue = editionCatalogue.gaming;
export const pins = pinsJson.sources as Record<'shell' | 'config' | 'hornero' | 'docs' | 'greeter' | 'plugins', { repo: string; sha: string }>;
export const packageVersions = (
  pinsJson as { packageVersions?: { shell: string; config: string; horneroctl: string; greeter: string } }
).packageVersions ?? {
  shell: '2.0.0',
  config: '0.12.0',
  horneroctl: '0.2.10',
  greeter: '1.4.0',
};

export const short = (sha: string) => sha.slice(0, 7);
export const commitUrl = (repo: string, sha: string) => `${repo}/commit/${sha}`;
export const latestTagged = releases.find((r) => r.status === 'tagged');
/** Released means it reached users: git-tagged, or recorded as published (AUR package releases). */
export const isReleased = (r: Release) => r.status === 'tagged' || r.status === 'published';
export const releasedVersions = new Set(releases.filter(isReleased).map((r) => r.version));
export const latestReleased = releases.find(isReleased);
export const candidate = releases.find((r) => r.status === 'candidate');

export interface ExtensionEntry {
  id: string;
  name: string;
  version: string;
  description: string;
  author: string;
  license: string;
  homepage: string;
  placement: string;
  surfaces: string[];
  manifestSchema: number | null;
  minShellVersion: string | null;
  category: string;
  trust: string;
  path: string;
  sha256: string;
  processCommands: string[];
  networkHosts: string[];
  settings: Record<string, { type: string; default: boolean | number | string; description?: string; options?: string[]; minimum?: number; maximum?: number; maxLength?: number }>;
}

// Generated JSON is validated by data:check against the plugins schema;
// its literal type is a union of per-plugin shapes, so assert via unknown.
export const extensionCatalogue = extensionsJson as unknown as {
  generatedFrom: string;
  plugins: ExtensionEntry[];
};

export interface AppCategory {
  id: string;
  name: string;
  name_es: string;
  description: string;
  description_es: string;
  icon: string;
  order: number;
}

export interface AppCollection {
  id: string;
  name: string;
  name_es: string;
  description: string;
  description_es: string;
  icon: string;
  apps: string[];
}

export interface AppProfile {
  id: string;
  name: string;
  name_es: string;
  description: string;
  description_es: string;
  apps: string[];
  proprietaryOptIn: string[];
}

export interface AppSource {
  backend: 'arch_native' | 'flatpak' | 'aur' | 'webapp' | 'vendor_repo' | 'appimage' | 'guided';
  provenance:
    | 'arch_official'
    | 'flathub_verified'
    | 'flathub_community'
    | 'vendor_official'
    | 'hornero_official'
    | 'official_web_app'
    | 'community_package';
  package_id: string;
  remote: string;
  verified: boolean;
  sandboxed: boolean;
  recommended_reason: string;
  recommended_reason_es: string;
}

export interface AppAntiCheat {
  provider: string;
  linux_support: 'native' | 'proton-eac-v2' | 'unsupported' | 'unknown';
  requires_secure_boot?: boolean;
  requires_signed_kernel?: boolean;
  notes: string;
  notes_es?: string;
}

export interface AppProprietaryConsent {
  required: boolean;
  terms_url: string;
  summary: string;
  summary_es: string;
}

export interface AppEntry {
  id: string;
  name: string;
  publisher: string;
  summary: string;
  summary_es: string;
  category: string;
  tags: string[];
  collections: string[];
  profiles: string[];
  featured: boolean;
  license: string;
  is_open_source: boolean;
  pricing: 'free' | 'freemium' | 'paid';
  requires_account: boolean;
  wayland_support: 'native' | 'xwayland' | 'web' | 'cli' | 'unknown';
  maturity: 'stable' | 'beta' | 'alpha' | 'preview' | 'deprecated';
  status:
    | 'installable_validated'
    | 'installable_with_limitations'
    | 'official_web_app'
    | 'community_maintained'
    | 'guided_setup_required'
    | 'deprecated'
    | 'pending_verification'
    | 'unsupported';
  recommended_source: string;
  sources: AppSource[];
  known_limitations: string;
  homepage: string;
  launcher_managed?: boolean;
  requires_launcher?: string;
  anti_cheat?: AppAntiCheat;
  proprietary_consent?: AppProprietaryConsent;
}

export interface AppCatalog {
  version: number;
  verified_at: string;
  total_apps: number;
  categories: AppCategory[];
  collections: AppCollection[];
  profiles: AppProfile[];
  apps: AppEntry[];
}

export const appsCatalog = appsCatalogJson as unknown as AppCatalog;
