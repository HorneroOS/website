// Message catalog for DesktopPage.astro, extracted by scripts/i18n-codemod.mjs.
// Spanish is the source shape; every other locale must satisfy it exactly
// (Record<Locale, Messages>), so adding a locale is a compile-time checklist.
import type { Locale } from '../ui';
import pins from '../../data/product/pins.json';

const es = {
  desktopLaBaseDeHorneroos: 'Desktop: la base de HorneroOS | HorneroOS',
  horneroosDesktopConElEstado:
    'HorneroOS Desktop con el estado de cada función (layouts, temas, modos, Chromatic y PluginKit) tomado del registro del proyecto.',
  horneroosDesktopEsLaEdicion:
    'HorneroOS Desktop es la edición base: un escritorio Wayland sobre Arch con Hyprland, shell propio, layouts, temas y extensiones, pensado para trabajar horas sin estorbar.',
  edicionDesktop: 'Edición Desktop',
  laBaseDeLasTres: 'La base de las tres',
  tuEscritorioATuManera: 'Tu escritorio, a tu manera',
  desktopEsElEscritorioSobre:
    'Desktop es el escritorio sobre el que se apoyan Studio y Gaming: shell propio sobre Quickshell, un launcher, un Dashboard, un Centro de control y un compositor Wayland. Todo lo que ves tiene un ajuste, con vista previa y vuelta atrás.',
  descargaLaIsoActual: 'Descargá la ISO actual',
  probarHorneroOS: 'Probar sin instalar',
  verElShowroom: 'Ver el showroom',
  elEscritorioTrabajando: 'El escritorio trabajando',
  ajustesDelEscritorio: 'Ajustes del escritorio',
  horneroosTraeValoresPorDefecto:
    'HorneroOS trae valores por defecto para el escritorio y cada ajuste de esta lista se puede cambiar. Cada palanca muestra su estado desde el registro del proyecto: lo lanzado, lo lanzado en paquetes y lo que está en main.',
  unDiaDeTrabajoCon: 'Un día de trabajo, con el teclado',
  losAtajosDeLaConfiguracion:
    'Los atajos de la configuración por defecto de Hyprland. Pueden variar con tu versión y tu configuración.',
  todosLosAtajos: 'Todos los atajos',
  cambiaLaFormaNoEl: 'Cambiá la forma, no el sistema',
  elSelectorDeLayoutsReordena:
    `El selector de layouts reordena barras y rieles sin tocar tus aplicaciones ni tu tema. Además, desde HorneroOS v0.3.0 (y en el paquete actual hornero-shell ${pins.packageVersions.shell} en AUR), el indicador de espacios de trabajo ofrece 5 caras seleccionables (Plate, Morph, Trace, Cockpit y Minimal) en el Centro de control.`,
  compositores: 'Compositores',
  matrizCompositores:
    'La garantía pública de HorneroOS se limita estrictamente a Hyprland (por defecto) y Niri (soportado con alcance acotado). MangoWC, Sway, Scroll, MiracleWM y labwc figuran como experimentales sin verificar en sesión viva.',
  capacidades: 'Capacidades',
  sinCapacidades: 'Experimental / sin verificar en sesión viva.',
  experimentalCompositor: 'Experimental · sin verificar en sesión viva (sin garantía de soporte).',
  matrizValidacion: 'Archivo de validación QA (/validation/)',
  matrizJson: 'Matriz en JSON',
  elegirOResolverProblemasCon: 'Elegir o resolver problemas con un compositor',
  yDespuesStudioOGaming: 'Y después, Studio o Gaming',
  studioYGamingSonDesktop: 'Studio y Gaming son Desktop con un oficio: se eligen al instalar desde la misma ISO.',
  todasLasEdiciones: 'Todas las ediciones',
  defaultCompositor: 'Compositor por defecto (Soportado).',
  niriCompositor: 'Compositor Wayland alternativo soportado (capacidades acotadas).',
  systemIntegrationTitle: 'Portapapeles nativo, Polkit y defaults de workstation',
  systemIntegrationLead:
    'La shell y la configuración base resuelven el uso diario sin piezas externas heredadas ni mantenimiento manual.',
  systemIntegrationItems: [
    {
      title: 'Hornero Clipboard',
      text: 'Gestor de portapapeles 100 % nativo en Signal Bezel con texto, vistas previas de imágenes PNG, muestras de color, enlaces, fijado persistente y pausa de privacidad, reemplaza a CopyQ. El launcher también resuelve matemática en línea.',
    },
    {
      title: 'Polkit nativo',
      text: 'Prompts de autenticación integrados directamente en la shell (con respaldo automático cuando la shell no corre) y trazabilidad de ancestría para agentes.',
    },
    {
      title: 'Defaults de workstation y mantenimiento',
      text: 'Tunings medidos de sysctl y systemd-oomd, prioridad en tiempo real (rtkit), VRR/tearing en Gaming, USB audio en Studio, ownership completo de dependencias desktop en hornero-config, además de horneroctl update y horneroctl doctor --all --fix.',
    },
  ],
  perfTitle: 'Plataforma de rendimiento, Kernel Manager y slices',
  perfLead:
    'horneroctl y el Centro de control unifican kernels multi-proveedor, 7 perfiles sched-ext/SCX en vivo y aislamiento por slices systemd para cargas mixtas (agentes de código, compilaciones, contenedores, audio y juegos).',
  perfItems: [
    {
      title: 'Arquitectura multi-proveedor de kernel',
      text: 'Los kernels oficiales de Arch (linux, linux-lts, linux-zen, linux-hardened) son de primera clase. La integración opcional de CachyOS en 3 niveles (Nivel 1 kernel/módulos/EAC, Nivel 2 scx-scheds/scx-tools, Nivel 3 userspace ISA opt-in) preserva SigLevel, verifica coherencia NVIDIA/DKMS y nunca permite quitar el kernel activo ni el último booteable.',
      command: 'horneroctl kernel recommend && horneroctl repo status',
    },
    {
      title: '7 perfiles sched-ext / SCX en vivo',
      text: 'balanced (EEVDF), performance (scx_bpfland), development (scx_rusty), studio (scx_lavd), gaming (scx_lavd), competitive-gaming (scx_flash) y battery (scx_cosmos). Separa cambios en caliente vía scx_loader de los que requieren reinicio, bloquea daemons rivales (como auto-cpufreq) y vuelve a EEVDF con un comando.',
      command: 'horneroctl perf list && horneroctl perf status',
    },
    {
      title: 'Slices systemd para cargas mixtas',
      text: 'app-agents.slice (CPUWeight=50, MemoryHigh=60%) y app-models.slice (CPUWeight=20, MemoryHigh=50%) acotan agentes y modelos locales, mientras app-studio.slice (CPUWeight=150) y app-games.slice (CPUWeight=200) resguardan sesiones interactivas.',
      command: 'systemctl status app-agents.slice app-models.slice app-games.slice',
    },
  ],
  copyLabel: 'Copiar',
  copiedLabel: 'Copiado',
  copyAria: 'Copiar comando al portapapeles',
  nextSteps: [
    {
      href: '/nests',
      kicker: 'Personalización',
      label: 'Personalidades Visuales y Nests',
      note: 'Elegí un preset completo (Cozy, Signal, Kawaii, Quiet, Neo o Arcade) y aplicalo con un comando.',
    },
    {
      href: '/studio',
      kicker: 'CH 02 · Creativo',
      label: 'Conocer HorneroOS Studio',
      note: 'Especializaciones de audio, video, diseño y 3D construidas sobre esta misma base.',
    },
    {
      href: '/gaming',
      kicker: 'CH 03 · Juego',
      label: 'Conocer HorneroOS Gaming',
      note: 'Kernels multi-proveedor, perfiles SCX, app-games.slice y lanzadores a elección.',
    },
  ],
};

