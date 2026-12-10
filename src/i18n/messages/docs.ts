// Message catalog for DocsPage.astro.
// Spanish is the source shape; every other locale must satisfy it exactly
// (Record<Locale, Messages>), so adding a locale is a compile-time checklist.
import type { NextStepItem } from '../../components/PageNextSteps.astro';
import type { DocsTierId } from '../../data/docs-nav';
import type { Locale } from '../ui';

export interface QuickPathCard {
  kicker: string;
  title: string;
  description: string;
  href: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}

const es = {
  documentacionDeHorneroOs: (v0: string | number | null | undefined): string =>
    `${v0} — Documentación de Hornero OS`,
  documentacionDeHorneroOs2: (v0: string | number | null | undefined): string =>
    `${v0}, documentación de Hornero OS.`,
  documentacion: 'Documentación',
  resumen: 'Resumen',
  buscarEnElSitio: 'Buscar en el sitio',
  herramientasDestacadasEnEstaPagina: 'Herramientas destacadas en esta página',
  herramientasDestacadas: 'Herramientas destacadas',
  desde: 'Fuente: ',
  enElCommit: ' · commit ',
  sugeriUnCambioEnGithub: 'Sugerí una mejora en GitHub',
  enEstaPagina: 'En esta página',
  untranslatedDescription: (title: string): string =>
    `Documentación de HorneroOS en inglés: ${title}. Traducción al español pendiente.`,
  sidebarNavLabel: 'Navegación de documentación',
  mobileSectionsNavLabel: 'Secciones de documentación (móvil)',
  mobileTocNavLabel: 'Índice de esta página (móvil)',
  breadcrumbsLabel: 'Ruta de navegación',
  paginationNavLabel: 'Navegación entre guías',
  sectionsButton: 'Secciones',
  onThisPageButton: 'En esta página',
  filterDocsLabel: 'Filtrar guías de documentación',
  filterDocsPlaceholder: 'Filtrar docs…',
  filterNoResults: 'Sin coincidencias en la barra lateral.',
  filterResultsCount: (n: number): string =>
    n === 1 ? '1 guía coincide' : `${n} guías coinciden`,
  areaOverviewLabel: 'Resumen del área',
  auditsAndDrafts: 'Auditorías y borradores',
  archiveBadge: 'Archivo',
  fallbackNoticeTitle: 'Guía en inglés (traducción pendiente)',
  fallbackNoticeBody:
    'Esta página proviene de HorneroOS/docs y todavía no tiene traducción al español. La navegación y los controles del sitio ya están en español.',
  copyCode: 'Copiar',
  copiedCode: 'Copiado',
  copyCodeAria: 'Copiar bloque de código',
  prevGuide: 'Anterior',
  nextGuide: 'Siguiente',
  tiers: {
    start: 'Inicio e instalación',
    desktop: 'Escritorio y apps',
    hardware: 'Hardware y recuperación',
    architecture: 'Arquitectura y contribución',
    archive: 'Releases y archivo',
  } as Record<DocsTierId, string>,
  areaLabels: {
    'getting-started': 'Primeros pasos',
    editions: 'Ediciones',
    organizations: 'Organizaciones',
    desktop: 'Escritorio',
    applications: 'Aplicaciones y flujos',
    studio: 'Studio y multimedia',
    hardware: 'Hardware',
    troubleshooting: 'Solución de problemas',
    security: 'Seguridad y privacidad',
    architecture: 'Arquitectura',
    infrastructure: 'Infraestructura',
    contributing: 'Contribuir',
    development: 'Desarrollo',
    releases: 'Versiones',
    outreach: 'Difusión y borradores',
  } as Record<string, string>,
  areaDescriptions: {
    'getting-started': 'Instalación con ISO, pasaje desde otro sistema, AUR y prueba sin instalar.',
    editions: 'Qué ofrece cada edición (Desktop, Studio, Gaming) y qué está verificado hoy.',
    organizations: 'Adopción en equipos, overlays reproducibles, políticas y manifiestos.',
    desktop: 'Apariencia Hornero Signal, layouts, Chromatic, atajos, compositores y horneroctl.',
    applications: 'Catálogo curado, terminal, archivos, audio, juegos y primer inicio.',
    studio: 'Hornero Demo Studio, ruteo PipeWire/OBS, Kdenlive y flujos de producción.',
    hardware: 'Compatibilidad validada, híbridos NVIDIA, audio pro y reportes de equipo.',
    troubleshooting: 'Diagnóstico por síntoma, logs de sesión y recuperación de entorno.',
    security: 'Cifrado, Secure Boot, firewall, firmas GPG y límites de confianza.',
    architecture: 'ADRs, plataforma de rendimiento, modos de experiencia y modelos de amenaza.',
    infrastructure: 'Kit de decisión cloud y despliegue del Playground efímero.',
    contributing: 'Estaciones virtuales QCOW2, perfiles de pantalla y niveles de CI.',
    development: 'RFCs de diseño, extensiones PluginKit 3, testing e ingeniería del proyecto.',
    releases: 'Anuncios publicados, artefactos firmados y notas históricas de versiones.',
    outreach: 'Borradores externos en compuerta de revisión antes de envío.',
  } as Record<string, string>,
  hubEyebrow: 'Manual de HorneroOS',
  hubPinnedAt: (sha: string): string => `Fijado en ${sha}`,
  hubPagesCount: (n: number): string => `${n} guías`,
  hubLede:
    'Guías técnicas y de uso para instalar HorneroOS, dominar Hornero Signal, configurar flujos de Studio o Gaming y operar flotas reproducibles.',
  hubSearchLabel: 'Buscar en la documentación y el sitio',
  hubSearchPlaceholder: 'Buscar guías, horneroctl, Hyprland, Chromatic…',
  hubSearchButton: 'Buscar',
  hubPathsEyebrow: 'Rutas rápidas',
  hubPathsTitle: 'Empezá según lo que necesitás',
  hubQuickPaths: [
    {
      kicker: '01 · Inicio',
      title: 'Primera instalación y prueba',
      description: 'Descargá y verificá la ISO o QCOW2, probá en VM o migrà desde Arch, Linux, macOS o Windows.',
      href: '/docs/getting-started/',
      links: [
        { label: 'Instalar paso a paso', href: '/docs/getting-started/install-step-by-step/' },
        { label: 'Probar sin instalar', href: '/docs/getting-started/try-horneroos/' },
        { label: 'Instalar en Arch', href: '/docs/getting-started/install-on-arch/' },
      ],
    },
    {
      kicker: '02 · Escritorio',
      title: 'Escritorio diario y Hornero Signal',
      description: 'Dominá atajos de Hyprland/Niri, layouts de barra, temas Chromatic y comandos horneroctl.',
      href: '/docs/desktop/',
      links: [
        { label: 'Hornero Signal', href: '/docs/desktop/hornero-signal/' },
        { label: 'Centro de control', href: '/docs/desktop/control-center/' },
        { label: 'Atajos de teclado', href: '/docs/desktop/shortcuts/' },
      ],
    },
    {
      kicker: '03 · Creación y juego',
      title: 'Studio creativo y Gaming',
      description: 'Audio de baja latencia con PipeWire, Proton/Gamescope y perfiles de trabajo sin fricción.',
      href: '/docs/editions/',
      links: [
        { label: 'Ediciones', href: '/docs/editions/' },
        { label: 'Studio: primeros pasos', href: '/docs/applications/studio-getting-started/' },
        { label: 'Gaming y Proton', href: '/docs/applications/gaming-proton-gamemode/' },
      ],
    },
    {
      kicker: '04 · Escala',
      title: 'Organizaciones y arquitectura',
      description: 'Overlays de equipo, plataforma de rendimiento, seguridad y desarrollo de extensiones.',
      href: '/docs/organizations/',
      links: [
        { label: 'Organizaciones', href: '/docs/organizations/' },
        { label: 'Arquitectura', href: '/docs/architecture/' },
        { label: 'Extensiones PluginKit', href: '/docs/development/extensions/' },
      ],
    },
  ] as ReadonlyArray<QuickPathCard>,
  hubDirectoryEyebrow: 'Directorio completo',
  hubDirectoryTitle: 'Todas las áreas del manual',
  hubDirectoryLede:
    'Cada carpeta del repositorio HorneroOS/docs organizada por etapa, con acceso directo a sus guías principales.',
  hubGuidesCount: (n: number): string => (n === 1 ? '1 guía' : `${n} guías`),
  hubExploreAll: 'Ver área',
  hubArchiveHeading: 'Archivo y referencia',
  nextSteps: [
    {
      href: '/install',
      kicker: 'Descarga v0.3.0',
      label: 'Descargar e instalar HorneroOS',
      description: 'ISO instalable, checksums SHA-256, firmas GPG y guía de arranque.',
    },
    {
      href: '/try',
      kicker: 'Sin modificar tu disco',
      label: 'Probar en VM o Live USB',
      description: 'Imagen QCOW2 lista para QEMU/KVM, Quickemu y comparativa de entornos.',
    },
    {
      href: '/search/',
      kicker: 'Índice completo',
      label: 'Buscar en todo el sitio',
      description: 'Buscador local Pagefind sobre todas las guías, apps y extensiones.',
    },
  ] as ReadonlyArray<NextStepItem>,
};

