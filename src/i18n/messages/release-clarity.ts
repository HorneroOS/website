// Message catalog for ReleaseClarity.astro (used on /install/, /install/arch/, and /try/).
import type { Locale } from '../ui';

const es = {
  eyebrow: 'Versiones y canales',
  title: 'Qué descargás y qué actualizás hoy',
  cards: [
    {
      tag: 'Imagen instalable vigente',
      name: 'HorneroOS v0.2.0',
      summary:
        'ISO Live/Instalador firmada para x86_64 (7.0 GB, repo offline de 1.107 paquetes) y QCOW2 Desktop preinstalado (2.0 GB) — recomendada para instalación limpia o prueba en VM.',
    },
    {
      tag: 'Paquetes de escritorio vía AUR',
      name: 'Shell 2.0.0 · Config 0.12.0 · horneroctl 0.2.10',
      summary:
        'Últimos paquetes del escritorio disponibles en el AUR (Personalidades Visuales, Hornero Nests y correcciones). Instalalos sobre Arch Linux o actualizá una ISO instalada con yay -Syu.',
    },
    {
      tag: 'Composición candidata',
      name: 'v0.2.1 (en preparación)',
      summary:
        'Próximo manifiesto consolidado de paquetes en preparación; v0.2.0 sigue siendo la imagen ISO/QCOW2 firmada vigente mientras se prepara esta composición.',
    },
  ],
  compositorNote:
    'Compositores garantizados: Hyprland (por defecto, Soportado) y Niri (Soportado, capacidades acotadas). MangoWC, Sway, Scroll, MiracleWM y labwc figuran como experimentales sin verificar en sesión viva.',
  compositorLink: 'Ver matriz y límites en /validation/',
};

export type Messages = typeof es;

const en: Messages = {
  eyebrow: 'Releases & channels',
  title: 'What you download vs. what you update today',
  cards: [
    {
      tag: 'Current installable image',
      name: 'HorneroOS v0.2.0',
      summary:
        'Signed x86_64 Live/Installer ISO (7.0 GB, 1,107-package offline repo) and preinstalled Desktop QCOW2 (2.0 GB) — best for bare-metal installs or local VM evaluation.',
    },
    {
      tag: 'Current desktop packages via AUR',
      name: 'Shell 2.0.0 · Config 0.12.0 · horneroctl 0.2.10',
      summary:
        'Latest desktop release on the AUR (Visual Personalities, Hornero Nests, and quality fixes). Install on existing Arch Linux or upgrade an installed ISO system with yay -Syu.',
    },
    {
      tag: 'Candidate composition',
      name: 'v0.2.1 (in preparation)',
      summary:
        'Next consolidated package manifest in preparation; v0.2.0 remains the signed installable ISO/QCOW2 image while this package candidate is finalized.',
    },
  ],
  compositorNote:
    'Guaranteed compositors: Hyprland (default, Supported) and Niri (Supported, capability-bounded). MangoWC, Sway, Scroll, MiracleWM, and labwc are Experimental / unverified in live sessions.',
  compositorLink: 'See matrix & limits on /en/validation/',
};

export const messages: Record<Locale, Messages> = { es, en };
