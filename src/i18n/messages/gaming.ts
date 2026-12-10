// Message catalog for GamingPage.astro — extracted by scripts/i18n-codemod.mjs.
// Spanish is the source shape; every other locale must satisfy it exactly
// (Record<Locale, Messages>), so adding a locale is a compile-time checklist.
import type { Locale } from '../ui';

const es = {
  runtimeLayer: [
    { name: 'Proton', detail: 'Capa de compatibilidad de Valve, a través de Steam (a elección explícita).' },
    { name: 'Gamescope', detail: 'Microcompositor de Valve para sesiones de juego; sin promesas de rendimiento.' },
    { name: 'GameMode', detail: 'Optimizaciones temporales a pedido de Feral Interactive.' },
    { name: 'MangoHud', detail: 'Overlay de métricas; las métricas no son evidencia de compatibilidad.' },
  ],
  soloDeReferencia: 'Solo de referencia',
  propietarioAEleccion: 'Propietario · a elección',
  codigoAbierto: 'Código abierto',
  opcional: 'Opcional',
  catalogado: 'Catalogado',
  stats: (specializations: number, applications: number) => [
    { value: String(specializations), label: 'perfiles en el catálogo' },
    { value: String(applications), label: 'aplicaciones en el catálogo' },
    { value: '0', label: 'promesas de compatibilidad de juegos' },
  ],
  gamingJugaATuManera: 'Gaming: jugá a tu manera | HorneroOS',
  lasAplicacionesDelCatalogoGaming:
    'Las aplicaciones del catálogo Gaming (Steam, propietaria y a elección; Lutris, Bottles, Wine y OBS Studio, a elección), junto a la frase «Gaming: play on your terms».',
  horneroosGamingEsUnaEdicion:
    'HorneroOS Gaming es la edición insignia de juego sobre Desktop: kernels multi-proveedor (Arch oficial + CachyOS opt-in), perfiles sched-ext/SCX, diagnóstico Secure Boot / TPM / EAC Linux v2, Steam/Lutris/Heroic/Epic Games Launcher con consentimiento explícito y plugins sin inyección.',
  edicionGaming: 'Edición Gaming',
  escritorioParaJugar: 'Edición insignia para jugar',
  jugaATuManera: 'Jugá a tu manera.',
  horneroosGamingEsLaEdicion:
    'HorneroOS Gaming es la experiencia integrada de juego construida sobre Desktop: el mismo Hornero Shell, Hornero Clipboard y horneroctl, más aislamiento app-games.slice (CPUWeight=200), perfiles sched-ext/SCX (gaming con scx_lavd y competitive-gaming con scx_flash), soporte multi-proveedor de kernel con ruta aislada EAC Linux v2 y una capa de lanzadores a elección (Steam con Proton, Lutris, Heroic y Epic Games Launcher). Se elige en la misma ISO que Desktop y Studio, nada se instala en silencio y la preparación local nunca promete aceptación de servidores externos.',
  aplicacionesInsigniaDeGaming: 'Aplicaciones insignia de Gaming',
  aurManual: 'AUR · manual',
  hoy: 'Hoy:',
  elCatalogoCanonicoY: ' el catálogo canónico, ',
  yaTeAyudaAChequear:
    ' y horneroctl security eac-check te ayudan a diagnosticar tu equipo en solo lectura, y Gaming se instala desde la ISO actual compartida (Desktop, Studio y Gaming). Se usa a diario en equipos físicos reales (incluido escritorio Ryzen 9 y portátiles NVIDIA RTX); tu hardware específico puede comportarse distinto según drivers GPU, handhelds o pantallas VRR/HDR.',
  unaSesionReal: 'Una sesión real',
  perfilesCombinables: 'Perfiles combinables',
  elegisPerfilesYAplicacionesEl:
    'Elegís perfiles y aplicaciones; el resolvedor canónico arma el plan y el software propietario (como Steam o Epic Games Launcher) solo entra si lo elegís explícitamente con su consentimiento. Los perfiles no instalan software propietario por la puerta de atrás.',
  predeterminado: 'Predeterminado',
  steamAEleccion: 'Steam a elección',
  sinAplicacionesPorDefectoSumas: 'Sin aplicaciones por defecto: sumás solo lo que querés.',
  aplicacionesFuentesYLicencias: 'Aplicaciones, fuentes y licencias',
  esteCatalogoSeGeneraDesde: (v0: string | number | null | undefined): string =>
    `Este catálogo se genera desde el catálogo pineado de Hornero (HorneroOS/hornero en ${v0}); los logos son los íconos oficiales de cada proyecto, mostrados a modo de identificación. Steam y Epic Games Launcher son propietarios y siempre exigen opt-in explícito; Heroic, Epic Games Launcher, Fortnite (gestionado por lanzador) y SteamVR figuran como referencia/guía; las entradas de AUR son manuales y opcionales, y ninguna herramienta de HorneroOS ejecuta recetas de AUR. vkBasalt, SteamVR, Epic Games Launcher y Fortnite llevan una insignia de texto con iniciales propia del sitio, nunca presentada como su logo oficial.`,
  aurManualYOpcional: 'AUR · manual y opcional',
  paquetes: 'Paquetes',
  fuente: 'Fuente',
  licencia: 'Licencia',
  verElPaquete: 'Ver el paquete',
  capaDeEjecucion: 'Capa de ejecución',
  estosComponentesAcompananALas:
    'Estos componentes acompañan a las aplicaciones del catálogo, pero no son aplicaciones instalables por perfil: se muestran solo con el nombre, sin logos de procedencia no verificada.',
  perfPlatformEyebrow: 'Plataforma de rendimiento y EAC Linux v2',
  perfPlatformTitle: 'Kernels multi-proveedor, sched-ext/SCX y arranque EAC aislado',
  perfPlatformLead:
    'HorneroOS Gaming combina la base oficial de Arch Linux con integración opcional de CachyOS en 3 niveles, planificación sched-ext/SCX en vivo y diagnóstico de solo lectura para Secure Boot, TPM 2.0 y Easy Anti-Cheat Linux v2.',
  perfPlatformCards: [
    {
      title: 'Kernels multi-proveedor sin fork propio',
      badge: 'Arch + CachyOS opt-in',
      body: 'Los kernels oficiales de Arch (linux, linux-lts, linux-zen, linux-hardened) siguen siendo de primera clase. La integración opcional de CachyOS en 3 niveles habilita Nivel 1 (kernels, headers, módulos NVIDIA/DKMS verificados y artefactos EAC), Nivel 2 (scx-scheds, scx-tools) o Nivel 3 (usuariospace ISA opt-in) preservando SigLevel y sin actualizaciones parciales.',
      command: 'horneroctl kernel list && horneroctl repo status',
    },
    {
      title: 'sched-ext / SCX y slices de estación',
      badge: 'scx_lavd · scx_flash · EEVDF',
      body: 'Los perfiles gaming (scx_lavd) y competitive-gaming (scx_flash) operan junto a app-games.slice (CPUWeight=200, IOWeight=200) para priorizar juegos sobre agentes o compilaciones en segundo plano. Pre-chequeo de exclusividad (bloquea auto-cpufreq/daemons rivales) y vuelta a EEVDF en un comando.',
      command: 'horneroctl perf set gaming --yes',
    },
    {
      title: 'Secure Boot, TPM 2.0 y ruta UEFI EAC Linux v2',
      badge: 'Cero re-firmado sbctl',
      body: 'Consume linux-cachyos-eac, cachyos-eac-signing-key y systemd-boot-cachyos-signed en una entrada UEFI separada (/boot/EFI/hornero-eac/systemd-bootx64.efi) preservando Microsoft/OEM keys, Windows Boot Manager y GRUB/systemd-boot estándar. Falla cerrado si detecta re-firmado o entradas en la base de auto-firmado de sbctl, y verifica recuperación LUKS PCR 7 antes de cualquier plan.',
      command: 'horneroctl security eac-check --json',
    },
    {
      title: 'Library de solo lectura y Gaming HUD sin inyección',
      badge: 'Plugins oficiales',
      body: 'hornero-game-library descubre juegos instalados localmente en Steam, Heroic, Lutris y manifiestos .item de Epic Games Launcher sin leer credenciales ni tokens. hornero-gaming-hud muestra telemetría real (GameMode, Gamescope, MangoHud, controles UPower, perfil SCX y resumen kernel/EAC) sin inyectar overlays en juegos protegidos ni hacer polling en modo Gaming.',
      command: 'horneroctl gaming doctor --json',
    },
  ],
  epicEyebrow: 'Contrato propietario explícito',
  epicTitle: 'Epic Games Launcher y Fortnite gestionado por lanzador',
  epicLead:
    'Integrados en el catálogo declarativo (catalog/apps.v1.json) bajo consentimiento propietario explícito: nunca se omiten pantallas de autenticación de Epic, no se inventan deep links y no se fuerza otro runtime de Proton por encima del soportado por Epic.',
  epicCards: [
    {
      id: 'epic-games-launcher',
      title: 'Epic Games Launcher',
      badge: 'Propietario · guiado · consentimiento explícito',
      license: 'LicenseRef-Epic-EULA · Requiere cuenta Epic',
      body: 'Cliente y tienda oficial de Epic Games (setup guiado en espacio de usuario). Respeta la autenticación oficial de Epic y los Términos de Servicio sin empaquetar binarios propietarios en la ISO ni automatizar credenciales.',
      command: 'horneroctl store show epic-games-launcher',
    },
    {
      id: 'fortnite',
      title: 'Fortnite (gestionado por lanzador)',
      badge: 'Preview · EAC Linux v2 · launcher-managed',
      license: 'Requiere epic-games-launcher · LicenseRef-Epic-EULA',
      body: 'Entrada declarativa gestionada por Epic Games Launcher. Exige consentimiento propietario, GPU Vulkan, Secure Boot + TPM 2.0 y kernel EAC firmado de origen (linux-cachyos-eac + systemd-boot-cachyos-signed). La aptitud local nunca sustituye ni garantiza la aceptación del servidor de Epic.',
      command: 'horneroctl store show fortnite',
    },
  ],
  limitesHonestos: 'Límites honestos',
  antiCheatYCompatibilidad: 'Anti-cheat: aptitud local vs. aceptación externa',
  elAntiCheatANivel:
    'horneroctl gaming doctor y horneroctl security eac-check verifican únicamente la aptitud local (kernel EAC firmado, ntsync, vm.max_map_count, Secure Boot, TPM 2.0, slot de recuperación LUKS PCR 7 y cero inyección): nunca garantizan ni reemplazan la aceptación del lado del servidor de Epic Games o Easy Anti-Cheat.',
  todaviaNoPublicamosUnaLista:
    'Tampoco publicamos una lista propia de compatibilidad de juegos; cada título depende de su estado en Proton y de las políticas activas de su editor.',
  gpuPantallasYHandhelds: 'GPU, pantallas y handhelds',
  losDriversDeGpuSon:
    'Los drivers de GPU (como nvidia-open / nvidia-open-dkms con nvidia-drm.modeset=1 y coherencia ABI con nvidia-utils) son una decisión de hardware del instalador y de horneroctl kernel plan, nunca una promesa derivada de un PCI ID.',
  vrrYHdrSonExperimentales:
    'VRR y HDR siguen marcados como experimentales; la validación física en equipos objetivos (como ASUS ROG Strix G16 G615LR RTX 5070 Ti) y las handhelds requieren calificación explícita por dispositivo.',
  diagnostico: 'Diagnóstico',
  informaCapacidadYRegistroVulkan:
    ' informa capacidad local de solo lectura (Vulkan, loader de 32 bits, Steam, GameMode, Gamescope, MangoHud, perfil SCX, Secure Boot/TPM/EAC, audio, controles y recuperación).',
  nuncaAfirmaCompatibilidadRendimientoNi: 'Nunca afirma compatibilidad garantizada ni sustituye pruebas en hardware autorizado.',
  horneroosDesktopStudioYGaming: 'HorneroOS Desktop, Studio y Gaming se descargan desde ',
  laPaginaDeInstalacion: 'la página de instalación',
  explorarHorneroApps: 'Hornero Apps',
  probarEnPlayground: 'Probar sin instalar',
  filterLabel: 'Filtrar aplicaciones por perfil Gaming',
  filterAll: 'Todas',
  filterCountTemplate: 'Mostrando {shown} de {total} aplicaciones',
  specLabels: {
    'desktop-gaming': 'Desktop Gaming',
    handheld: 'Handheld',
    streaming: 'Streaming',
    'multi-launcher': 'Multi-Launcher',
    vr: 'VR',
    'advanced-compat': 'Compatibilidad Avanzada',
  } as Record<string, string>,
  copyLabel: 'Copiar',
  copiedLabel: 'Copiado',
  copyAria: 'Copiar comando al portapapeles',
  nextSteps: [
    {
      href: '/install',
      kicker: 'Descarga',
      label: 'Descargar la ISO v0.3.0',
      note: 'Elegí Gaming durante la instalación con kernels multi-proveedor y perfil SCX.',
    },
    {
      href: '/apps',
      kicker: 'Catálogo',
      label: 'Explorar Hornero Apps',
      note: 'Consultá lanzadores, soporte Wayland, estado Anti-Cheat y procedencia verificada.',
    },
    {
      href: '/try',
      kicker: 'Evaluación',
      label: 'Probar sin instalar',
      note: 'Arrancá el QCOW2 o un Live USB antes de modificar tus discos.',
    },
  ],
};