export type Messages = typeof es;

const en: Messages = {
  documentacionDeHorneroOs: (v0: string | number | null | undefined): string =>
    `${v0} — Hornero OS docs`,
  documentacionDeHorneroOs2: (v0: string | number | null | undefined): string =>
    `${v0}, Hornero OS documentation.`,
  documentacion: 'Documentation',
  resumen: 'Overview',
  buscarEnElSitio: 'Search the site',
  herramientasDestacadasEnEstaPagina: 'Featured tools on this page',
  herramientasDestacadas: 'Featured tools',
  desde: 'Source: ',
  enElCommit: ' · commit ',
  sugeriUnCambioEnGithub: 'Suggest a change on GitHub',
  enEstaPagina: 'On this page',
  untranslatedDescription: (title: string): string =>
    `HorneroOS documentation in English: ${title}.`,
  sidebarNavLabel: 'Documentation sections',
  mobileSectionsNavLabel: 'Documentation sections (mobile)',
  mobileTocNavLabel: 'On this page (mobile)',
  breadcrumbsLabel: 'Breadcrumb',
  paginationNavLabel: 'Guide pagination',
  sectionsButton: 'Sections',
  onThisPageButton: 'On this page',
  filterDocsLabel: 'Filter documentation guides',
  filterDocsPlaceholder: 'Filter docs…',
  filterNoResults: 'No matching guides in sidebar.',
  filterResultsCount: (n: number): string =>
    n === 1 ? '1 matching guide' : `${n} matching guides`,
  areaOverviewLabel: 'Area overview',
  auditsAndDrafts: 'Audits & drafts',
  archiveBadge: 'Archive',
  fallbackNoticeTitle: 'English source',
  fallbackNoticeBody: 'This guide is sourced from HorneroOS/docs.',
  copyCode: 'Copy',
  copiedCode: 'Copied',
  copyCodeAria: 'Copy code block',
  prevGuide: 'Previous',
  nextGuide: 'Next',
  tiers: {
    start: 'Start & Install',
    desktop: 'Desktop & Apps',
    hardware: 'Hardware & Recovery',
    architecture: 'Architecture & Contributing',
    archive: 'Releases & Outreach',
  } as Record<DocsTierId, string>,
  areaLabels: {
    'getting-started': 'Getting started',
    editions: 'Editions',
    organizations: 'Organizations',
    desktop: 'Desktop',
    applications: 'Apps & workflows',
    studio: 'Studio & media',
    hardware: 'Hardware',
    troubleshooting: 'Troubleshooting',
    security: 'Security & privacy',
    architecture: 'Architecture',
    infrastructure: 'Infrastructure',
    contributing: 'Contributing',
    development: 'Development',
    releases: 'Releases',
    outreach: 'Outreach',
  } as Record<string, string>,
  areaDescriptions: {
    'getting-started': 'ISO installation, migrating from other OSes, AUR setup, and live tries.',
    editions: 'What Desktop, Studio, and Gaming deliver and what has been verified.',
    organizations: 'Team rollouts, reproducible overlays, policies, and fleet manifests.',
    desktop: 'Hornero Signal appearance, bar layouts, Chromatic, shortcuts, and horneroctl.',
    applications: 'Curated app catalog, terminals, files, audio, gaming, and first steps.',
    studio: 'Hornero Demo Studio, PipeWire/OBS routing, Kdenlive, and media production.',
    hardware: 'Validated compatibility matrix, NVIDIA hybrid graphics, and hardware reports.',
    troubleshooting: 'Symptom-based diagnostics, session logs, and environment recovery.',
    security: 'Disk encryption, Secure Boot, firewall, release signing, and trust boundaries.',
    architecture: 'ADRs, performance platform, experience modes, and threat models.',
    infrastructure: 'Playground cloud decision kit and ephemeral deployment runbook.',
    contributing: 'QCOW2 virtual workstations, display profiles, and release CI tiers.',
    development: 'Design RFCs, PluginKit 3 extensions authoring, testing, and engineering.',
    releases: 'Published release announcements, signed artifacts, and release notes.',
    outreach: 'External integration drafts gated behind hardware validation.',
  } as Record<string, string>,
  hubEyebrow: 'HorneroOS Handbook',
  hubPinnedAt: (sha: string): string => `Pinned at ${sha}`,
  hubPagesCount: (n: number): string => `${n} guides`,
  hubLede:
    'Practical guides for installing HorneroOS, mastering the Hornero Signal desktop, configuring Studio or Gaming workflows, and rolling out reproducible fleets.',
  hubSearchLabel: 'Search documentation and site',
  hubSearchPlaceholder: 'Search guides, horneroctl, Hyprland, Chromatic…',
  hubSearchButton: 'Search',
  hubPathsEyebrow: 'Quick-start paths',
  hubPathsTitle: 'Choose your starting path',
  hubQuickPaths: [
    {
      kicker: '01 · Start',
      title: 'First Install & Try',
      description: 'Verify the ISO or QCOW2, test safely in a VM, or migrate from Arch, Linux, macOS, or Windows.',
      href: '/docs/getting-started/',
      links: [
        { label: 'Install step by step', href: '/docs/getting-started/install-step-by-step/' },
        { label: 'Try without installing', href: '/docs/getting-started/try-horneroos/' },
        { label: 'Install on Arch', href: '/docs/getting-started/install-on-arch/' },
      ],
    },
    {
      kicker: '02 · Desktop',
      title: 'Daily Desktop & Signal',
      description: 'Learn Hyprland/Niri keybinds, bar layouts, Chromatic palettes, and horneroctl.',
      href: '/docs/desktop/',
      links: [
        { label: 'Hornero Signal', href: '/docs/desktop/hornero-signal/' },
        { label: 'Control Center map', href: '/docs/desktop/control-center/' },
        { label: 'Keyboard shortcuts', href: '/docs/desktop/shortcuts/' },
      ],
    },
    {
      kicker: '03 · Create & Play',
      title: 'Creative Studio & Gaming',
      description: 'Low-latency PipeWire audio, Proton/Gamescope gaming, and composable profiles.',
      href: '/docs/editions/',
      links: [
        { label: 'Editions overview', href: '/docs/editions/' },
        { label: 'Studio getting started', href: '/docs/applications/studio-getting-started/' },
        { label: 'Gaming & Proton', href: '/docs/applications/gaming-proton-gamemode/' },
      ],
    },
    {
      kicker: '04 · Fleet & Core',
      title: 'Organizations & Architecture',
      description: 'Organization overlays, performance platform, security boundaries, and extensions.',
      href: '/docs/organizations/',
      links: [
        { label: 'Organizations', href: '/docs/organizations/' },
        { label: 'Architecture', href: '/docs/architecture/' },
        { label: 'Extensions authoring', href: '/docs/development/extensions/' },
      ],
    },
  ] as ReadonlyArray<QuickPathCard>,
  hubDirectoryEyebrow: 'Area directory',
  hubDirectoryTitle: 'All handbook areas',
  hubDirectoryLede:
    'Every folder in HorneroOS/docs organized by stage, with direct links to its essential guides.',
  hubGuidesCount: (n: number): string => (n === 1 ? '1 guide' : `${n} guides`),
  hubExploreAll: 'Open area',
  hubArchiveHeading: 'Reference & archive',
  nextSteps: [
    {
      href: '/install',
      kicker: 'Download v0.3.0',
      label: 'Download & install HorneroOS',
      description: 'Installable ISO, SHA-256 checksums, GPG signatures, and boot guide.',
    },
    {
      href: '/try',
      kicker: 'Zero disk changes',
      label: 'Try in a VM or Live USB',
      description: 'Preinstalled QCOW2 image for QEMU/KVM, Quickemu, and hypervisor guide.',
    },
    {
      href: '/search/',
      kicker: 'Full index',
      label: 'Search the entire site',
      description: 'Client-side Pagefind search across docs, apps, and extensions.',
    },
  ] as ReadonlyArray<NextStepItem>,
};

export const messages: Record<Locale, Messages> = { es, en };