export type Messages = typeof es;

const en: Messages = {
  desktopLaBaseDeHorneroos: 'Desktop: the HorneroOS base | HorneroOS',
  horneroosDesktopConElEstado:
    'HorneroOS Desktop with the status of each feature (layouts, themes, modes, Chromatic and PluginKit) taken from the project ledger.',
  horneroosDesktopEsLaEdicion:
    'HorneroOS Desktop is the base edition: a Wayland desktop on Arch with Hyprland, its own shell, layouts, themes and extensions, made for working long hours without getting in the way.',
  edicionDesktop: 'Desktop edition',
  laBaseDeLasTres: 'The base of all three',
  tuEscritorioATuManera: 'Your desktop, your way',
  desktopEsElEscritorioSobre:
    'Desktop is the desktop that Studio and Gaming build on: its own shell on Quickshell, a launcher, a Dashboard, a Control Center and a Wayland compositor. Everything you see has a setting, with a preview and a way back.',
  descargaLaIsoActual: 'Download the current ISO',
  probarHorneroOS: 'Try without installing',
  verElShowroom: 'See the showroom',
  elEscritorioTrabajando: 'The desktop at work',
  ajustesDelEscritorio: 'Desktop settings',
  horneroosTraeValoresPorDefecto:
    'HorneroOS ships defaults for the desktop and every setting in this list can be changed. Each lever shows its status from the project ledger: what is released, what is released as packages, and what is on main.',
  unDiaDeTrabajoCon: 'A working day, from the keyboard',
  losAtajosDeLaConfiguracion:
    'The default Hyprland configuration’s shortcuts. They can vary with your version and configuration.',
  todosLosAtajos: 'All shortcuts',
  cambiaLaFormaNoEl: 'Change the shape, not the system',
  elSelectorDeLayoutsReordena:
    `The layout picker rearranges bars and rails without touching your applications or theme. In addition, starting with HorneroOS v0.3.0 (and in the current hornero-shell ${pins.packageVersions.shell} AUR package), the workspace indicator offers 5 selectable Workspace Faces (Plate, Morph, Trace, Cockpit, and Minimal) in Control Center.`,
  compositores: 'Compositors',
  matrizCompositores:
    'Public support guarantees are strictly limited to Hyprland (default, Supported) and Niri (Supported, capability-bounded). MangoWC, Sway, Scroll, MiracleWM, and labwc are Experimental / unverified in live sessions.',
  capacidades: 'Capabilities',
  sinCapacidades: 'Experimental / unverified in live sessions.',
  experimentalCompositor: 'Experimental · unverified in live sessions (not publicly guaranteed).',
  matrizValidacion: 'QA validation archive (/validation/)',
  matrizJson: 'Matrix as JSON',
  elegirOResolverProblemasCon: 'Choose or troubleshoot a compositor',
  yDespuesStudioOGaming: 'And then Studio or Gaming',
  studioYGamingSonDesktop:
    'Studio and Gaming are Desktop with a craft: you choose them when installing from the same ISO.',
  todasLasEdiciones: 'All editions',
  defaultCompositor: 'Default compositor (Supported).',
  niriCompositor: 'Supported alternative Wayland compositor (capability-bounded).',
  systemIntegrationTitle: 'Native clipboard, Polkit, and workstation defaults',
  systemIntegrationLead:
    'The shell and base configuration handle everyday workstation workflows without legacy third-party daemons or manual tuning.',
  systemIntegrationItems: [
    {
      title: 'Hornero Clipboard',
      text: '100% native Signal Bezel clipboard manager with text, PNG image previews, colour swatches, links, persistent pinning, and privacy pause, replacing CopyQ. The launcher also evaluates inline math.',
    },
    {
      title: 'Native Polkit',
      text: 'Privilege authentication prompts built directly into the shell (with automatic fallback when the shell is not running) and agent-ancestry attribution.',
    },
    {
      title: 'Workstation defaults & maintenance',
      text: 'Measured sysctl and systemd-oomd tuning, real-time scheduling (rtkit), Gaming VRR/tearing support, Studio USB audio defaults, full desktop dependency ownership in hornero-config, plus horneroctl update and horneroctl doctor --all --fix.',
    },
  ],
  perfTitle: 'Performance Platform, Kernel Manager & workstation slices',
  perfLead:
    'horneroctl and Control Center unify multi-provider kernels, 7 live sched-ext/SCX performance profiles, and systemd resource slices for mixed workloads (coding agents, builds, containers, audio, and games).',
  perfItems: [
    {
      title: 'Multi-provider kernel architecture',
      text: 'Official Arch Linux kernels (linux, linux-lts, linux-zen, linux-hardened) remain first-class. Optional 3-level CachyOS integration (Level 1 kernels/modules/EAC, Level 2 scx-scheds/scx-tools, Level 3 explicit opt-in ISA userspace) keeps SigLevel intact, checks NVIDIA/DKMS ABI coherence, and refuses to remove the running or last bootable kernel.',
      command: 'horneroctl kernel recommend && horneroctl repo status',
    },
    {
      title: '7 live sched-ext / SCX profiles',
      text: 'balanced (EEVDF), performance (scx_bpfland), development (scx_rusty), studio (scx_lavd), gaming (scx_lavd), competitive-gaming (scx_flash), and battery (scx_cosmos). Separates runtime scx_loader changes from reboot-required kernel switches, enforces single-scheduler exclusivity (blocking auto-cpufreq), and falls back to EEVDF in one command.',
      command: 'horneroctl perf list && horneroctl perf status',
    },
    {
      title: 'Systemd slices for mixed workloads',
      text: 'app-agents.slice (CPUWeight=50, MemoryHigh=60%) and app-models.slice (CPUWeight=20, MemoryHigh=50%) bound coding agents and local models, while app-studio.slice (CPUWeight=150) and app-games.slice (CPUWeight=200) protect interactive creative and gaming sessions.',
      command: 'systemctl status app-agents.slice app-models.slice app-games.slice',
    },
  ],
  copyLabel: 'Copy',
  copiedLabel: 'Copied',
  copyAria: 'Copy command to clipboard',
  nextSteps: [
    {
      href: '/nests',
      kicker: 'Personalization',
      label: 'Visual Personalities & Nests',
      note: 'Pick a curated starter setup (Cozy, Signal, Kawaii, Quiet, Neo, or Arcade) in one command.',
    },
    {
      href: '/studio',
      kicker: 'CH 02 · Creative',
      label: 'Explore HorneroOS Studio',
      note: 'Audio, video, design, and 3D specializations layered on top of this same desktop.',
    },
    {
      href: '/gaming',
      kicker: 'CH 03 · Gaming',
      label: 'Explore HorneroOS Gaming',
      note: 'Multi-provider kernels, SCX profiles, app-games.slice, and opt-in launchers.',
    },
  ],
};

export const messages: Record<Locale, Messages> = { es, en };
