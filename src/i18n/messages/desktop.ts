// Message catalog for DesktopPage.astro — extracted by scripts/i18n-codemod.mjs.
// Spanish is the source shape; every other locale must satisfy it exactly
// (Record<Locale, Messages>), so adding a locale is a compile-time checklist.
import type { Locale } from '../ui';

const es = {
  desktopLaBaseDeHorneroos: 'Desktop: la base de HorneroOS | HorneroOS',
  horneroosDesktopConElEstado:
    'HorneroOS Desktop con el estado de cada función (layouts, temas, modos, Chromatic y PluginKit) tomado del registro del proyecto.',
  horneroosDesktopEsLaEdicion:
    'HorneroOS Desktop es la edición base: un escritorio Wayland sobre Arch con Hyprland, shell propio, layouts, temas y extensiones, pensado para trabajar horas sin estorbar.',
  edicionDesktop: 'Edición Desktop',
  laBaseDeLasTres: 'La base de las tres',
  tuEscritorioATuManera: 'Tu escritorio, a tu manera.',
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
    'El selector de layouts reordena barras y rieles sin tocar tus aplicaciones ni tu tema. Además, en la candidata v0.2.1 (hornero-shell 2.0.0 en AUR), el indicador de espacios de trabajo ofrece 5 caras seleccionables (Plate, Morph, Trace, Cockpit y Minimal) en el Centro de control.',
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
      text: 'Gestor de portapapeles 100 % nativo en Signal Bezel con texto, vistas previas de imágenes PNG, muestras de color, enlaces, fijado persistente y pausa de privacidad — reemplaza a CopyQ. El launcher también resuelve matemática en línea.',
    },
    {
      title: 'Polkit nativo',
      text: 'Prompts de autenticación integrados directamente en la shell (con respaldo automático cuando la shell no corre) y trazabilidad de ancestría para agentes.',
    },
    {
      title: 'Defaults de workstation y mantenimiento',
      text: 'Tunings base de sysctl y systemd-oomd, prioridad en tiempo real (rtkit), VRR/tearing en Gaming, USB audio en Studio, además de horneroctl update y horneroctl doctor --all --fix.',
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
  tuEscritorioATuManera: 'Your desktop, your way.',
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
    'The layout picker rearranges bars and rails without touching your applications or theme. In addition, in the v0.2.1 candidate (hornero-shell 2.0.0 on AUR), the workspace indicator offers 5 selectable Workspace Faces (Plate, Morph, Trace, Cockpit, and Minimal) in Control Center.',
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
      text: '100% native Signal Bezel clipboard manager with text, PNG image previews, colour swatches, links, persistent pinning, and privacy pause — replacing CopyQ. The launcher also evaluates inline math.',
    },
    {
      title: 'Native Polkit',
      text: 'Privilege authentication prompts built directly into the shell (with automatic fallback when the shell is not running) and agent-ancestry attribution.',
    },
    {
      title: 'Workstation defaults & maintenance',
      text: 'Baseline sysctl and systemd-oomd tuning, real-time scheduling (rtkit), Gaming VRR/tearing support, Studio USB audio defaults, plus horneroctl update and horneroctl doctor --all --fix.',
    },
  ],
};

export const messages: Record<Locale, Messages> = { es, en };
