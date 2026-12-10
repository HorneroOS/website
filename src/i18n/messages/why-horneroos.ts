// Message catalog for WhyHorneroosPage.astro — extracted by scripts/i18n-codemod.mjs.
// Spanish is the source shape; every other locale must satisfy it exactly
// (Record<Locale, Messages>), so adding a locale is a compile-time checklist.
import type { Locale } from '../ui';

const es = {
  edicionesPorOficio: 'Ediciones por oficio',
  horneroosSeComponeAlInstalar:
    'HorneroOS se compone al instalar: Desktop para el trabajo diario, Studio para crear y Gaming para jugar, sobre la misma base y la misma ISO. Server y Agents están planificadas y todavía no tienen imagen.',
  verLasEdiciones: 'Ver las ediciones',
  horneroSignalModosYChromatic: 'Hornero Signal, modos y Chromatic opcional',
  elEscritorioTieneUnLenguaje:
    'El escritorio tiene un lenguaje visual propio (Signal Night y Day), cinco modos que cambian cómo se comporta sin tocar tu layout ni tu tema, y color dinámico opcional desde el fondo de pantalla. La idea del color dinámico viene de Caelestia (GPL-3.0) y la implementación es nueva; la página de Chromatic lo documenta.',
  verLosModos: 'Ver los modos',
  ajustesEnElCentroDe: 'Ajustes en el Centro de control',
  layoutsTemasExtensionesYEl:
    'Layouts, temas, extensiones, Hornero Clipboard (gestor nativo de portapapeles en Signal Bezel que reemplaza a CopyQ), Polkit nativo y el companion se ajustan desde el Centro de control y desde horneroctl (incluidos horneroctl update y doctor --all --fix sobre defaults de workstation en sysctl/oomd), con el estado de cada cosa salido del registro del proyecto. Cambiar archivos a mano sigue siendo posible, pero no hace falta para los ajustes del escritorio.',
  verElDesktop: 'Ver el Desktop',
  espanolRioplatenseEIngles: 'Español rioplatense e inglés',
  esteSitioSeEscribePrimero:
    'Este sitio se escribe primero en español rioplatense y después en inglés. La documentación técnica de /docs/ se escribe en inglés en HorneroOS/docs; las páginas en español lo avisan en vez de esconderlo.',
  leerLaDocumentacion: 'Leer la documentación',
  tarjetaDeHorneroosPorQue:
    'Tarjeta de HorneroOS: por qué HorneroOS, con el estado de sus ediciones desde el catálogo fijado.',
  porQueHorneroosHorneroos: 'Por qué HorneroOS | HorneroOS',
  queHaceHorneroosEnQue:
    'Qué hace HorneroOS, en qué estado está, cómo se compara con otros sistemas operativos y shells, y las preguntas frecuentes, con fuentes y fecha de verificación.',
  porQueHorneroos: 'Por qué HorneroOS',
  usoDiario: 'Uso diario',
  horneroosEsUnSistemaOperativo:
    'HorneroOS es un sistema operativo basado en Arch compuesto por oficio (Desktop, Studio y Gaming), con Hornero Shell propia, diseño Hornero Signal + OKLab Chromatic, sandbox de agentes (horneroctl agent run --sandbox con bubblewrap y ABAC) y validación en equipos físicos y KVM. Esta página explica qué hace hoy, qué limitaciones concretas tiene y cómo se diferencia de otros proyectos, con fuentes primarias verificables.',
  descargaLaIsoActual: 'Descargá la ISO actual',
  comparaLasEdiciones: 'Compará las ediciones',
  queHaceHorneroos: 'Qué hace HorneroOS',
  comparacionSistemasOperativosYShells: 'Comparación: sistemas operativos y shells',
  losProyectosDeEstaTabla:
    'Los proyectos de esta tabla no son todos la misma clase de cosa. Omarchy, CachyOS, Ryoku, Bazzite y Pop!_OS COSMIC son sistemas operativos; Caelestia Shell y Dux Modular Shell son shells de escritorio que corren sobre un sistema ya instalado. Cada fila enlaza a su fuente primaria.',
  switchingTitle: '¿Venís de Windows, macOS o Linux?',
  switchingBody:
    'Consultá las guías oficiales de migración y compatibilidad antes de instalar: diferencias de particionado UEFI, arranque seguro, alternativas de apps, qué esperar en Macs Apple Silicon (x86_64 solamente) e instalación no destructiva sobre un Arch existente.',
  switchingGuidesLabel: 'Guía de inicio y migración',
  switchingLaunchLabel: 'Guía de lanzamiento (Windows, Mac y Arch)',
  switchingArchLabel: 'Instalar sobre Arch existente',
  switchingWinMacGuideLabel: 'Migrar desde macOS o Windows',
  switchingLinuxGuideLabel: 'Migrar desde otra distro Linux',
  orgsLinkLabel: 'HorneroOS para organizaciones',
  orgsTitle: 'Estándar compartido para organizaciones y equipos',
  orgsBody:
    'Adoptá HorneroOS upstream con un overlay liviano de manifiestos de apps, políticas de store y perfiles por rol — sin mantener un fork privado ni quitarle libertad de personalización a cada persona.',
  limitesYEstado: 'Límites y estado',
  laIsoActualEsLa:
    'La versión actual es la v0.3.0 tanto para la ISO instalable offline-capable firmada (3.2 GB) como para el QCOW2 Desktop preinstalado (2.0 GB) y los paquetes AUR, probados en uso diario sobre al menos 3 computadoras físicas y en KVM. Desktop, Studio, Gaming, Hyprland y Niri están soportados; la instalación UEFI sin cifrado y los menús de arranque en vivo UEFI y BIOS están validados, mientras que la instalación automatizada en BIOS heredado y el cifrado LUKS siguen como caminos avanzados sin validación y el rollback atómico de SO sigue planificado.',
  elSitioMuestraUnaSeleccion: (v0: string | number | null | undefined): string =>
    `El sitio muestra una selección curada de ${v0} capturas tomadas de un host real; el resto del archivo queda guardado sin mostrarse.`,
  verElShowroom: 'Ver el showroom',
  horneroosNoPublicaBenchmarksLas:
    'Las afirmaciones de rendimiento de otros proyectos se atribuyen siempre a su fuente primaria. HorneroOS publica mediciones reproducibles de referencia en hardware real (colibri) junto a compuertas explícitas de hardware aún no medido en metal:',
  verBenchmarksBase: 'Ver metodología y baseline en /docs/architecture/competitive-benchmarks/',
  elRollbackDelSistemaEsta:
    'El rollback del sistema está planificado en el registro del proyecto; no se anuncia como una capacidad actual.',
  preguntasFrecuentes: 'Preguntas frecuentes',
  nextSteps: [
    {
      href: '/editions',
      kicker: 'Ediciones',
      label: 'Comparar las ediciones',
      note: 'Desktop, Studio y Gaming sobre una sola base Arch, más Server y Agents en camino.',
    },
    {
      href: '/install',
      kicker: 'Instalación',
      label: 'Descargar la ISO actual',
      note: 'ISO offline-capable firmada, checksums SHA-256/GPG y guía para Arch.',
    },
    {
      href: '/organizations',
      kicker: 'Equipos',
      label: 'HorneroOS para organizaciones',
      note: 'Estándar compartido sin mantener un fork privado ni perder libertad personal.',
    },
  ],
};