export type Messages = typeof es;

const en: Messages = {
  runtimeLayer: [
    { name: 'Proton', detail: "Valve's compatibility layer, via Steam (explicit opt-in)." },
    { name: 'Gamescope', detail: "Valve's game-session microcompositor; no performance promises." },
    { name: 'GameMode', detail: "Feral Interactive's on-demand temporary optimizations." },
    { name: 'MangoHud', detail: 'Metrics overlay; metrics are not compatibility evidence.' },
  ],
  soloDeReferencia: 'Reference only',
  propietarioAEleccion: 'Proprietary · opt-in',
  codigoAbierto: 'Open source',
  opcional: 'Optional',
  catalogado: 'Catalogued',
  stats: (specializations: number, applications: number) => [
    { value: String(specializations), label: 'profiles in the catalogue' },
    { value: String(applications), label: 'applications in the catalogue' },
    { value: '0', label: 'game-compatibility promises' },
  ],
  gamingJugaATuManera: 'Gaming: play on your terms | HorneroOS',
  lasAplicacionesDelCatalogoGaming:
    "The Gaming catalogue applications (Steam, proprietary and opt-in; Lutris, Bottles, Wine and OBS Studio, opt-in), beside the line 'Gaming: play on your terms'.",
  horneroosGamingEsUnaEdicion:
    'HorneroOS Gaming is the flagship gaming workstation built on Desktop: multi-provider kernels (first-class Arch + opt-in CachyOS), sched-ext/SCX profiles, Secure Boot / TPM / EAC Linux v2 diagnostics, explicit-consent Steam/Lutris/Heroic/Epic Games Launcher, and non-injecting plugins.',
  edicionGaming: 'Gaming edition',
  escritorioParaJugar: 'Flagship play edition',
  jugaATuManera: 'Play on your terms.',
  horneroosGamingEsLaEdicion:
    'HorneroOS Gaming is the integrated play experience built on Desktop: the same Hornero Shell, Hornero Clipboard, and horneroctl, plus app-games.slice isolation (CPUWeight=200), sched-ext/SCX profiles (gaming on scx_lavd and competitive-gaming on scx_flash), multi-provider kernel support with an isolated EAC Linux v2 UEFI path, and opt-in launchers (Steam with Proton, Lutris, Heroic, and Epic Games Launcher). You pick it in the same ISO as Desktop and Studio, nothing installs silently, and local readiness never promises upstream server acceptance.',
  aplicacionesInsigniaDeGaming: 'Flagship Gaming applications',
  aurManual: 'AUR · manual',
  hoy: 'Today:',
  elCatalogoCanonicoY: ' the canonical catalogue, ',
  yaTeAyudaAChequear:
    ', and horneroctl security eac-check already diagnose your machine read-only, and Gaming installs from the shared current ISO (Desktop, Studio, and Gaming). It is daily-driven on real physical hardware (including a Ryzen 9 desktop and NVIDIA RTX laptops); your specific GPU, hybrid graphics, handheld, or VRR/HDR display may behave differently.',
  unaSesionReal: 'A real session',
  perfilesCombinables: 'Composable profiles',
  elegisPerfilesYAplicacionesEl:
    'You pick profiles and applications; the canonical resolver builds the plan, and proprietary software (such as Steam or Epic Games Launcher) only enters when you explicitly select and consent to it. Profiles never smuggle proprietary software in.',
  predeterminado: 'Default',
  steamAEleccion: 'Steam opt-in',
  sinAplicacionesPorDefectoSumas: 'No default applications: you add only what you want.',
  aplicacionesFuentesYLicencias: 'Applications, sources and licenses',
  esteCatalogoSeGeneraDesde: (v0: string | number | null | undefined): string =>
    `This catalogue is generated from the pinned Hornero catalogue (HorneroOS/hornero at ${v0}); logos are the official upstream icons, shown for identification. Steam and Epic Games Launcher are proprietary and always explicit opt-ins; Heroic, Epic Games Launcher, launcher-managed Fortnite, and SteamVR are reference/guided entries; AUR entries are manual and optional, and no HorneroOS tool ever executes AUR recipes. vkBasalt, SteamVR, Epic Games Launcher, and Fortnite carry an in-house initials text badge, never presented as their official logo.`,
  aurManualYOpcional: 'AUR · manual & optional',
  paquetes: 'Packages',
  fuente: 'Source',
  licencia: 'License',
  verElPaquete: 'See package',
  capaDeEjecucion: 'Runtime layer',
  estosComponentesAcompananALas:
    'These components accompany the catalogue applications but are not per-profile installable applications: they are shown name-only, with no logos of unverified provenance.',
  perfPlatformEyebrow: 'Performance Platform & EAC Linux v2',
  perfPlatformTitle: 'Multi-provider kernels, sched-ext/SCX, and isolated EAC boot',
  perfPlatformLead:
    'HorneroOS Gaming pairs first-class official Arch Linux kernels with optional 3-level CachyOS integration, live sched-ext/SCX scheduling, and read-only Secure Boot, TPM 2.0, and Easy Anti-Cheat Linux v2 diagnostics.',
  perfPlatformCards: [
    {
      title: 'Multi-provider kernels with no custom fork',
      badge: 'Arch + opt-in CachyOS',
      body: 'Official Arch kernels (linux, linux-lts, linux-zen, linux-hardened) remain first-class. Optional 3-level CachyOS integration enables Level 1 (kernels, headers, verified NVIDIA/DKMS modules, and EAC artifacts), Level 2 (scx-scheds, scx-tools), or Level 3 (explicit opt-in ISA userspace) while keeping SigLevel intact and forbidding partial upgrades.',
      command: 'horneroctl kernel list && horneroctl repo status',
    },
    {
      title: 'sched-ext / SCX & workstation slices',
      badge: 'scx_lavd · scx_flash · EEVDF',
      body: 'The gaming (scx_lavd) and competitive-gaming (scx_flash) profiles pair with app-games.slice (CPUWeight=200, IOWeight=200) so games stay prioritized over background agents or builds. Single-scheduler exclusivity blocks conflicting daemons (such as auto-cpufreq) with 1-command EEVDF fallback.',
      command: 'horneroctl perf set gaming --yes',
    },
    {
      title: 'Secure Boot, TPM 2.0 & isolated EAC Linux v2 UEFI entry',
      badge: 'Strict no-resign policy',
      body: 'Consumes upstream linux-cachyos-eac, cachyos-eac-signing-key, and systemd-boot-cachyos-signed in a separate UEFI path (/boot/EFI/hornero-eac/systemd-bootx64.efi), preserving Microsoft/OEM keys, Windows Boot Manager, and standard GRUB/systemd-boot. Fails closed on invalid signatures or sbctl auto-sign DB overlap, and checks LUKS PCR 7 recovery slots first.',
      command: 'horneroctl security eac-check --json',
    },
    {
      title: 'Read-only Game Library & non-injecting Gaming HUD',
      badge: 'Official plugins',
      body: 'hornero-game-library discovers installed titles read-only across Steam, Heroic, Lutris, and Epic Games Launcher .item manifests without reading credentials or tokens. hornero-gaming-hud reports genuine telemetry (GameMode, Gamescope, MangoHud, UPower controllers, active SCX/power profile, kernel/EAC readiness) with zero overlay injection and zero polling in Gaming mode.',
      command: 'horneroctl gaming doctor --json',
    },
  ],
  epicEyebrow: 'Explicit proprietary contract',
  epicTitle: 'Official Epic Games Launcher & launcher-managed Fortnite',
  epicLead:
    'Defined in the declarative catalog (catalog/apps.v1.json) under explicit proprietary consent: HorneroOS never bypasses Epic authentication, never invents deep links, and never overrides Epic’s supported Proton runtime by default.',
  epicCards: [
    {
      id: 'epic-games-launcher',
      title: 'Epic Games Launcher',
      badge: 'Proprietary · guided · explicit consent',
      license: 'LicenseRef-Epic-EULA · Epic account required',
      body: 'Official Epic Games client and storefront (user-space guided setup). Respects official Epic authentication and Terms of Service without bundling proprietary binaries in the ISO or automating credentials.',
      command: 'horneroctl store show epic-games-launcher',
    },
    {
      id: 'fortnite',
      title: 'Fortnite (launcher-managed)',
      badge: 'Preview · EAC Linux v2 · launcher-managed',
      license: 'Requires epic-games-launcher · LicenseRef-Epic-EULA',
      body: 'Declarative launcher-managed entry via Epic Games Launcher. Requires proprietary consent, a Vulkan GPU, Secure Boot + TPM 2.0, and an upstream-signed EAC kernel (linux-cachyos-eac + systemd-boot-cachyos-signed). Local readiness never substitutes for or guarantees upstream Epic server acceptance.',
      command: 'horneroctl store show fortnite',
    },
  ],
  limitesHonestos: 'Honest limits',
  antiCheatYCompatibilidad: 'Anti-cheat: local readiness vs. upstream acceptance',
  elAntiCheatANivel:
    'horneroctl gaming doctor and horneroctl security eac-check verify local system readiness only (upstream-signed EAC kernel, ntsync, vm.max_map_count, Secure Boot, TPM 2.0, LUKS PCR 7 recovery slot, and zero injection): they never guarantee or claim upstream server-side acceptance by Epic Games or Easy Anti-Cheat.',
  todaviaNoPublicamosUnaLista:
    'We also do not publish our own game compatibility list; each title depends on its Proton status and what its publisher enables.',
  gpuPantallasYHandhelds: 'GPU, displays & handhelds',
  losDriversDeGpuSon:
    'GPU drivers (such as nvidia-open / nvidia-open-dkms with nvidia-drm.modeset=1 and nvidia-utils ABI coherence) are a hardware decision made by the installer and horneroctl kernel plan, never a promise derived from a PCI ID.',
  vrrYHdrSonExperimentales:
    'VRR and HDR remain experimental; physical validation on target laptops (such as ASUS ROG Strix G16 G615LR RTX 5070 Ti) and handhelds require explicit per-device qualification.',
  diagnostico: 'Diagnostics',
  informaCapacidadYRegistroVulkan:
    ' reports read-only local capability (Vulkan, 32-bit loader, Steam, GameMode, Gamescope, MangoHud, SCX profile, Secure Boot/TPM/EAC, audio, controllers, and recovery).',
  nuncaAfirmaCompatibilidadRendimientoNi: 'It never claims guaranteed compatibility or substitutes for authorized hardware testing.',
  horneroosDesktopStudioYGaming: 'HorneroOS Desktop, Studio and Gaming are downloadable from ',
  laPaginaDeInstalacion: 'the install page',
  explorarHorneroApps: 'Hornero Apps',
  probarEnPlayground: 'Try without installing',
  filterLabel: 'Filter applications by Gaming profile',
  filterAll: 'All',
  filterCountTemplate: 'Showing {shown} of {total} applications',
  specLabels: {
    'desktop-gaming': 'Desktop Gaming',
    handheld: 'Handheld',
    streaming: 'Streaming',
    'multi-launcher': 'Multi-Launcher',
    vr: 'VR',
    'advanced-compat': 'Advanced Compat',
  } as Record<string, string>,
  copyLabel: 'Copy',
  copiedLabel: 'Copied',
  copyAria: 'Copy command to clipboard',
  nextSteps: [
    {
      href: '/install',
      kicker: 'Download',
      label: 'Download the v0.3.0 ISO',
      note: 'Select Gaming during setup with multi-provider kernels and live SCX scheduling.',
    },
    {
      href: '/apps',
      kicker: 'Catalog',
      label: 'Explore Hornero Apps',
      note: 'Check launcher metadata, Wayland support, Anti-Cheat status, and verified provenance.',
    },
    {
      href: '/try',
      kicker: 'Evaluation',
      label: 'Try without installing',
      note: 'Boot the Desktop QCOW2 or Live USB before touching your internal disks.',
    },
  ],
};

export const messages: Record<Locale, Messages> = { es, en };
