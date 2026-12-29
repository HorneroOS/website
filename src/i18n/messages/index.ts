// Message catalog for IndexPage.astro, extracted by scripts/i18n-codemod.mjs.
// Spanish is the source shape; every other locale must satisfy it exactly
// (Record<Locale, Messages>), so adding a locale is a compile-time checklist.
import type { Locale } from '../ui';
import { extensionCatalogue, packageVersions } from '../../data/product';

const officialPluginsCount = extensionCatalogue.plugins.filter((p) => p.trust === 'official').length;
const shellVersion = packageVersions.shell;
const horneroctlVersion = packageVersions.horneroctl;

const es = {
  maturityLabels: {
    planned: 'Planificado',
    experimental: 'Experimental',
    preview: 'Preview',
    supported: 'Soportado',
  },
  usoDiario: `Uso diario · Shell ${shellVersion}`,
  construiTuMundo: 'Construí tu mundo',
  desktopVisualNightLabel: 'Signal Night',
  desktopVisualDayLabel: 'Signal Day',
  desktopVisualNightAlt:
    'Captura real en vivo 1920x1080 UEFI KVM Wayland del escritorio HorneroOS v0.2.0 en Signal Night',
  desktopVisualDayAlt:
    'Captura real en vivo 1920x1080 UEFI KVM Wayland del escritorio HorneroOS v0.2.0 en Signal Day',
  desktopVisualCaption:
    'Captura real en VM · sigue el tema activo del sitio (Signal Night / Signal Day)',
  laBaseDeTodasLas: (
    v0: string | number | null | undefined,
    _v1: string | number | null | undefined,
    _v2: string | number | null | undefined,
  ): string =>
    `La base diaria sobre Hyprland por defecto (Niri ${v0}): Hornero Shell ${shellVersion} con Personalidades Visuales, Centro de control y horneroctl.`,
  workflows: (_layoutsCount: number, _pluginsCount: number) => [
    { lead: 'Programá', text: 'en Witty, yazi y btop, con workspaces por proyecto' },
    { lead: 'Elegí atmósfera', text: 'entre 6 Personalidades Visuales y layouts con vista previa' },
    { lead: 'Compartí un Nest', text: 'como JSON solo-datos con horneroctl nest apply, sin scripts' },
  ],
  haceAlgoReal: 'Hacé algo real',
  jugaATuManera: 'Jugá a tu manera',
  desktopMasUnaCapaDe:
    'Edición insignia de juego sobre Desktop: kernels multi-proveedor (Arch oficial + CachyOS opt-in), perfiles sched-ext/SCX, app-games.slice, diagnóstico EAC Linux v2 y lanzadores a elección (Steam, Lutris, Heroic, Epic Games Launcher con consentimiento explícito).',
  seleccionPorDefecto: ' · selección por defecto',
  version: 'Versión',
  ediciones: 'Ediciones',
  paraUsoDiarioPlanificadas: (v0: string | number | null | undefined, v1: string | number | null | undefined): string => {
    const plannedCount = Number(v1);
    const plannedWord = plannedCount === 1 ? 'planificada' : 'planificadas';
    return `${v0} para uso diario · ${v1} ${plannedWord}`;
  },
  compositor: 'Compositor',
  unaHerramientaDeSistemaPara:
    'CLI nativa escrita en V 0.5.2: diagnóstico seguro para la privacidad con horneroctl hardware rollcall en menos de 5 ms, gestor horneroctl apps webapp / tui, verificación criptográfica Ed25519/SHA256 con vlib, salida --json y vista previa --dry-run.',
  instaladorYRollback: 'Instalador Calamares y recuperación',
  instaladorYRollbackDesc:
    'Calamares 3.4.3 validado en UEFI sin cifrado (selector de edición, kernels multi-proveedor, perfiles SCX, Personalidad Visual, Btrfs /@snapshots y guía EAC opt-in), snapshots de configuración y Chromatic, más horneroctl recovery doctor; el rollback atómico de SO sigue planificado.',
  iaLocalYSeguridad: 'Slices de estación, sandbox y EAC Linux v2',
  iaLocalYSeguridadDesc:
    'Sandbox horneroctl agent run --sandbox (bubblewrap + política ABAC), aislamiento systemd (app-models.slice, app-agents.slice, app-studio.slice, app-games.slice), kernels Arch/CachyOS opt-in con 7 perfiles sched-ext/SCX, diagnóstico Secure Boot / TPM / EAC Linux v2 y atribución AI AGENT en Polkit.',
  ecosistemaYChromatic: `${officialPluginsCount} plugins firmados y Hornero Chromatic`,
  ecosistemaYChromaticDesc:
    `${officialPluginsCount} plugins PluginKit firmados (hornero-tailscale, hornero-elsewhen, hornero-containers, hornero-ai-usage, hornero-github-stats) y temas unificados Hornero Chromatic (OKLab) en Witty, Kitty, Alacritty, Ghostty, WezTerm, tmux, Zellij, VS Code, Firefox, btop, Starship, Rofi y GTK/Qt.`,
  verMatrizComparativa: 'Comparar contra Omarchy, CachyOS, Ryoku, Bazzite y Pop!_OS',
  actualizaciones: 'Actualizaciones',
  lasConsultasDeActualizacionSolo:
    'Las consultas de actualización solo miran: listan repositorios y AUR por separado y no instalan nada. Actualizar el sistema es un paso explícito.',
  configuracion: 'Configuración',
  elCentroDeControlY:
    'El Centro de control y la CLI cambian la misma configuración. Lo que instala un paquete es de solo lectura; tus cambios viven en tu usuario y las actualizaciones no los pisan.',
  confiabilidad: 'Confiabilidad',
  cadaVersionFijaLosCommits:
    'Cada versión fija los commits exactos de la shell y la configuración, la ISO llega firmada con su checksum, y un laboratorio de QA instala en máquinas virtuales desechables antes de publicar.',
  journey: (isoVersion: string) => [
    { title: 'Descargá', text: `La ISO ${isoVersion} para x86_64 trae Desktop, Studio y Gaming en una sola imagen.` },
    {
      title: 'Verificá',
      text: 'Compará el checksum SHA-256 y la firma GPG publicados en la release antes de grabarla.',
    },
    { title: 'Instalá', text: 'Elegí la edición, las especializaciones y el compositor durante la instalación.' },
  ],
  horneroosUnaEstacionDeTrabajo: 'HorneroOS | Hacé de Linux tu lugar',
  horneroosEsUnaEstacionDe: (v0: string | number | null | undefined): string =>
    `HorneroOS es una estación de trabajo basada en Arch para construir, crear y jugar: ediciones Desktop, Studio y Gaming, Hornero Shell ${shellVersion} y horneroctl, en una ISO firmada (${v0}).`,
  unaEstacionDeTrabajoPara: 'Hacé de Linux tu lugar',
  horneroosEsUnSistemaOperativo:
    'Estación de trabajo basada en Arch con ediciones Desktop, Studio y Gaming, Hornero Signal, agentes aislados con bubblewrap y horneroctl nativo en V',
  descargaLaIsoActual: 'Descargar ISO',
  descargaLaIsoVersion: (v0: string): string => `Descargar ISO v${v0}`,
  probarHorneroOS: 'Probar en vivo',
  explorarDesktop: 'Explorar Desktop',
  elegiTuEdicion: 'Ediciones',
  yaUsasArchInstalaViaAur: '¿Ya usás Arch? AUR',
  horneroAppsTitle: 'Hornero Apps',
  horneroAppsSummary: (totalApps: number): string =>
    `${totalApps} aplicaciones verificadas en 12 categorías, 10 colecciones, 9 perfiles y 6 backends con procedencia explícita.`,
  horneroAppsAlt: 'Captura real en vivo 1920×1080 UEFI KVM Wayland de HorneroOS v0.2.0 mostrando Hornero Apps Discover.',
  explorarHorneroApps: 'Explorar Hornero Apps',
  horneroWelcomeTitle: 'Hornero Welcome · Signal Flight',
  horneroWelcomeSummary:
    'Recorrido guiado First Flight en 9 escenas, guía permanente Explore Hornero y novedades por versión con previews reversibles.',
  horneroWelcomeAlt: 'Captura real en vivo 1920×1080 UEFI KVM Wayland de HorneroOS v0.2.0 mostrando Hornero Welcome Arrival.',
  conocerHorneroWelcome: 'Conocer Hornero Welcome',
  probarEnBrowserVmOLiveUsb: 'Probar en browser, VM o Live USB',
  estadoActualDesdeLosDatos: 'Estado actual, desde los datos de producto fijados',
  elEscritorioTrabajando: 'El escritorio trabajando',
  todasLasCapturasSeleccionadas: 'Showroom',
  unaBaseTresOficios: 'Una base, tres oficios',
  elegiParaQueEsTu: 'Elegí para qué es tu computadora',
  lasTresEdicionesCompartenBase:
    'Las tres ediciones comparten base, shell y herramientas, y se arman al instalar desde la misma ISO. La madurez sale del catálogo de ediciones fijado, no de este texto.',
  flujosDeTrabajo: 'Flujos de trabajo',
  conoce: (v0: string | number | null | undefined): string => `Conocé ${v0}`,
  comparaTodasLasEdiciones: 'Compará todas las ediciones',
  sistema: 'Sistema',
  debajoDelEscritorio: 'Debajo del escritorio',
  elSistemaOperativo: 'El sistema operativo',
  loQueHaceConfiableA:
    'Lo que hace confiable a una estación de trabajo pasa lejos de los colores: cómo se configura, cómo se actualiza y qué se verifica antes de publicar.',
  leeLaGuiaDeHorneroctl: 'Leé la guía de horneroctl',
  comoSeEntreganLosPaquetes: 'Cómo se entregan los paquetes',
  experiencia: 'Experiencia',
  unEscritorioPropioQueSe: 'Un escritorio propio que se adapta a vos',
  horneroShellEsLaCapa: (
    _v0: string | number | null | undefined,
    _v1: string | number | null | undefined,
    _v2: string | number | null | undefined,
  ): string =>
    `Hornero Shell ${shellVersion} suma seis Personalidades Visuales (Cozy, Signal, Kawaii, Quiet, Neo y Arcade) sobre cualquier tema, layout y modo, junto a Javi, Capi y Bitín. Adaptada de Caelestia Shell (GPL-3.0) con crédito y licencia en el repositorio.`,
  laDireccionSignalBezelTal: `Seis composiciones reales de Shell ${shellVersion} listas para aplicar como Hornero Nest. `,
  leeElLenguajeVisualSignal: 'Explorá los 6 Hornero Nests',
  nestsLinkLabel: 'Nests oficiales',
  layouts: 'Layouts',
  temas: 'Temas',
  extensionesOficiales: 'Extensiones oficiales',
  atmosferasModosDeExperiencia: 'Atmósferas: modos de experiencia',
  cincoModosQueCambianComo:
    'Cinco modos que cambian cómo se comporta el escritorio ahora mismo, sin tocar tu layout ni tu tema. Los activás vos; nada cambia solo.',
  conoceLasCincoAtmosferas: 'Conocé las cinco atmósferas',
  perfilesYSnapshotsReversibles: 'Perfiles y snapshots de trabajo reversibles',
  conocePerfilesYSnapshots: 'Leé la guía de perfiles y snapshots',
  verPerfilesEnStudio: 'Mirá perfiles y ruteo en Studio',
  profileDomains: [
    { name: 'Experiencia', detail: 'Modo visual, variantes Signal y layouts' },
    { name: 'Audio y PipeWire', detail: 'Modo de Studio, quantum, sinks y ruteo por app' },
    { name: 'Energía', detail: 'Perfil de energía y reglas de inhibición' },
    { name: 'Extensiones', detail: 'Plugins de Hornero y Hyprland habilitados' },
    { name: 'Companion Apps', detail: 'Apps activas con lanzamiento opt-in en 1 clic' },
  ],
  javiElHorneroDelEscritorio: 'Javi, el hornero del escritorio, saludando',
  javiElHorneroDelEscritorio2: 'Javi, el hornero del escritorio',
  extensionesYPluginkit: 'PluginKit 3 y extensiones',
  pluginKitSummary: (count: number): string =>
    `${count} plugins oficiales con verificación Ed25519/SHA256 y permisos explícitos`,
  ecosistemaEyebrow: 'Ecosistema',
  ecosistemaSub: 'Apps, bienvenida y sistema visual',
  ecosistemaTitle: 'Todo lo que rodea al escritorio',
  ecosistemaLede:
    'Catálogo curado de aplicaciones, onboarding Signal Flight, colorimetría adaptativa, compañero de escritorio y extensiones firmadas sobre la misma base.',
  featuredProjects: {
    eyebrow: 'Proyectos destacados',
    eyebrowSub: 'Nativos en V · MIT · AUR',
    title: 'Veasel y Witty Terminal',
    lede: 'Herramientas nativas en V desarrolladas junto a HorneroOS: programación asistida local-first con cero telemetría y la terminal predeterminada del sistema',
    ctaCatalog: 'Explorar proyectos destacados en Hornero Apps',
    ctaTerminals: 'Ver Witty en Terminales',
    items: [
      {
        id: 'veasel',
        logoId: 'veasel',
        name: 'Veasel',
        channel: 'PROYECTO 01',
        meta: 'V-native · MIT · Local-first',
        title: 'Veasel',
        summary:
          'Espacio de trabajo (Veasel Desktop) y agente CLI/TUI (Veasel Code) escritos en V con cero telemetría. Se vincula por 127.0.0.1:4097 con Hornero Companion (Javi) y Agent Deck (hornero-ai-usage).',
        installCmd: 'yay -S veasel-desktop-bin veasel-code-bin',
        copyAria: 'Copiar comando AUR de Veasel',
        siteUrl: 'https://veasel.dev',
        ctaSite: 'Visitar veasel.dev',
        repoUrl: 'https://github.com/veasel-labs/veasel',
        ctaRepo: 'GitHub',
        detailHref: '/apps#featured-veasel',
        detailLabel: 'Ficha en Hornero Apps',
      },
      {
        id: 'witty',
        logoId: 'witty',
        name: 'Witty',
        channel: 'PROYECTO 02',
        meta: 'Terminal por defecto · V-native · MIT',
        title: 'Witty Terminal',
        summary:
          'Emulador de terminal predeterminado de HorneroOS acelerado por GPU en V, con parser VT SIMD y protocolo gráfico de Kitty. Aplica paletas Hornero Dynamic en vivo por SIGUSR2.',
        installCmd: 'yay -S witty-bin',
        copyAria: 'Copiar comando AUR de Witty',
        siteUrl: 'https://witty-terminal.github.io',
        ctaSite: 'Visitar witty-terminal.github.io',
        repoUrl: 'https://github.com/witty-terminal/witty',
        ctaRepo: 'GitHub',
        detailHref: '/apps#featured-witty',
        detailLabel: 'Ficha en Hornero Apps',
      },
    ],
  },
  capturesEyebrow: 'Capturas reales',
  capturesTitle: 'Así se ve Hornero Shell en vivo',
  instalacion: 'Instalación',
  deLaDescargaAlPrimer: 'De la descarga al primer arranque',
  leeLaGuiaDeInicio: 'Leé la guía de inicio',
  codigoAbierto: 'Código abierto',
  evidenciaEHistoria: 'Evidencia e historia',
  deDotfilesAHorneroosEn: 'De dotfiles a HorneroOS, en público',
  horneroEmpezoEn2018Como:
    'Hornero empezó en 2018 como el escritorio diario de una persona, se publicó como dotfiles en 2019 y hoy son proyectos separados con su propio instalador, QA y documentación. Cada paso después del primero enlaza al commit o tag que lo fecha.',
  lineaDeTiempoDeHorneroos: 'Línea de tiempo de HorneroOS, 2018 a 2026',
  evidencia: 'Evidencia',
  elSitioMuestraUnaSeleccion: (v0: string | number | null | undefined): string =>
    `El sitio muestra ${v0} capturas curadas: renders de Hornero Shell verificados con hornero-qa junto a capturas reales de host y KVM, cada una con su fuente. El `,
  showroom: 'showroom',
  muestraLaSeleccionCompleta: ' muestra la selección completa',
  losDatosDeProductoSalen: '. Los datos de producto salen de shell ',
  yConfig: ' y config ',
  usoDiario2: 'Uso diario',
  dailyUseAccount:
    'HorneroOS es el sistema operativo diario de su maintainer en una ASUS ROG Strix G16, una Lenovo Legion con Studio y un desktop AMD Ryzen 9 con RTX 3060.',
  personas: 'Personas',
  mantieneElProyecto: ' mantiene el proyecto; ',
  mantenedorDe: ', mantenedor de ',
  desarrollaElInstaladorLaShell: ', desarrolla el instalador. La shell se adaptó de ',
  su: '; su ',
  creditoYLicencia: 'crédito y licencia',
  quedanEnElRepositorio: ' quedan en el repositorio.',
  leeLaHistoriaCompleta: 'Leé la historia completa',
  exploraElCodigoFuente: 'Explorá el código fuente',
  contribui: 'Contribuí',
  preguntasFrecuentes: 'Preguntas frecuentes',
  todasLasPreguntasLaComparacion: 'Todas las preguntas, la comparación y los límites están en Por qué HorneroOS',
  studioSummary: (count: number, audioDefault: string, audioOptIn: string[]): string =>
    `Desktop más ${count} especializaciones creativas que elegís al instalar. Audio en modo ${audioDefault} por defecto; ${audioOptIn.join(' y ')} solo si los activás.`,
  plannedNote: (names: string[]): string =>
    `${names.join(' y ')} están planificadas: todavía no tienen imagen instalable.`,
  limitsNote: (candidateVersion: string | null | undefined): string =>
    `Es un sistema para uso diario, probado en al menos 3 equipos físicos y en KVM: la instalación UEFI sin cifrado y los menús de arranque UEFI/BIOS están validados; BIOS heredado automático y LUKS siguen como caminos avanzados sin validación y el rollback atómico de SO sigue planificado${candidateVersion ? `; ${candidateVersion} se está preparando` : ''}. Si ya usás Arch, el escritorio también se instala como paquetes.`,
  orgsEyebrow: 'Organizaciones',
  orgsSub: 'Upstream compartido · sin fork privado',
  orgsTitle: 'HorneroOS para organizaciones y equipos',
  orgsLede:
    'Estandarizá estaciones de trabajo para ingeniería, IA, diseño, audiovisual, audio, ciencia de datos o trabajo general usando el HorneroOS upstream y un repositorio liviano de organización (manifiestos, políticas de origen y perfiles portables), sin obligar a todo el equipo a usar el mismo layout, tema o compositor.',
  orgsBullets: [
    'Aprovisionamiento reproducible con horneroctl store manifest apply, store policy set y seed-user.sh',
    'Perfiles portables de 5 dominios y Web Apps aisladas sin perder libertad personal en $HOME',
    'Colaboración directa con quienes mantienen el sistema operativo vía GitHub Sponsors (siempre voluntario)',
  ],
  orgsCtaPrimary: 'Explorar HorneroOS para organizaciones',
  orgsCtaSponsor: 'Patrocinar en GitHub',
  orgsCtaTemplate: 'Ver org-template',
  terminalDeck: {
    heading: 'Consola interactiva horneroctl',
    tablistLabel: 'Comandos de horneroctl',
    copyLabel: 'Copiar',
    copiedLabel: 'Copiado',
    copyAria: 'Copiar comando actual al portapapeles',
    runtimeBadge: `v${horneroctlVersion} · V 0.5.2`,
    tabs: [
      {
        id: 'hardware',
        label: 'hardware rollcall',
        command: 'horneroctl hardware rollcall',
        summary: 'Diagnóstico instantáneo y privado en V nativo (<5 ms), listo para pegar en reportes sin filtrar datos sensibles.',
        lines: [
          { tone: 'cue', text: 'HORNEROCTL // HARDWARE ROLLCALL  [3.8 ms · privacy-safe]' },
          { tone: 'phosphor', text: '  [OK] CPU       AMD Ryzen 9 7950X · microcode loaded' },
          { tone: 'phosphor', text: '  [OK] GPU       NVIDIA RTX 3060 · Vulkan 1.4 / Wayland DRM' },
          { tone: 'phosphor', text: '  [OK] SESSION   Hyprland + Quickshell (Signal Night · 144 Hz)' },
          { tone: 'signal', text: '  [OK] STORAGE   Btrfs + Zram 16G · UEFI' },
          { tone: 'muted', text: '  host-id & serials redacted · --json ready' },
        ],
      },
      {
        id: 'webapp',
        label: 'apps webapp',
        command: 'horneroctl apps webapp --list',
        summary: 'Convertí sitios y herramientas TUI en aplicaciones nativas integradas al lanzador y a los espacios de trabajo.',
        lines: [
          { tone: 'cue', text: 'HORNEROCTL // MANAGED WEBAPPS & TUIS' },
          { tone: 'phosphor', text: '  ● linear       webapp   isolated profile   [ACTIVE]' },
          { tone: 'phosphor', text: '  ● excalidraw   webapp   chromeless window  [ACTIVE]' },
          { tone: 'phosphor', text: '  ● lazygit      tui      witty --class tui  [READY]' },
          { tone: 'signal', text: '  ● btop         tui      app-monitor.slice  [READY]' },
          { tone: 'muted', text: '  4 entries · horneroctl apps webapp add <url> --name <id>' },
        ],
      },
      {
        id: 'plugins',
        label: 'plugins',
        command: 'horneroctl plugins list --verified',
        summary: 'Extensiones PluginKit con firmas Ed25519 verificadas por vlib y permisos declarados de forma explícita.',
        lines: [
          { tone: 'cue', text: 'HORNEROCTL // PLUGINKIT CATALOG  [Ed25519 + SHA256]' },
          { tone: 'phosphor', text: '  ✓ hornero-tailscale      bar-right   net.status      SIGNED' },
          { tone: 'phosphor', text: '  ✓ hornero-elsewhen       bar-center  clock.tz        SIGNED' },
          { tone: 'phosphor', text: '  ✓ hornero-containers     drawer      podman.read     SIGNED' },
          { tone: 'phosphor', text: '  ✓ hornero-ai-usage       bar-right   slice.metrics   SIGNED' },
          { tone: 'signal', text: '  ✓ hornero-github-stats   widget      gh.readonly     SIGNED' },
          { tone: 'muted', text: `  ${officialPluginsCount} official plugins verified · zero silent permissions` },
        ],
      },
      {
        id: 'recovery',
        label: 'recovery',
        command: 'horneroctl recovery doctor',
        summary: 'Diagnóstico de recuperación de solo lectura + snapshots locales de configuración y Chromatic (el rollback atómico de SO sigue planificado).',
        lines: [
          { tone: 'cue', text: 'HORNEROCTL // RECOVERY DOCTOR  [read-only]' },
          { tone: 'signal', text: '  [INFO] snapshot-backend  none (OS rollback planned)' },
          { tone: 'phosphor', text: '  [OK]   root-filesystem   btrfs (/@snapshots layout)' },
          { tone: 'phosphor', text: '  [OK]   config-snapshots  horneroctl config snapshot ready' },
          { tone: 'cue', text: '  [OK]   chromatic-undo    horneroctl appearance chromatic rollback' },
          { tone: 'muted', text: '  run `horneroctl config snapshot create --yes` before upgrading' },
        ],
      },
    ],
  },
};

