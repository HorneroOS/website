// Message catalog for NotFoundPage.astro — extracted by scripts/i18n-codemod.mjs.
// Spanish is the source shape; every other locale must satisfy it exactly
// (Record<Locale, Messages>), so adding a locale is a compile-time checklist.
import type { Locale } from '../ui';

const es = {
  plateLabel: 'Señal no encontrada',
  paginaNoEncontradaHorneroos: 'Página no encontrada | HorneroOS',
  estaPaginaNoExiste: 'Esta página no existe.',
  paginaNoEncontrada: 'Página no encontrada',
  noHayNingunaPaginaEn: 'No hay ninguna página en esta dirección. Probá con una de estas:',
  inicio: 'Inicio',
  inicioDesc: 'Volver a la portada de HorneroOS',
  docs: 'Documentación',
  docsDesc: 'Manual de usuario, guías de instalación y arquitectura',
  instalar: 'Descargar ISO',
  instalarDesc: 'ISO x86_64 firmada, verificación SHA-256 y guía Arch',
  buscar: 'Buscar',
  buscarDesc: 'Buscá comandos, temas, layouts y documentación local',
};

export type Messages = typeof es;

const en: Messages = {
  plateLabel: 'Signal not found',
  paginaNoEncontradaHorneroos: 'Page not found | HorneroOS',
  estaPaginaNoExiste: 'This page does not exist.',
  paginaNoEncontrada: 'Page not found',
  noHayNingunaPaginaEn: 'There is no page at this address. Try one of these:',
  inicio: 'Home',
  inicioDesc: 'Return to the HorneroOS front page',
  docs: 'Documentation',
  docsDesc: 'User handbook, installation guides, and architecture',
  instalar: 'Download ISO',
  instalarDesc: 'Signed x86_64 ISO, SHA-256 verification, and Arch guide',
  buscar: 'Search',
  buscarDesc: 'Search commands, themes, layouts, and local docs',
};

export const messages: Record<Locale, Messages> = { es, en };
