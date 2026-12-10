// Message catalog for ShowroomPage.astro — curated Shell 2.0.0 Visual Personalities showcase.
import type { Locale } from '../ui';

const es = {
  tarjetaDeMarcaDeHorneroos: 'Tarjeta de marca de HorneroOS para el showroom Shell 2.0.0.',
  elShowroomDeHorneroosCapturas: (v0: string | number | null | undefined): string =>
    `Showroom de Hornero Shell 2.0.0: 6 composiciones de Personalidades Visuales (${v0} piezas entre capturas 1920×1080 y clips de movimiento).`,
  capturasSeleccionadas: 'Shell 2.0.0 · Personalidades Visuales',
  enPublico: '6 composiciones',
  heroTitle: 'Showroom: seis formas de sentir el escritorio.',
  unaSeleccionCuradaDeCapturas: (v0: string | number | null | undefined): string =>
    `Cada composición combina personalidad visual, tema, layout, modo de experiencia y cara de workspaces sobre Hornero Shell 2.0.0 (${v0} capturas y clips en 1920×1080).`,
  aplicarComoNest: 'Aplicá cualquiera en un comando con Hornero Nests',
  verArchivoQa: 'Evidencia QA y archivo histórico (/validation/)',
  losFondosConLicencia: 'Fondos con licencia',
  gruposDelShowroom: 'Composiciones del Showroom',
  capturas: 'piezas',
  aplicarEsteNest: 'Aplicar este Nest',
  nextSteps: [
    {
      href: '/nests',
      kicker: 'Preset en un comando',
      label: 'Hornero Nests',
      note: 'Aplicá cualquiera de estas 6 composiciones con horneroctl nest apply.',
    },
    {
      href: '/themes',
      kicker: 'Paletas y modos',
      label: 'Temas y Hornero Originals',
      note: 'Explorá los 25 temas coordinados y el inspector de roles Signal.',
    },
    {
      href: '/validation/',
      kicker: 'Evidencia QA',
      label: 'Archivo de validación QA',
      note: 'Consultá la matriz de compositores y el inventario de capturas archivadas.',
    },
  ],
};

export type Messages = typeof es;

const en: Messages = {
  tarjetaDeMarcaDeHorneroos: 'HorneroOS brand card for the Shell 2.0.0 showcase showroom.',
  elShowroomDeHorneroosCapturas: (v0: string | number | null | undefined): string =>
    `Hornero Shell 2.0.0 Showroom: 6 Visual Personalities compositions (${v0} curated 1920×1080 stills and motion clips).`,
  capturasSeleccionadas: 'Shell 2.0.0 · Visual Personalities',
  enPublico: '6 compositions',
  heroTitle: 'Showroom: six ways to make the desktop yours.',
  unaSeleccionCuradaDeCapturas: (v0: string | number | null | undefined): string =>
    `Each composition pairs a Visual Personality, theme, layout, experience mode, and workspace face on Hornero Shell 2.0.0 (${v0} verified 1920×1080 stills and clips).`,
  aplicarComoNest: 'Apply any look in one command with Hornero Nests',
  verArchivoQa: 'QA evidence & legacy archive (/validation/)',
  losFondosConLicencia: 'Licensed wallpapers',
  gruposDelShowroom: 'Showroom compositions',
  capturas: 'items',
  aplicarEsteNest: 'Apply this Nest',
  nextSteps: [
    {
      href: '/nests',
      kicker: 'One-command presets',
      label: 'Hornero Nests',
      note: 'Apply any of these 6 compositions directly via horneroctl nest apply.',
    },
    {
      href: '/themes',
      kicker: 'Palettes & modes',
      label: 'Themes & Hornero Originals',
      note: 'Browse all 25 coordinated themes and the Signal semantic palette study.',
    },
    {
      href: '/validation/',
      kicker: 'QA evidence',
      label: 'QA Validation Archive',
      note: 'Review the compositor support matrix and archived capture provenance.',
    },
  ],
};

export const messages: Record<Locale, Messages> = { es, en };
