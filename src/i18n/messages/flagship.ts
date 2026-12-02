import type { Locale } from '../ui';
const es = {
  matrixTitle: 'Matriz interactiva: 5 modos × 4 perfiles',
  matrixLede: 'Elegí un modo y leé sus cuatro perfiles (movimiento, barra, escritorio y layout preferido). Es un esquema de navegador, no una captura.',
  profileMotion: 'Movimiento', profileBar: 'Barra', profileDesktop: 'Escritorio', profileLayout: 'Layout preferido',
  matrixReadout: (n: string, mo: string, b: string, d: string, l: string) => `${n}: movimiento ${mo}, barra ${b}, escritorio ${d}, layout ${l}.`,
  gateTitle: 'Gate OKLab interactivo: semilla → roles',
  gateLede: 'Elegí una semilla de los temas reales del catálogo o un color propio. El navegador convierte a OKLab y calcula el contraste WCAG de verdad; ningún rol se presenta como aprobado si no pasa.',
  gateSeed: 'Color semilla', gatePreset: 'Semillas del catálogo', gateRoles: 'Roles derivados', gateContrast: 'Contraste', gatePass: 'Pasa AA', gateFail: 'No pasa',
  gateNote: 'Demo de navegador con cálculo real (OKLab + luminancia WCAG). No es una captura del escritorio.',
  wallTitle: 'Fondos: carrusel diagonal 45° y reveals GPU',
  wallLede: 'Carrusel en paralelogramo diagonal de 45° con los fondos reales del catálogo y explorador de reveals. Demo de navegador, no captura: los modos reales son circular, diagonal, aperture, crossfade y scanline.',
  wallPrev: 'Anterior', wallNext: 'Siguiente', wallPlay: 'Reproducir reveal', wallPause: 'Pausar', wallMode: 'Modo de reveal', wallProgress: 'Progreso del reveal',
  wallNote: 'La animación corre solo si está visible y en reproducción; con movimiento reducido queda estática. Costo en reposo: cero.',
  navTitle: 'Recorrido flagship Living Desktop', navLede: 'Las seis superficies insignia, con datos del catálogo de producto.',
  navItems: {
    desktopLabel: 'Desktop', desktopNote: (l: number, th: number) => `${l} layouts · ${th} temas`,
    modesLabel: 'Modos', modesNote: '5 modos × 4 perfiles',
    chromaticLabel: 'Chromatic', chromaticNote: 'semilla OKLab → roles',
    wallpapersLabel: 'Fondos', wallpapersNote: (w: number) => `${w} fotografías · 5 reveals`,
    welcomeLabel: 'Welcome', welcomeNote: 'Recorrido inicial',
    companionLabel: 'Javi / Companion', companionNote: (e: number) => `${e} extensiones`,
  },
};
export type Messages = typeof es;
const en: Messages = {
  matrixTitle: 'Interactive matrix: 5 modes × 4 profiles',
  matrixLede: 'Pick a mode and read its four profiles (motion, bar, desktop and preferred layout). This is a browser schematic, not a screenshot.',
  profileMotion: 'Motion', profileBar: 'Bar', profileDesktop: 'Desktop', profileLayout: 'Preferred layout',
  matrixReadout: (n: string, mo: string, b: string, d: string, l: string) => `${n}: motion ${mo}, bar ${b}, desktop ${d}, layout ${l}.`,
  gateTitle: 'Interactive OKLab gate: seed → roles',
  gateLede: 'Pick a seed from the real catalogue themes or your own colour. The browser converts to OKLab and computes real WCAG contrast; no role is shown as passing unless it passes.',
  gateSeed: 'Seed colour', gatePreset: 'Catalogue seeds', gateRoles: 'Derived roles', gateContrast: 'Contrast', gatePass: 'Passes AA', gateFail: 'Fails',
  gateNote: 'Browser demo with real computation (OKLab + WCAG luminance). It is not a desktop screenshot.',
  wallTitle: 'Wallpapers: 45° diagonal carousel & GPU reveals',
  wallLede: 'A 45° diagonal parallelogram carousel with the real catalogue wallpapers plus a reveal explorer. Browser demo, not a screenshot: the real modes are circular, diagonal, aperture, crossfade and scanline.',
  wallPrev: 'Previous', wallNext: 'Next', wallPlay: 'Play reveal', wallPause: 'Pause', wallMode: 'Reveal mode', wallProgress: 'Reveal progress',
  wallNote: 'Animation runs only while visible and playing; with reduced motion it stays static. Idle cost: zero.',
  navTitle: 'Flagship Living Desktop tour', navLede: 'The six flagship surfaces, with product catalogue data.',
  navItems: {
    desktopLabel: 'Desktop', desktopNote: (l: number, th: number) => `${l} layouts · ${th} themes`,
    modesLabel: 'Modes', modesNote: '5 modes × 4 profiles',
    chromaticLabel: 'Chromatic', chromaticNote: 'OKLab seed → roles',
    wallpapersLabel: 'Wallpapers', wallpapersNote: (w: number) => `${w} photographs · 5 reveals`,
    welcomeLabel: 'Welcome', welcomeNote: 'First-run tour',
    companionLabel: 'Javi / Companion', companionNote: (e: number) => `${e} extensions`,
  },
};
export const messages: Record<Locale, Messages> = { es, en };
