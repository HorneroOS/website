// Message catalog for SearchPage.astro — extracted by scripts/i18n-codemod.mjs.
// Spanish is the source shape; every other locale must satisfy it exactly
// (Record<Locale, Messages>), so adding a locale is a compile-time checklist.
import type { Locale } from '../ui';

const es = {
  plateLabel: 'Índice local',
  plateMeta: 'Pagefind · en tu navegador',
  buscarHorneroos: 'Buscar | HorneroOS',
  buscaEnElSitioDe: 'Buscá en el sitio de HorneroOS y en la documentación.',
  buscar: 'Buscar',
  buscaEnEsteSitioY:
    'Buscá en este sitio y en la documentación. El índice se construye con el sitio y corre en tu navegador: nada de lo que escribas sale de esta página.',
  buscarEnHorneroos: 'Buscar en HorneroOS',
  buscaTemasLayoutsComandosY: 'Buscá temas, layouts, comandos y documentación.',
  laBusquedaNecesitaJavascriptExplora: 'La búsqueda necesita JavaScript. Explorá la ',
  documentacion: 'documentación',
  enSuLugar: ' en su lugar.',
  topicsLabel: 'Temas populares',
  topicsAria: 'Búsquedas rápidas sugeridas',
  topics: [
    { label: 'horneroctl', query: 'horneroctl' },
    { label: 'Hyprland', query: 'Hyprland' },
    { label: 'Chromatic', query: 'Chromatic' },
    { label: 'Instalar', query: 'Instalar' },
    { label: 'Studio', query: 'Studio' },
    { label: 'Gaming', query: 'Gaming' },
    { label: 'Nests', query: 'Nests' },
  ],
  nextSteps: [
    {
      href: '/docs/',
      kicker: 'Manual',
      label: 'Documentación completa',
      note: 'Guías paso a paso por área, hardware, troubleshooting y arquitectura.',
    },
    {
      href: '/apps',
      kicker: 'Catálogo',
      label: 'Hornero Apps',
      note: 'Aplicaciones verificadas con procedencia explícita por backend y perfiles.',
    },
    {
      href: '/nests',
      kicker: 'Presets',
      label: 'Personalidades y Nests',
      note: 'Aplicá un escritorio completo en un comando con horneroctl nest apply.',
    },
  ],
};

export type Messages = typeof es;

const en: Messages = {
  plateLabel: 'Local index',
  plateMeta: 'Pagefind · in your browser',
  buscarHorneroos: 'Search | HorneroOS',
  buscaEnElSitioDe: 'Search the HorneroOS site and documentation.',
  buscar: 'Search',
  buscaEnEsteSitioY:
    'Searches this site and the documentation. The index is built with the site and runs in your browser: nothing you type leaves this page.',
  buscarEnHorneroos: 'Search HorneroOS',
  buscaTemasLayoutsComandosY: 'Search themes, layouts, commands, and documentation.',
  laBusquedaNecesitaJavascriptExplora: 'Search needs JavaScript. Browse the ',
  documentacion: 'documentation',
  enSuLugar: ' instead.',
  topicsLabel: 'Quick topics',
  topicsAria: 'Suggested quick search topics',
  topics: [
    { label: 'horneroctl', query: 'horneroctl' },
    { label: 'Hyprland', query: 'Hyprland' },
    { label: 'Chromatic', query: 'Chromatic' },
    { label: 'Install', query: 'Install' },
    { label: 'Studio', query: 'Studio' },
    { label: 'Gaming', query: 'Gaming' },
    { label: 'Nests', query: 'Nests' },
  ],
  nextSteps: [
    {
      href: '/docs/',
      kicker: 'Handbook',
      label: 'Full documentation',
      note: 'Guides by area, hardware notes, troubleshooting, and architecture.',
    },
    {
      href: '/apps',
      kicker: 'Catalogue',
      label: 'Hornero Apps',
      note: 'Verified applications with explicit backend provenance and role profiles.',
    },
    {
      href: '/nests',
      kicker: 'Presets',
      label: 'Personalities & Nests',
      note: 'Apply a complete desktop look in one command via horneroctl nest apply.',
    },
  ],
};

export const messages: Record<Locale, Messages> = { es, en };