export type Messages = typeof es;

const en: Messages = {
  edicionesPorOficio: 'Editions by craft',
  horneroosSeComponeAlInstalar:
    'HorneroOS is composed at install time: Desktop for daily work, Studio for creating and Gaming for playing, on the same base and the same ISO. Server and Agents are planned and have no image yet.',
  verLasEdiciones: 'See the editions',
  horneroSignalModosYChromatic: 'Hornero Signal, modes and optional Chromatic',
  elEscritorioTieneUnLenguaje:
    'The desktop has a visual language of its own (Signal Night and Day), five modes that change how it behaves without touching your layout or theme, and optional dynamic colour from the wallpaper. The dynamic-colour idea comes from Caelestia (GPL-3.0) and the implementation is new; the Chromatic page documents it.',
  verLosModos: 'See the modes',
  ajustesEnElCentroDe: 'Settings in the Control Center',
  layoutsTemasExtensionesYEl:
    'Layouts, themes, extensions, Hornero Clipboard (100% native Signal Bezel clipboard manager replacing CopyQ), Native Polkit, and the companion are managed from Control Center and horneroctl (including horneroctl update and doctor --all --fix on top of workstation sysctl/oomd defaults), with each status taken from the project ledger. Editing files by hand stays possible, but the desktop settings do not require it.',
  verElDesktop: 'See the Desktop',
  espanolRioplatenseEIngles: 'Rioplatense Spanish and English',
  esteSitioSeEscribePrimero:
    'This site is written in Rioplatense Spanish first and English second. The technical documentation under /docs/ is written in English in HorneroOS/docs; the Spanish pages say so instead of hiding it.',
  leerLaDocumentacion: 'Read the documentation',
  tarjetaDeHorneroosPorQue: 'HorneroOS card: why HorneroOS, with the status of its editions from the pinned catalogue.',
  porQueHorneroosHorneroos: 'Why HorneroOS | HorneroOS',
  queHaceHorneroosEnQue:
    'What HorneroOS does, what state it is in, how it compares with other operating systems and shells, and frequently asked questions, with sources and a verification date.',
  porQueHorneroos: 'Why HorneroOS',
  usoDiario: 'Everyday use',
  horneroosEsUnSistemaOperativo:
    'HorneroOS is an Arch-based operating system composed by craft (Desktop, Studio, and Gaming), pairing its own Hornero Shell, Hornero Signal + OKLab Chromatic design, sandboxed agent isolation (horneroctl agent run --sandbox with bubblewrap and ABAC), and real-hardware plus KVM validation. This page details what ships today, where concrete boundaries remain, and how it differs from other projects with verifiable primary sources.',
  descargaLaIsoActual: 'Download the current ISO',
  comparaLasEdiciones: 'Compare the editions',
  queHaceHorneroos: 'What HorneroOS does',
  comparacionSistemasOperativosYShells: 'Comparison: operating systems and shells',
  losProyectosDeEstaTabla:
    'The projects in this table are not all the same kind of thing. Omarchy, CachyOS, Ryoku, Bazzite, and Pop!_OS COSMIC are operating systems; Caelestia Shell and Dux Modular Shell are desktop shells that run on an already installed system. Every row links to its primary source.',
  switchingTitle: 'Switching from Windows, macOS, or Linux?',
  switchingBody:
    'Read the official migration and compatibility guides before installing: UEFI partitioning notes, Secure Boot, application equivalents, Apple Silicon Mac limitations (x86_64 only), and non-destructive installation on an existing Arch Linux system.',
  switchingGuidesLabel: 'Getting-started & migration hub',
  switchingLaunchLabel: 'Launch guide (Windows, Mac & Arch)',
  switchingArchLabel: 'Install on existing Arch',
  switchingWinMacGuideLabel: 'Migrating from macOS or Windows',
  switchingLinuxGuideLabel: 'Migrating from another Linux distro',
  orgsLinkLabel: 'HorneroOS for Organizations',
  orgsTitle: 'Shared workstation standard for organizations & teams',
  orgsBody:
    'Adopt upstream HorneroOS with a lightweight overlay of app manifests, store policies, and role profiles — without maintaining a private Linux fork or locking down employee customization.',
  limitesYEstado: 'Limits and status',
  laIsoActualEsLa:
    'The current release is v0.3.0 across the signed offline-capable installable ISO (3.2 GB), the signed preinstalled Desktop QCOW2 (2.0 GB), and AUR packages, daily-driven and tested on 3+ physical computers and in KVM. Desktop, Studio, Gaming, Hyprland, and Niri are supported; unencrypted UEFI installation and both UEFI and Legacy BIOS live boot menus are validated, while automated Legacy BIOS disk installation and LUKS remain advanced/unvalidated paths and atomic OS rollback is still planned.',
  elSitioMuestraUnaSeleccion: (v0: string | number | null | undefined): string =>
    `The site shows a curated selection of ${v0} captures taken on a real host; the rest of the archive stays kept, unshown.`,
  verElShowroom: 'See the showroom',
  horneroosNoPublicaBenchmarksLas:
    'Other projects’ performance claims stay attributed to their primary sources. HorneroOS publishes reproducible bare-metal baseline measurements (colibri) alongside explicit gates for unmeasured kernels and external distributions:',
  verBenchmarksBase: 'Read methodology and baseline in /docs/architecture/competitive-benchmarks/',
  elRollbackDelSistemaEsta:
    'System rollback is planned in the project ledger; it is not announced as a current capability.',
  preguntasFrecuentes: 'Frequently asked questions',
  nextSteps: [
    {
      href: '/editions',
      kicker: 'Editions',
      label: 'Compare editions',
      note: 'Desktop, Studio, and Gaming on one Arch base, plus Server and Agents on the roadmap.',
    },
    {
      href: '/install',
      kicker: 'Installation',
      label: 'Download the current ISO',
      note: 'Signed offline-capable ISO, SHA-256/GPG verification, and existing Arch guide.',
    },
    {
      href: '/organizations',
      kicker: 'Teams',
      label: 'HorneroOS for Organizations',
      note: 'A shared upstream standard without maintaining a private Linux fork.',
    },
  ],
};

export const messages: Record<Locale, Messages> = { es, en };
