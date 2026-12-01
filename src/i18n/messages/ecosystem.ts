import type { Locale } from '../ui';
const es = {
  layoutTitle: 'Explorador de layouts: topología en vivo',
  layoutLede: 'Elegí un layout del catálogo y leé su topología de barras. Es un esquema del navegador, no una captura del escritorio.',
  layoutSchematic: 'Esquema, no captura',
  layoutReadout: (n: string, bars: string) => `${n}: ${bars}.`,
  layoutBars: 'barras',
  themeTitle: 'Explorador de temas: roles Signal en vivo',
  themeLede: 'Elegí un tema del catálogo y leé sus seis roles de paleta reales. Es un estudio de color del navegador, no una captura.',
  themeStudy: 'Estudio de color, no captura',
  themeMode: 'Modo', themeOfficial: 'Oficial', themeYes: 'sí', themeNo: 'no',
  themeReadout: (n: string, mode: string) => `${n} · modo ${mode}.`,
  ecoTitle: 'Ecosistema HorneroOS',
  ecoLede: 'Las superficies del ecosistema, con conteos del catálogo de producto.',
};
export type Messages = typeof es;
const en: Messages = {
  layoutTitle: 'Layout explorer: live topology',
  layoutLede: 'Pick a catalogue layout and read its bar topology. This is a browser schematic, not a desktop screenshot.',
  layoutSchematic: 'Schematic, not a screenshot',
  layoutReadout: (n: string, bars: string) => `${n}: ${bars}.`,
  layoutBars: 'bars',
  themeTitle: 'Theme explorer: live Signal roles',
  themeLede: 'Pick a catalogue theme and read its six real palette roles. This is a browser colour study, not a screenshot.',
  themeStudy: 'Colour study, not a screenshot',
  themeMode: 'Mode', themeOfficial: 'Official', themeYes: 'yes', themeNo: 'no',
  themeReadout: (n: string, mode: string) => `${n} · ${mode} mode.`,
  ecoTitle: 'HorneroOS ecosystem',
  ecoLede: 'The ecosystem surfaces, with product catalogue counts.',
};
export const messages: Record<Locale, Messages> = { es, en };