export type Messages = typeof es;

const en: Messages = {
  maturityLabels: {
    planned: 'Planned',
    experimental: 'Experimental',
    preview: 'Preview',
    supported: 'Supported',
  },
  usoDiario: `Everyday use · Shell ${shellVersion}`,
  construiTuMundo: 'Build your world',
  desktopVisualNightLabel: 'Signal Night',
  desktopVisualDayLabel: 'Signal Day',
  desktopVisualNightAlt:
    'Real live 1920x1080 UEFI KVM Wayland capture of the HorneroOS v0.2.0 desktop in Signal Night',
  desktopVisualDayAlt:
    'Real live 1920x1080 UEFI KVM Wayland capture of the HorneroOS v0.2.0 desktop in Signal Day',
  desktopVisualCaption:
    'Real VM capture · follows the active site theme (Signal Night / Signal Day)',
  laBaseDeTodasLas: (
    v0: string | number | null | undefined,
    _v1: string | number | null | undefined,
    _v2: string | number | null | undefined,
  ): string =>
    `The daily base on Hyprland by default (Niri ${v0}): Hornero Shell ${shellVersion} with Visual Personalities, Control Center, and horneroctl.`,
  workflows: (_layoutsCount: number, _pluginsCount: number) => [
    { lead: 'Code', text: 'in Witty, with yazi and btop, in a workspace per project.' },
    { lead: 'Pick your mood', text: 'from 6 Visual Personalities and swappable layouts with live preview.' },
    { lead: 'Share a Nest', text: 'as data-only JSON with horneroctl nest apply, with zero hidden scripts.' },
  ],
  haceAlgoReal: 'Make something real',
  jugaATuManera: 'Play on your terms',
  desktopMasUnaCapaDe:
    'Flagship gaming experience on Desktop: multi-provider kernels (first-class Arch + opt-in CachyOS), sched-ext/SCX profiles, app-games.slice, EAC Linux v2 diagnostics, and opt-in launchers (Steam, Lutris, Heroic, Epic Games Launcher with explicit consent).',
  seleccionPorDefecto: ' · default selection',
  version: 'Release',
  ediciones: 'Editions',
  paraUsoDiarioPlanificadas: (v0: string | number | null | undefined, v1: string | number | null | undefined): string =>
    `${v0} for everyday use · ${v1} planned`,
  compositor: 'Compositor',
  unaHerramientaDeSistemaPara:
    'Native V 0.5.2 CLI: sub-5ms privacy-safe diagnostics with horneroctl hardware rollcall, horneroctl apps webapp / tui manager, native vlib Ed25519/SHA256 verification, --json output, and --dry-run previews.',
  instaladorYRollback: 'Calamares installer & recovery readiness',
  instaladorYRollbackDesc:
    'Calamares 3.4.3 validated for unencrypted UEFI installs (edition selector, multi-provider kernels, SCX profiles, Visual Personality, Btrfs /@snapshots, and opt-in EAC guidance), config and Chromatic snapshots, plus read-only horneroctl recovery doctor; atomic OS rollback remains planned.',
  iaLocalYSeguridad: 'Workstation slices, sandbox & EAC Linux v2',
  iaLocalYSeguridadDesc:
    'Sandboxed horneroctl agent run --sandbox (bubblewrap + ABAC policy), systemd cgroup slices (app-models.slice, app-agents.slice, app-studio.slice, app-games.slice), opt-in Arch/CachyOS kernels with 7 sched-ext/SCX profiles, read-only Secure Boot / TPM / EAC Linux v2 diagnostics, and AI AGENT Polkit attribution.',
  ecosistemaYChromatic: `${officialPluginsCount} signed plugins & Hornero Chromatic`,
  ecosistemaYChromaticDesc:
    `${officialPluginsCount} signed PluginKit plugins (hornero-tailscale, hornero-elsewhen, hornero-containers, hornero-ai-usage, hornero-github-stats) and unified Hornero Chromatic (OKLab) theming across Witty, Kitty, Alacritty, Ghostty, WezTerm, tmux, Zellij, VS Code, Firefox, btop, Starship, Rofi, and GTK/Qt.`,
  verMatrizComparativa: 'Compare against Omarchy, CachyOS, Ryoku, Bazzite & Pop!_OS',
  actualizaciones: 'Updates',
  lasConsultasDeActualizacionSolo:
    'Update checks only look: they list repository and AUR packages separately and install nothing. Upgrading the system is an explicit step.',
  configuracion: 'Configuration',
  elCentroDeControlY:
    'Control Center and the CLI change the same configuration. Package-shipped defaults are read-only; your changes live in your user configuration and updates do not overwrite them.',
  confiabilidad: 'Reliability',
  cadaVersionFijaLosCommits:
    'Every release pins the exact shell and configuration commits, the ISO ships signed with its checksum, and a QA lab installs into disposable virtual machines before anything is published.',
  journey: (isoVersion: string) => [
    { title: 'Download', text: `The ${isoVersion} x86_64 ISO carries Desktop, Studio and Gaming in one image.` },
    {
      title: 'Verify',
      text: 'Check the SHA-256 checksum and GPG signature published on the release before you write it.',
    },
    { title: 'Install', text: 'Pick the edition, the specializations and the compositor during installation.' },
  ],
  horneroosUnaEstacionDeTrabajo: 'HorneroOS | Make Linux feel like home',
  horneroosEsUnaEstacionDe: (v0: string | number | null | undefined): string =>
    `HorneroOS is an Arch-based workstation for building, creating and playing: Desktop, Studio and Gaming editions, Hornero Shell ${shellVersion} and horneroctl, on one signed ISO (${v0}).`,
  unaEstacionDeTrabajoPara: 'Make Linux feel like home',
  horneroosEsUnSistemaOperativo:
    'An Arch-based workstation with composable Desktop, Studio, and Gaming editions, Hornero Signal, bubblewrap-sandboxed agents, and native V horneroctl',
  descargaLaIsoActual: 'Download ISO',
  descargaLaIsoVersion: (v0: string): string => `Download v${v0} ISO`,
  probarHorneroOS: 'Try Live',
  explorarDesktop: 'Explore Desktop',
  elegiTuEdicion: 'Editions',
  yaUsasArchInstalaViaAur: 'Already on Arch? AUR',
  horneroAppsTitle: 'Hornero Apps',
  horneroAppsSummary: (totalApps: number): string =>
    `${totalApps} verified applications across 12 categories, 10 collections, 9 profiles, and 6 backends with explicit provenance.`,
  horneroAppsAlt: 'Real live 1920×1080 UEFI KVM Wayland capture of HorneroOS v0.2.0 showing Hornero Apps Discover.',
  explorarHorneroApps: 'Explore Hornero Apps',
  horneroWelcomeTitle: 'Hornero Welcome · Signal Flight',
  horneroWelcomeSummary:
    'Guided 9-scene First Flight tour, permanent Explore Hornero discovery hub, and version-aware What’s New with reversible previews.',
  horneroWelcomeAlt: 'Real live 1920×1080 UEFI KVM Wayland capture of HorneroOS v0.2.0 showing Hornero Welcome Arrival.',
  conocerHorneroWelcome: 'Explore Hornero Welcome',
  probarEnBrowserVmOLiveUsb: 'Try in browser, VM, or Live USB',
  estadoActualDesdeLosDatos: 'Current status, from the pinned product data',
  elEscritorioTrabajando: 'The desktop at work',
  todasLasCapturasSeleccionadas: 'Showroom',
  unaBaseTresOficios: 'One base, three crafts',
  elegiParaQueEsTu: 'Choose what your computer is for',
  lasTresEdicionesCompartenBase:
    'All three editions share the base, the shell and the tools, and are composed at install time from the same ISO. Maturity comes from the pinned edition catalogue, not from this copy.',
  flujosDeTrabajo: 'Workflows',
  conoce: (v0: string | number | null | undefined): string => `Explore ${v0}`,
  comparaTodasLasEdiciones: 'Compare every edition',
  sistema: 'System',
  debajoDelEscritorio: 'Beneath the desktop',
  elSistemaOperativo: 'The operating system',
  loQueHaceConfiableA:
    'What makes a workstation dependable happens far from its colours: how it is configured, how it updates and what is verified before anything ships.',
  leeLaGuiaDeHorneroctl: 'Read the horneroctl guide',
  comoSeEntreganLosPaquetes: 'How packages are delivered',
  experiencia: 'Experience',
  unEscritorioPropioQueSe: 'A desktop of its own, shaped around you',
  horneroShellEsLaCapa: (
    _v0: string | number | null | undefined,
    _v1: string | number | null | undefined,
    _v2: string | number | null | undefined,
  ): string =>
    `Hornero Shell ${shellVersion} brings six Visual Personalities (Cozy, Signal, Kawaii, Quiet, Neo, and Arcade) on top of any theme, layout, or mode, alongside Javi, Capi, and Bitín. Adapted from Caelestia Shell (GPL-3.0) with credit and licence kept in the repository.`,
  laDireccionSignalBezelTal: `Six real Shell ${shellVersion} compositions ready to apply in one command as a Hornero Nest. `,
  leeElLenguajeVisualSignal: 'Explore the 6 Hornero Nests',
  nestsLinkLabel: 'Official Nests',
  layouts: 'Layouts',
  temas: 'Themes',
  extensionesOficiales: 'Official extensions',
  atmosferasModosDeExperiencia: 'Atmospheres: experience modes',
  cincoModosQueCambianComo:
    'Five modes that change how the desktop behaves right now, without touching your layout or theme. You switch them; nothing changes on its own.',
  conoceLasCincoAtmosferas: 'Meet the five atmospheres',
  perfilesYSnapshotsReversibles: 'Reversible workspace profiles & snapshots',
  conocePerfilesYSnapshots: 'Read the profiles & snapshots guide',
  verPerfilesEnStudio: 'See profiles & routing on Studio',
  profileDomains: [
    { name: 'Experience', detail: 'Visual mode, Signal variants, and layouts' },
    { name: 'Audio & PipeWire', detail: 'Studio mode, quantum, sinks, and per-app routing' },
    { name: 'Power', detail: 'Power profile and idle / keep-awake rules' },
    { name: 'Extensions', detail: 'Enabled Hornero and Hyprland plugins' },
    { name: 'Companion Apps', detail: 'Detected user apps with 1-click opt-in launch' },
  ],
  javiElHorneroDelEscritorio: 'Javi, the desktop hornero, waving hello',
  javiElHorneroDelEscritorio2: 'Javi, the desktop hornero',
  extensionesYPluginkit: 'PluginKit 3 & Extensions',
  pluginKitSummary: (count: number): string =>
    `${count} official plugins verified via vlib Ed25519/SHA256 signatures with explicit permission manifests`,
  ecosistemaEyebrow: 'Ecosystem',
  ecosistemaSub: 'Apps, onboarding & visual system',
  ecosistemaTitle: 'Everything built around the desktop',
  ecosistemaLede:
    'A curated app catalogue, Signal Flight arrival, adaptive wallpaper theming, desktop companion, and signed extensions sharing one foundation.',
  featuredProjects: {
    eyebrow: 'Featured projects',
    eyebrowSub: 'V-native · MIT · AUR',
    title: 'Veasel and Witty Terminal',
    lede: 'V-native tools built alongside HorneroOS: local-first coding workflows with zero telemetry and the default system terminal',
    ctaCatalog: 'Explore featured projects in Hornero Apps',
    ctaTerminals: 'See Witty on Terminals',
    items: [
      {
        id: 'veasel',
        logoId: 'veasel',
        name: 'Veasel',
        channel: 'PROJECT 01',
        meta: 'V-native · MIT · Local-first',
        title: 'Veasel',
        summary:
          'V-native local-first coding workspace (Veasel Desktop) and CLI/TUI agent (Veasel Code) with zero telemetry. Pairs with Hornero Companion (Javi) and Agent Deck (hornero-ai-usage) over 127.0.0.1:4097.',
        installCmd: 'yay -S veasel-desktop-bin veasel-code-bin',
        copyAria: 'Copy Veasel AUR command',
        siteUrl: 'https://veasel.dev',
        ctaSite: 'Visit veasel.dev',
        repoUrl: 'https://github.com/veasel-labs/veasel',
        ctaRepo: 'GitHub',
        detailHref: '/apps#featured-veasel',
        detailLabel: 'Details in Hornero Apps',
      },
      {
        id: 'witty',
        logoId: 'witty',
        name: 'Witty',
        channel: 'PROJECT 02',
        meta: 'Default terminal · V-native · MIT',
        title: 'Witty Terminal',
        summary:
          'Default HorneroOS GPU-accelerated terminal emulator written in V with SIMD VT parsing and Kitty graphics protocol support. Applies Hornero Dynamic palettes live via SIGUSR2.',
        installCmd: 'yay -S witty-bin',
        copyAria: 'Copy Witty AUR command',
        siteUrl: 'https://witty-terminal.github.io',
        ctaSite: 'Visit witty-terminal.github.io',
        repoUrl: 'https://github.com/witty-terminal/witty',
        ctaRepo: 'GitHub',
        detailHref: '/apps#featured-witty',
        detailLabel: 'Details in Hornero Apps',
      },
    ],
  },
  capturesEyebrow: 'Real captures',
  capturesTitle: 'Hornero Shell in live sessions',
  instalacion: 'Install',
  deLaDescargaAlPrimer: 'From download to first boot',
  leeLaGuiaDeInicio: 'Read the getting-started guide',
  codigoAbierto: 'Open source',
  evidenciaEHistoria: 'Evidence and history',
  deDotfilesAHorneroosEn: 'From dotfiles to HorneroOS, in public',
  horneroEmpezoEn2018Como:
    'Hornero began in 2018 as one person’s daily desktop, went public as dotfiles in 2019 and is now separate projects with their own installer, QA and documentation. Every step after the first links to the commit or tag that dates it.',
  lineaDeTiempoDeHorneroos: 'HorneroOS timeline, 2018 to 2026',
  evidencia: 'Evidence',
  elSitioMuestraUnaSeleccion: (v0: string | number | null | undefined): string =>
    `The site shows ${v0} curated captures: Hornero Shell renders verified via hornero-qa alongside real host and KVM captures, each listing its source. The `,
  showroom: 'showroom',
  muestraLaSeleccionCompleta: ' shows the full selection',
  losDatosDeProductoSalen: '. Product data comes from shell ',
  yConfig: ' and config ',
  usoDiario2: 'Daily use',
  dailyUseAccount:
    'HorneroOS is its maintainer’s daily workstation across an ASUS ROG Strix G16, a Lenovo Legion running Studio, and an AMD Ryzen 9 desktop with an RTX 3060.',
  personas: 'People',
  mantieneElProyecto: ' maintains the project; ',
  mantenedorDe: ', a maintainer of ',
  desarrollaElInstaladorLaShell: ', is developing the installer. The shell is adapted from ',
  su: '; its ',
  creditoYLicencia: 'credit and licence',
  quedanEnElRepositorio: ' stay in the repository.',
  leeLaHistoriaCompleta: 'Read the whole story',
  exploraElCodigoFuente: 'Browse the source',
  contribui: 'Contribute',
  preguntasFrecuentes: 'Frequently asked questions',
  todasLasPreguntasLaComparacion: 'Every question, the comparison and the limits are on Why HorneroOS',
  studioSummary: (count: number, audioDefault: string, audioOptIn: string[]): string =>
    `Desktop plus ${count} creative specializations you pick at install time. Audio runs ${audioDefault} by default; ${audioOptIn.join(' and ')} only when you opt in.`,
  plannedNote: (names: string[]): string => `${names.join(' and ')} are planned: they have no installable image yet.`,
  limitsNote: (candidateVersion: string | null | undefined): string =>
    `It is an everyday-use system tested on 3+ physical computers and in KVM: unencrypted UEFI install and both UEFI and Legacy BIOS live boot menus are validated; automated Legacy BIOS disk install and LUKS remain advanced/unvalidated paths, and atomic OS rollback is still planned${candidateVersion ? `; ${candidateVersion} is in preparation` : ''}. If you already run Arch, the desktop also installs as packages.`,
  orgsEyebrow: 'Organizations',
  orgsSub: 'Shared upstream · zero private fork',
  orgsTitle: 'HorneroOS for organizations & teams',
  orgsLede:
    'Standardize workstations across engineering, AI, studio, audio, and research teams using upstream HorneroOS plus a lightweight org overlay repo, without forcing identical layouts, themes, or compositors on employees.',
  orgsBullets: [
    'Reproducible provisioning with horneroctl store manifest apply, store policy set, and seed-user.sh',
    'Portable 5-domain workspace profiles and isolated Web Apps with full user freedom in $HOME',
    'Direct maintainer collaboration via voluntary GitHub Sponsors',
  ],
  orgsCtaPrimary: 'Explore HorneroOS for Organizations',
  orgsCtaSponsor: 'Sponsor on GitHub',
  orgsCtaTemplate: 'Explore org-template',
  terminalDeck: {
    heading: 'Interactive horneroctl deck',
    tablistLabel: 'horneroctl commands',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    copyAria: 'Copy current command to clipboard',
    runtimeBadge: `v${horneroctlVersion} · V 0.5.2`,
    tabs: [
      {
        id: 'hardware',
        label: 'hardware rollcall',
        command: 'horneroctl hardware rollcall',
        summary: 'Sub-5ms privacy-safe hardware diagnostics in native V, ready to paste in issue reports without leaking identifiers.',
        lines: [
          { tone: 'cue', text: 'HORNEROCTL // HARDWARE ROLLCALL  [3.8 ms · privacy-safe]' },
          { tone: 'phosphor', text: '  [OK] CPU       AMD Ryzen 9 7950X · microcode loaded' },
          { tone: 'phosphor', text: '  [OK] GPU       NVIDIA RTX 3060 · Vulkan 1.4 / Wayland DRM' },
          { tone: 'phosphor', text: '  [OK] SESSION   Hyprland + Quickshell (Signal Night · 144 Hz)' },
          { tone: 'signal', text: '  [OK] STORAGE   Btrfs + Zram 16G · UEFI' },
          { tone: 'muted', text: '  host-id & serials redacted · --json ready' },
        ],
      },
      {
        id: 'webapp',
        label: 'apps webapp',
        command: 'horneroctl apps webapp --list',
        summary: 'Turn web tools and TUI utilities into first-class desktop apps wired into the launcher and workspaces.',
        lines: [
          { tone: 'cue', text: 'HORNEROCTL // MANAGED WEBAPPS & TUIS' },
          { tone: 'phosphor', text: '  ● linear       webapp   isolated profile   [ACTIVE]' },
          { tone: 'phosphor', text: '  ● excalidraw   webapp   chromeless window  [ACTIVE]' },
          { tone: 'phosphor', text: '  ● lazygit      tui      witty --class tui  [READY]' },
          { tone: 'signal', text: '  ● btop         tui      app-monitor.slice  [READY]' },
          { tone: 'muted', text: '  4 entries · horneroctl apps webapp add <url> --name <id>' },
        ],
      },
      {
        id: 'plugins',
        label: 'plugins',
        command: 'horneroctl plugins list --verified',
        summary: 'Signed PluginKit extensions verified with native vlib Ed25519 signatures and explicit permission declarations.',
        lines: [
          { tone: 'cue', text: 'HORNEROCTL // PLUGINKIT CATALOG  [Ed25519 + SHA256]' },
          { tone: 'phosphor', text: '  ✓ hornero-tailscale      bar-right   net.status      SIGNED' },
          { tone: 'phosphor', text: '  ✓ hornero-elsewhen       bar-center  clock.tz        SIGNED' },
          { tone: 'phosphor', text: '  ✓ hornero-containers     drawer      podman.read     SIGNED' },
          { tone: 'phosphor', text: '  ✓ hornero-ai-usage       bar-right   slice.metrics   SIGNED' },
          { tone: 'signal', text: '  ✓ hornero-github-stats   widget      gh.readonly     SIGNED' },
          { tone: 'muted', text: `  ${officialPluginsCount} official plugins verified · zero silent permissions` },
        ],
      },
      {
        id: 'recovery',
        label: 'recovery',
        command: 'horneroctl recovery doctor',
        summary: 'Read-only OS recovery diagnostics plus local config and Chromatic snapshots (atomic OS rollback remains planned).',
        lines: [
          { tone: 'cue', text: 'HORNEROCTL // RECOVERY DOCTOR  [read-only]' },
          { tone: 'signal', text: '  [INFO] snapshot-backend  none (OS rollback planned)' },
          { tone: 'phosphor', text: '  [OK]   root-filesystem   btrfs (/@snapshots layout)' },
          { tone: 'phosphor', text: '  [OK]   config-snapshots  horneroctl config snapshot ready' },
          { tone: 'cue', text: '  [OK]   chromatic-undo    horneroctl appearance chromatic rollback' },
          { tone: 'muted', text: '  run `horneroctl config snapshot create --yes` before upgrading' },
        ],
      },
    ],
  },
};

export const messages: Record<Locale, Messages> = { es, en };
