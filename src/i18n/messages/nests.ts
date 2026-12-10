// Message catalog for NestsPage.astro.
// Spanish is the source shape; English enforces key parity via Record<Locale, Messages>.
import type { Locale } from '../ui';

const es = {
  pageTitle: 'Hornero Nests | Composiciones de escritorio portables',
  pageDescription:
    'Hornero Nests: composiciones JSON portables y solo-datos (personalidad visual, tema, layout, modo, cara de workspaces y extensiones recomendadas) listas para aplicar con horneroctl.',
  eyebrowKicker: 'Hornero Nests',
  eyebrowSpec: 'schemaVersion: 1 · solo datos',
  eyebrowCount: '6 Nests oficiales',
  heroTitle: 'Hornero Nests: compartí un escritorio completo en un JSON.',
  heroLede:
    'Un Nest reúne personalidad visual, tema, layout, modo de experiencia, cara de workspaces, fondo y extensiones recomendadas en un archivo de solo datos — sin scripts ni código ejecutable. Probá cualquiera en vivo con vista previa y respaldo automático.',
  ctaGallery: 'Explorar los 6 Nests',
  ctaShowroom: 'Ver clips en Showroom',
  ctaContribute: 'Compartir tu Nest',
  galleryTitle: 'Los 6 Nests oficiales iniciales',
  galleryIntro:
    'Cada Nest oficial corresponde a una de las composiciones verificadas en Shell 2.0.0. Copiá el comando para previsualizar (--dry-run) o aplicarlo en tu sesión.',
  copyLabel: 'Copiar',
  copiedLabel: 'Copiado',
  copyAria: (name: string): string => `Copiar comando para ${name}`,
  labels: {
    personality: 'Personalidad',
    theme: 'Tema',
    layout: 'Layout',
    mode: 'Modo',
    face: 'Workspace face',
    extensions: 'Extensiones sugeridas',
  },
  applyCmdLabel: 'Aplicar o previsualizar:',
  safetyTitle: 'Garantía solo-datos: sin ejecución de código',
  safetyIntro:
    'Los Nests validan estrictamente contra nest.schema.json usando listas permitidas en horneroctl. Nunca ejecutan hooks, comandos de shell ni scripts al importarse.',
  safetyPoints: [
    'Solo esquema JSON v1: valida personality, theme, layoutPreset, experienceMode, workspaceFace y chromatic contra los IDs oficiales.',
    'Respaldo automático antes de aplicar: horneroctl nest apply guarda un snapshot previo de tu configuración para volver atrás en un paso.',
    'Vista previa sin cambios: agregá --dry-run para inspeccionar qué valores cambiarían antes de tocar tu usuario.',
  ],
  cliTitle: 'Exportar, inspeccionar e importar',
  cliCommands: [
    {
      label: 'Listar e inspeccionar Nests disponibles',
      cmd: 'horneroctl nest list\nhorneroctl nest show cozy-desktop --json',
    },
    {
      label: 'Exportar tu escritorio actual a un Nest portátil',
      cmd: 'horneroctl nest export ~/mi-nest.json --yes',
    },
    {
      label: 'Previsualizar y aplicar un archivo Nest externo',
      cmd: 'horneroctl nest apply ~/mi-nest.json --dry-run\nhorneroctl nest apply ~/mi-nest.json --yes',
    },
  ],
  contributeTitle: 'Contribuí tu Nest a la comunidad',
  contributeBody:
    '¿Armaste una combinación propia con Shell 2.0.0 y Personalidades Visuales? Exportá tu JSON con horneroctl nest export, verificá que cumpla con nest.schema.json (licencia abierta y sin rutas locales) y abrí un Pull Request en HorneroOS/config.',
  contributeCtaRepo: 'Ver perfiles y esquema en HorneroOS/config',
  contributeCtaPr: 'Guía de contribución',
  nextSteps: [
    {
      href: '/showroom',
      meta: 'Capturas y clips',
      label: 'Ver Nests en el Showroom',
      description: 'Recorré las capturas 1080p y clips reales de movimiento de cada composición.',
    },
    {
      href: '/themes',
      meta: 'Apariencia',
      label: 'Temas y paletas',
      description: 'Explorá los 25 aspectos que podés combinar dentro de tu propio Nest.',
    },
    {
      href: '/layouts',
      meta: 'Topología',
      label: 'Los 13 layouts de barras',
      description: 'Inspeccioná cada preset de barra antes de exportarlo en un Nest.',
    },
  ],
};

