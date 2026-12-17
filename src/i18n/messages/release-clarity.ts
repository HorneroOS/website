// Message catalog for ReleaseClarity.astro (used on /install/, /install/arch/, and /try/).
import type { Locale } from '../ui';
import pins from '../../data/product/pins.json';

const pkgSummary = `Shell ${pins.packageVersions.shell} · Config ${pins.packageVersions.config} · horneroctl ${pins.packageVersions.horneroctl}`;

const es = {
  eyebrow: 'Versiones y canales',
  title: 'Qué descargás y qué actualizás hoy',
  cards: [
    {
      tag: 'Imagen instalable vigente',
      name: 'HorneroOS v0.3.0',
      summary:
        'ISO Live/Instalador firmada para x86_64 (3.2 GB, con instalador y perfil base) y QCOW2 Desktop preinstalado (2.0 GB), recomendada para instalación limpia o prueba en VM.',
    },
    {
      tag: 'Paquetes de escritorio vía AUR',
      name: pkgSummary,
      summary:
        'Paquetes actuales del escritorio disponibles en el AUR (Personalidades Visuales, Hornero Nests y correcciones). Instalalos sobre Arch Linux o actualizá con yay -Syu.',
    },
    {
      tag: 'Siguiente ciclo',
      name: 'Rama main y actualizaciones continuas',
      summary:
        'HorneroOS v0.3.0 es la imagen ISO/QCOW2 firmada vigente; las mejoras incrementales llegan primero como paquetes al AUR antes de la próxima imagen.',
    },
  ],
  compositorNote:
    'Compositores garantizados: Hyprland (por defecto, Soportado) y Niri (Soportado, capacidades acotadas). MangoWC, Sway, Scroll, MiracleWM y labwc figuran como experimentales sin verificar en sesión viva.',
  compositorLink: 'Ver matriz y límites de validación',
};

export type Messages = typeof es;

const en: Messages = {
  eyebrow: 'Releases & channels',
  title: 'What you download vs. what you update today',
  cards: [
    {
      tag: 'Current installable image',
      name: 'HorneroOS v0.3.0',
      summary:
        'Signed x86_64 Live/Installer ISO (3.2 GB) and preinstalled Desktop QCOW2 (2.0 GB), best for bare-metal installs or local VM evaluation.',
    },
    {
      tag: 'Current desktop packages via AUR',
      name: pkgSummary,
      summary:
        'Latest desktop release on the AUR (Visual Personalities, Hornero Nests, and quality fixes). Install on existing Arch Linux or upgrade with yay -Syu.',
    },
    {
      tag: 'Next cycle',
      name: 'Main branch & rolling updates',
      summary:
        'HorneroOS v0.3.0 remains the signed installable ISO/QCOW2 image while incremental improvements land as AUR packages between ISO builds.',
    },
  ],
  compositorNote:
    'Guaranteed compositors: Hyprland (default, Supported) and Niri (Supported, capability-bounded). MangoWC, Sway, Scroll, MiracleWM, and labwc are Experimental / unverified in live sessions.',
  compositorLink: 'See validation matrix & limits',
};

export const messages: Record<Locale, Messages> = { es, en };
