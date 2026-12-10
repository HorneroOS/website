import type { Locale } from '../ui';
import { packageVersions } from '../../data/product';

const shellVersion = packageVersions.shell;

export interface PersonalityCard {
  id: 'cozy' | 'kawaii' | 'signal' | 'quiet' | 'neo' | 'arcade';
  name: string;
  tagline: string;
  nest: string;
  swatches: [string, string, string, string];
  workstationLabel: string;
  greetingLabel: string;
  companion: boolean;
}

export interface PersonalityExplorerCopy {
  eyebrow: string;
  eyebrowSub: string;
  title: string;
  lede: string;
  date: string;
  playlist: string;
  nestsCta: string;
  copyLabel: string;
  copiedLabel: string;
  copyAria: string;
  note: string;
  personalities: PersonalityCard[];
}

const es = {
  eyebrow: 'Personalidades visuales',
  eyebrowSub: `Shell ${shellVersion} · 6 estilos nativos`,
  title: 'Un escritorio. Muchas personalidades.',
  lede: 'Cambiá el carácter del escritorio sin perder tus atajos ni tu layout: geometría, tipografía, medidores, bordes y companion cambian juntos en vivo.',
  date: 'Miércoles, 2 dic',
  playlist: 'Playlist de la tarde',
  nestsCta: 'Explorar Hornero Nests',
  copyLabel: 'Copiar',
  copiedLabel: 'Copiado',
  copyAria: 'Copiar comando de personalidad al portapapeles',
  note: 'Vista interactiva de los tokens reales de VisualTokens.qml; al lado y debajo ves las capturas reales de Hornero Shell.',
  personalities: [
    {
      id: 'cozy',
      name: 'Cozy',
      tagline: 'Cálido y acogedor (por defecto)',
      nest: 'cozy-desktop',
      swatches: ['#2b221e', '#46372f', '#d99b6c', '#a3b88c'],
      workstationLabel: 'Tu estación',
      greetingLabel: 'Buenas tardes',
      companion: true,
    },
    {
      id: 'kawaii',
      name: 'Kawaii',
      tagline: 'Pastel suave y expresivo',
      nest: 'kawaii-desktop',
      swatches: ['#f5edf7', '#fff7fb', '#e284b3', '#b39ddb'],
      workstationLabel: '✦ Estación',
      greetingLabel: '✦ Buenas tardes',
      companion: true,
    },
    {
      id: 'signal',
      name: 'Signal',
      tagline: 'Instrumentación retrofuturista',
      nest: 'signal-night',
      swatches: ['#101820', '#182430', '#e3a04b', '#69b4d4'],
      workstationLabel: '01 · WORKSTATION',
      greetingLabel: '02 · CONSOLE',
      companion: true,
    },
    {
      id: 'quiet',
      name: 'Quiet',
      tagline: 'Editorial sobrio y sin ruido',
      nest: 'professional-light',
      swatches: ['#eef1f5', '#ffffff', '#4a7095', '#7c8ea3'],
      workstationLabel: 'Estación',
      greetingLabel: 'Buenas tardes',
      companion: false,
    },
    {
      id: 'neo',
      name: 'Neo',
      tagline: 'Bisel cyber de alto filo',
      nest: 'signal-night',
      swatches: ['#0f1022', '#191b34', '#4ee1e8', '#e868b8'],
      workstationLabel: '01 · NODE',
      greetingLabel: '02 · LINK',
      companion: false,
    },
    {
      id: 'arcade',
      name: 'Arcade',
      tagline: 'Bordes pixel y ritmo táctil',
      nest: 'gaming',
      swatches: ['#1b1e2e', '#262b42', '#f2c15a', '#7fd4b3'],
      workstationLabel: '01 · HUD',
      greetingLabel: '02 · PLAY',
      companion: true,
    },
  ],
};

const en: typeof es = {
  eyebrow: 'Visual Personalities',
  eyebrowSub: `Shell ${shellVersion} · 6 native styles`,
  title: 'One desktop. Many personalities.',
  lede: 'Shift the entire desktop mood without rebuilding your workflow — corner geometry, typography, meters, borders, and companion presence adapt together.',
  date: 'Wednesday, 2 Dec',
  playlist: 'Evening playlist',
  nestsCta: 'Explore Hornero Nests',
  copyLabel: 'Copy',
  copiedLabel: 'Copied',
  copyAria: 'Copy personality command to clipboard',
  note: 'Interactive preview driven by VisualTokens.qml rules; real Hornero Shell captures follow right below.',
  personalities: [
    {
      id: 'cozy',
      name: 'Cozy',
      tagline: 'Warm and welcoming (default)',
      nest: 'cozy-desktop',
      swatches: ['#2b221e', '#46372f', '#d99b6c', '#a3b88c'],
      workstationLabel: 'Your workstation',
      greetingLabel: 'Good evening',
      companion: true,
    },
    {
      id: 'kawaii',
      name: 'Kawaii',
      tagline: 'Soft pastel and playful',
      nest: 'kawaii-desktop',
      swatches: ['#f5edf7', '#fff7fb', '#e284b3', '#b39ddb'],
      workstationLabel: '✦ Workstation',
      greetingLabel: '✦ Good evening',
      companion: true,
    },
    {
      id: 'signal',
      name: 'Signal',
      tagline: 'Retrofuturistic instrumentation',
      nest: 'signal-night',
      swatches: ['#101820', '#182430', '#e3a04b', '#69b4d4'],
      workstationLabel: '01 · WORKSTATION',
      greetingLabel: '02 · CONSOLE',
      companion: true,
    },
    {
      id: 'quiet',
      name: 'Quiet',
      tagline: 'Calm editorial clarity',
      nest: 'professional-light',
      swatches: ['#eef1f5', '#ffffff', '#4a7095', '#7c8ea3'],
      workstationLabel: 'Workstation',
      greetingLabel: 'Good evening',
      companion: false,
    },
    {
      id: 'neo',
      name: 'Neo',
      tagline: 'Sharp cyber bezel',
      nest: 'signal-night',
      swatches: ['#0f1022', '#191b34', '#4ee1e8', '#e868b8'],
      workstationLabel: '01 · NODE',
      greetingLabel: '02 · LINK',
      companion: false,
    },
    {
      id: 'arcade',
      name: 'Arcade',
      tagline: 'Crisp pixel edges & HUD cadence',
      nest: 'gaming',
      swatches: ['#1b1e2e', '#262b42', '#f2c15a', '#7fd4b3'],
      workstationLabel: '01 · HUD',
      greetingLabel: '02 · PLAY',
      companion: true,
    },
  ],
};

export const messages: Record<Locale, typeof es> = { es, en };