export type Messages = typeof es;

const en: Messages = {
  pageTitle: 'Hornero Nests | Portable desktop compositions',
  pageDescription:
    'Hornero Nests: portable, data-only JSON compositions (visual personality, theme, layout, experience mode, workspace face, and recommended extensions) applied via horneroctl.',
  eyebrowKicker: 'Hornero Nests',
  eyebrowSpec: 'schemaVersion: 1 · data-only',
  eyebrowCount: '6 official Nests',
  heroTitle: 'Hornero Nests: share an entire desktop in one JSON file.',
  heroLede:
    'A Nest bundles visual personality, theme, layout, experience mode, workspace face, wallpaper, and recommended extensions into a single data-only file — zero scripts, zero arbitrary code execution. Preview any Nest with automatic config snapshot backup.',
  ctaGallery: 'Browse the 6 Nests',
  ctaShowroom: 'Watch motion clips in Showroom',
  ctaContribute: 'Share your Nest',
  galleryTitle: 'The 6 starter official Nests',
  galleryIntro:
    'Each official Nest matches one of the verified Shell 2.0.0 showcase compositions. Copy the command to preview (--dry-run) or apply it in your session.',
  copyLabel: 'Copy',
  copiedLabel: 'Copied',
  copyAria: (name: string): string => `Copy apply command for ${name}`,
  labels: {
    personality: 'Personality',
    theme: 'Theme',
    layout: 'Layout',
    mode: 'Mode',
    face: 'Workspace face',
    extensions: 'Suggested extensions',
  },
  applyCmdLabel: 'Apply or preview:',
  safetyTitle: 'Data-only safety guarantee: zero code execution',
  safetyIntro:
    'Nests validate strictly against nest.schema.json with allowlisted values in horneroctl. Importing a Nest never runs shell hooks, binaries, or arbitrary scripts.',
  safetyPoints: [
    'Strict schema v1 JSON: validates personality, theme, layoutPreset, experienceMode, workspaceFace, and chromatic against allowlists.',
    'Automatic backup before apply: horneroctl nest apply records a config snapshot first so reverting takes one command.',
    'Dry-run preview: pass --dry-run to inspect every field that will change before touching your user config.',
  ],
  cliTitle: 'Export, inspect, and import',
  cliCommands: [
    {
      label: 'List and inspect available Nests',
      cmd: 'horneroctl nest list\nhorneroctl nest show cozy-desktop --json',
    },
    {
      label: 'Export your current desktop as a portable Nest',
      cmd: 'horneroctl nest export ~/my-nest.json --yes',
    },
    {
      label: 'Preview and apply an external Nest file',
      cmd: 'horneroctl nest apply ~/my-nest.json --dry-run\nhorneroctl nest apply ~/my-nest.json --yes',
    },
  ],
  contributeTitle: 'Contribute your Nest to the community',
  contributeBody:
    'Built a clean composition with Shell 2.0.0 and Visual Personalities? Export your JSON with horneroctl nest export, confirm it validates against nest.schema.json (open license, no personal paths), and open a Pull Request in HorneroOS/config.',
  contributeCtaRepo: 'Inspect Nests & schema in HorneroOS/config',
  contributeCtaPr: 'Contribution guide',
  nextSteps: [
    {
      href: '/showroom',
      meta: 'Stills & clips',
      label: 'See Nests in the Showroom',
      description: 'Browse 1080p captures and live motion clips for every starter composition.',
    },
    {
      href: '/themes',
      meta: 'Appearance',
      label: 'Themes & palettes',
      description: 'Explore all 25 coordinated looks you can bundle inside your own Nest.',
    },
    {
      href: '/layouts',
      meta: 'Topology',
      label: 'All 13 bar layouts',
      description: 'Inspect every bar preset before exporting it into a portable Nest.',
    },
  ],
};

export const messages: Record<Locale, Messages> = { es, en };
