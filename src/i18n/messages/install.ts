// Message catalog for InstallPage.astro, extracted by scripts/i18n-codemod.mjs.
// Spanish is the source shape; every other locale must satisfy it exactly
// (Record<Locale, Messages>), so adding a locale is a compile-time checklist.
import type { Locale } from '../ui';
import pins from '../../data/product/pins.json';

const aurPkgList = `Shell ${pins.packageVersions.shell}, Config ${pins.packageVersions.config}, horneroctl ${pins.packageVersions.horneroctl}`;

const es = {
  packages: [
    { name: 'horneroctl-bin', what: 'la CLI del sistema (binario nativo)' },
    { name: 'hornero-shell', what: 'la shell de escritorio Quickshell y sus presets de layout' },
    { name: 'hornero-config', what: 'los defaults del escritorio y los packs de temas' },
    { name: 'hornero-greeter', what: 'la pantalla de login de SDDM' },
  ],
  plannedPlanificadoExperimentalExperimentalPrevie: {
    planned: 'Planificado',
    experimental: 'Experimental',
    preview: 'Preview',
    supported: 'Soportado',
  },
  descargaHorneroosTresPasosDescargar:
    'Descargá HorneroOS: tres pasos (descargar la ISO firmada de 3.2 GB, verificar SHA-256 y firma, elegir edición y compositor).',
  descargaHorneroosIsoActualFirmada: 'Descargá HorneroOS | ISO actual firmada para x86_64',
  descargaHorneroosUnaIsoX86:
    'Descargá HorneroOS: una ISO x86_64 offline-capable firmada con las ediciones Desktop, Studio y Gaming para uso diario, con checksum SHA-256 y firma GPG. Si ya usás Arch, el escritorio también se instala como paquetes.',
  descarga: 'Descarga',
  descargaHorneroos: 'Descargá HorneroOS',
  unaIsoX8664Instala:
    'Una sola ISO x86_64 firmada (HorneroOS v0.3.0, 3.2 GB con Calamares 3.4.3) instala Desktop, Studio o Gaming. Validada en uso diario sobre 3+ equipos físicos y KVM UEFI (instalación UEFI sin cifrado y menús de arranque UEFI/BIOS validados; BIOS heredado automático y LUKS siguen sin validación).',
  appleSiliconNoticeTitle: 'Solo x86_64 · Aviso para Apple Silicon (Macs M1-M4)',
  appleSiliconNoticeBody:
    'Esta ISO de 3.2 GB funciona únicamente en procesadores x86_64. En Macs con Apple Silicon (M1-M4), Hypervisor.framework no virtualiza x86_64 por hardware (UTM cae a emulación CPU QEMU TCG lenta; ARM64 nativo y Parallels FEX no están soportados). Si querés evaluar antes de descargar, mirá las opciones de VM y QCOW2.',
  appleSiliconNoticeTryLink: 'Ver compatibilidad en Probar HorneroOS (/try)',
  windowsHintTitle: '¿Venís desde Windows? USB, checksum y Secure Boot',
  windowsHintBody:
    'Verificá el SHA-256 en PowerShell/CMD con CertUtil, grabá el pendrive con Rufus en modo Imagen DD (nunca ISO Image) o balenaEtcher, y desactivá Secure Boot en UEFI (respaldando antes tu clave de BitLocker y desactivando Fast Startup si pensás hacer dual-boot). Si solo querés probar en VM Linux/QEMU, también publicamos el QCOW2 Desktop preinstalado v0.3.0 (2.0 GB).',
  windowsHintCmd: 'CertUtil -hashfile horneroos-0.3.0-x86_64.iso SHA256',
  launchGuideLabel: 'Guía de lanzamiento (Windows, Mac y Arch)',
  tryQcow2Cta: 'Descargar QCOW2 v0.3.0 en /try',
  descargarLaIsoActual: (v0: string | number | null | undefined): string => `Descargar ISO v0.3.0 (${v0})`,
  downloadCardEyebrow: 'Imagen oficial firmada',
  downloadCardChecksumLink: '.sha256',
  downloadCardSigLink: '.sig (GPG)',
  downloadCardVerifyLink: 'Verificar descarga',
  downloadCardOrgsLink: 'Organizaciones',
  downloadCardArchLink: 'Ya usás Arch? Guía AUR',
  downloadCardCompareLink: 'Comparar ediciones',
  probarAntesEnPlayground: 'Probar en VM o Live USB',
  comparaLasEdiciones: 'Compará las ediciones',
  yaUsasArchInstalaLos: 'Ya usás Arch? Instalá los paquetes',
  tambienAnunciadaEnLa: 'También anunciada en la ',
  paginaDeLaRelease: (v0: string | number | null | undefined): string => `página de la release ${v0}`,
  verificaCadaCopiaConEl: 'Verificá cada copia con el ',
  checksumSha256: 'checksum SHA-256',
  yLa: 'y la ',
  firmaGpgDesacoplada: 'firma GPG desacoplada',
  laImagenDeInstalacionActual: 'la imagen de instalación actual (Desktop + Studio + Gaming)',
  firma: 'Firma',
  paquetesMasNuevosQueLa: (v0: string | number | null | undefined): string => `Paquetes más nuevos que la ISO: ${v0}`,
  laIsoDeArribaSigue: (
    v0: string | number | null | undefined,
    v1: string | number | null | undefined,
    v2: string | number | null | undefined,
  ): string =>
    `La ISO de arriba sigue siendo la ${v0}: no hay ISO nueva. La ${v1}${v2} es una release de paquetes del AUR que trae Hornero Signal. Una instalación hecha con la ISO, o una existente, la recibe actualizando esos paquetes:`,
  registroDeLaRelease: 'Registro de la release',
  checklistYEvidencia: 'Checklist y evidencia',
  enElHistorialDeReleases: 'En el historial de releases',
  lasReleasesHastaAhoraSon:
    'Las releases hasta ahora son composiciones: commits exactos de shell y config probados en conjunto.',
  laUltimaEtiquetadaEs: 'La última etiquetada es ',
  y: ', y ',
  seEstaPreparando: 'se está preparando',
  delArchivoAlEscritorioY: 'Del archivo al escritorio, y después',
  verifica: 'Verificá',
  antesDeGrabarLaIso:
    'Antes de grabar la ISO, verificá el checksum SHA-256 y la firma GPG con el comando de tu sistema o soltando el archivo en el verificador local.',
  copyLabel: 'Copiar',
  copiedLabel: 'Copiado',
  copyShaAria: 'Copiar checksum SHA-256',
  copyFingerprintAria: 'Copiar huella GPG',
  copyVerifyCmdAria: 'Copiar comando de verificación',
  copyUpdateCmdAria: 'Copiar comandos de actualización',
  copyWindowsCmdAria: 'Copiar comando CertUtil para Windows',
  verifierEyebrow: 'Verificador de integridad',
  verifierHeading: 'Verificá tu descarga antes de grabar el USB',
  verifierIntro:
    'Elegí tu sistema operativo para copiar la verificación por consola, o verificá el archivo SHA-256 directo en tu navegador sin subir datos a ningún servidor.',
  osTabsLabel: 'Comandos de verificación por sistema operativo',
  osTabs: (isoName: string, sha256: string) => [
    {
      id: 'linux',
      label: 'Linux',
      note: 'Importa la clave pública oficial de HorneroOS y verifica el checksum SHA-256 y la firma GPG desacoplada.',
      command: `curl -fsSL https://raw.githubusercontent.com/HorneroOS/hornero/main/packaging/keys/hornero-release.pub.asc | gpg --import\nsha256sum -c ${isoName}.sha256\ngpg --verify ${isoName}.sig ${isoName}`,
    },
    {
      id: 'windows',
      label: 'Windows PowerShell',
      note: 'Calcula el hash SHA-256 nativo en PowerShell y lo compara contra el valor oficial publicado (podés validar la firma GPG con Gpg4win).',
      command: `(Get-FileHash .\\${isoName} -Algorithm SHA256).Hash -eq "${sha256.toUpperCase()}"`,
    },
    {
      id: 'macos',
      label: 'macOS',
      note: 'Calcula el SHA-256 con shasum y, si tenés gnupg instalado (brew install gnupg), valida también la firma GPG.',
      command: `shasum -a 256 ${isoName}\ncurl -fsSL https://raw.githubusercontent.com/HorneroOS/hornero/main/packaging/keys/hornero-release.pub.asc | gpg --import && gpg --verify ${isoName}.sig ${isoName}`,
    },
  ],
  dropTitle: 'Verificador local SHA-256 (100 % en el navegador · cero red)',
  dropHint:
    'Arrastrá el archivo .iso descargado acá o seleccionalo manualmente. El cálculo corre en tu equipo con WebCrypto / lectura local en bloques; ningún byte sale del navegador.',
  dropButton: 'Elegir archivo .iso',
  dropClient: {
    reading: 'Calculando SHA-256 local ({pct}%)…',
    match: 'Coincide con el SHA-256 oficial de HorneroOS ({hash}).',
    mismatch: 'No coincide. Calculado: {hash} · Esperado: {expected}. No grabes este archivo.',
    error: 'No se pudo leer el archivo seleccionado en este navegador.',
    expectedLabel: 'SHA-256 esperado:',
  },
  orgsCtaLabel: '¿Desplegás en equipo? Mirá HorneroOS para organizaciones',
  instala: 'Instalá',
  elegiLaEdicionLasEspecializaciones:
    'Elegí la edición (Desktop, Studio o Gaming; Server y Agents siguen planificadas), el proveedor y variante de kernel (Arch oficial o CachyOS opt-in + fallback), el perfil sched-ext/SCX, la Personalidad Visual / Nest inicial, el compositor (Hyprland o Niri) y las opciones de arranque/lanzadores. La instalación UEFI sin cifrado y los menús de arranque en vivo UEFI/BIOS están validados; si dependés de BIOS heredado automático o cifrado LUKS, probalo primero en VM o en un equipo que puedas reinstalar.',
  actualiza: 'Actualizá',
  despuesDeInstalarLasNovedades:
    'Después de instalar, las novedades llegan como paquetes, no como una ISO nueva. Los paquetes de HorneroOS vienen del AUR, así que se actualizan con un ayudante de AUR como yay (la ISO no instala ninguno). Antes, guardá tu configuración y mirá qué hay pendiente:',
  horneroctlPackageUpgradeCorrePacman:
    'horneroctl package upgrade corre pacman -Syu: actualiza los repositorios de Arch, no los paquetes del AUR. Ningún comando hace rollback del sistema; el snapshot guarda solo la configuración de Hornero.',
  leeLaGuiaDeActualizaciones: 'Leé la guía de actualizaciones y rollback (el rollback de SO sigue planificado)',
  guiasOficiales: 'Guías oficiales: ',
  instalacionPasoAPaso: 'instalación paso a paso',
  primerosPasosTrasInstalar: 'primeros pasos tras instalar',
  y2: ' y ',
  problemasPorSintoma: 'problemas por síntoma',
  laActualizacionEnElLugar: (v0: string | number | null | undefined): string =>
    `La actualización en el lugar a la ${v0} todavía figura como pendiente de verificación en su checklist.`,
  loQueTodaviaNoEsta: 'Lo que todavía no está en esta ISO',
  laIsoEsLaUltima: (v0: string | number | null | undefined): string =>
    `La ISO ${v0} es la última publicada. Lo que sigue no está en esa imagen.`,
  loLanzadoComoPaquetesSe: 'Lo lanzado como paquetes se obtiene actualizando (paso 03). ',
  loQueEstaEnMain:
    'Lo que está en main llega con una release futura, cuando el registro del proyecto lo marque como lanzado; lo planificado todavía no existe.',
  comoSeVeInstalarHorneroos: 'Cómo se ve instalar HorneroOS',
  todaviaNoPublicamosCapturasDel:
    'Capturas reales en KVM UEFI de HorneroOS v0.2.0: el menú de arranque de la ISO, la sesión en vivo con Hornero Welcome y el paso de bienvenida de Calamares 3.4.3, más el panel de Actualizaciones y backups tras instalar.',
  comoEstaLaInstalacion: 'Cómo está la instalación',
  imagenDeInstalacion: 'Imagen de instalación',
  instalador: 'Instalador',
  provisorio: 'Provisorio',
  laBuildDeCalamaresPaso:
    'La build de Calamares pasó la validación UEFI sin cifrado de esta ISO (Desktop, Studio y Gaming), junto a los menús de arranque en vivo UEFI y BIOS; la instalación automatizada en BIOS heredado y LUKS siguen sin validación completa. El instalador a medida de Panda Foss sigue siendo el camino oficial futuro.',
  paquetesDeEscritorio: 'Paquetes de escritorio',
  disponible: 'Disponible',
  cuatroPaquetesDeAurPara: 'Cuatro paquetes de AUR, para quienes ya corren Arch Linux',
  queExisteHoy: 'Qué existe hoy',
  hoyHorneroosSeInstalaDe:
    `Hoy HorneroOS se instala de dos maneras: la ISO actual firmada (v0.3.0) o los paquetes actuales del escritorio en el AUR (${aurPkgList}) sobre un Arch Linux existente. Hyprland es el compositor por defecto (Soportado) y Niri está soportado con alcance acotado; MangoWC, Sway, Scroll, MiracleWM y labwc siguen experimentales sin verificar en sesión viva.`,
  elPaqueteDelGreeterEs:
    'Los paquetes del greeter son opcionales: hornero-greeter es el tema Signal para SDDM y hornero-greeter-greetd es la versión nativa para greetd.',
  estadoDeLasEdiciones: 'Estado de las ediciones',
  lasEdicionesCompartenUnSolo:
    'Las ediciones comparten un solo modelo de composición. Desktop, Studio y Gaming están probadas en uso diario sobre hardware físico; Server y Agents siguen planificadas.',
  desktopEsLaEdicionBase:
    'Desktop es la edición base para uso diario. Studio y Gaming se instalan desde la misma ISO actual con especializaciones y perfiles a elección, y se usan a diario en hardware real; su estado hoy es ',
  laEvidenciaDeHardwareDe: '. Server y Agents tienen definiciones de composición pero aún no tienen imagen booteable. Hyprland y Niri están soportados dentro de Desktop.',
  todaviaEstaPendienteAsiQue: '',
  comoEncajanLasEdiciones: 'Cómo encajan las ediciones.',
  pruebasYReportes: 'Pruebas y reportes',
  siAlgoSaleMalEn:
    'Si algo sale mal en tu computadora, los reportes desde hardware real son lo más útil que podés enviar. Incluí el nombre de la ISO, tu tipo de firmware, si el disco está cifrado y el paso donde falló.',
  reportarUnProblemaDeInstalacion: 'Reportar un problema de instalación',
  notasDeLaReleaseY: 'Notas de la release y checksums',
  elInstalador: 'El instalador',
  laBuildDeCalamaresEn: 'La build de Calamares en ',
  esUnPuenteProvisorioPara: ' es un puente provisorio para probar composiciones y flujos de instalación. ',
  estaDesarrollandoElInstaladorA:
    ' está desarrollando el instalador a medida de HorneroOS que debería convertirse en el camino oficial, y va a ser suyo. La build de Calamares no es ese instalador y sigue siendo provisoria hasta que el instalador a medida esté listo para publicar y pase la aceptación. Usa el contrato de ediciones y compositores en vez de definir su propio modelo de paquetes. La ISO actual de arriba ya instala Desktop, Studio y Gaming con este Calamares.',
  quienesContribuyenPuedenSeguirEl: 'Quienes contribuyen pueden seguir el ',
  lenguajeDeDisenoDeHorneroos: 'lenguaje de diseño de HorneroOS',
  queApuntaALasFuentes:
    ', que apunta a las fuentes de diseño autoritativas para el escritorio, el sitio web, el greeter y el instalador.',
  paraSeguirLasComposicionesEtiquetadas: 'Para seguir las composiciones etiquetadas, mirá ',
  oLa: ' o la ',
  organizacionHorneroos: 'organización HorneroOS',
  enGithub: ' en GitHub.',
  installerCapabilitiesTitle: 'Lo que configurás paso a paso en el instalador',
  installerCapabilitiesIntro:
    'Cada opción de Calamares lee directamente el catálogo canónico (editions/catalogue.yaml) y las reglas de allowlist de HorneroOS/installer, con revelación progresiva y sin opciones ficticias:',
  installerCapabilities: [
    {
      title: 'Ediciones y compositores',
      body: 'Desktop, Studio y Gaming (Soportadas) junto a Hyprland o Niri; Server y Agents figuran claramente como Planificadas (sin imagen instalable).',
    },
    {
      title: 'Kernels multi-proveedor y ESP',
      body: 'Arch oficial (linux, linux-lts, linux-zen, linux-hardened) como base de primera clase y variantes CachyOS opt-in (incl. linux-cachyos-eac), más kernel fallback y dimensionamiento automático de ESP.',
    },
    {
      title: '7 perfiles sched-ext / SCX',
      body: 'Preselección inicial de rendimiento (balanced, performance, development, studio, gaming, competitive-gaming o battery) con fallback a EEVDF.',
    },
    {
      title: 'Personalidad Visual y Nest inicial',
      body: 'Elegí entre 6 Personalidades Visuales (Signal, Cozy, Kawaii, Quiet, Neo, Arcade) y su Nest inicial (incluidos Studio y Gaming).',
    },
    {
      title: 'Arranque, Btrfs y preparación EAC',
      body: 'GRUB o systemd-boot (UEFI), Btrfs con /@snapshots, opciones de cifrado LUKS y preservación de dual-boot, más guía opt-in para entrada UEFI EAC Linux v2 sin modificar claves de firmware automáticamente.',
    },
    {
      title: 'Lanzadores Gaming y bundles de apps',
      body: 'Steam, Lutris, Heroic y Epic Games Launcher (con consentimiento propietario explícito), perfiles de estación de trabajo y paquetes de extensiones por rol.',
    },
  ],
  releasesKey: (fingerprint: string): string =>
    `Clave de releases de HorneroOS ${fingerprint}; verificá con la clave pública en el repositorio hornero (`,
  currentIsoNote: (tag: string): string =>
    `ISO offline-capable actual publicada y firmada (${tag}), verificada en guest y en host; una copia alterada falla la verificación de checksum y de firma.`,
  nextSteps: [
    {
      href: '/try',
      kicker: 'Alternativa sin riesgo',
      label: 'Probar en VM local o Live USB',
      note: 'Descargá el QCOW2 Desktop (2.0 GB) o explorá la matriz honesta de hipervisores.',
    },
    {
      href: '/install/arch',
      kicker: 'Ya usás Arch',
      label: 'Instalar por paquetes del AUR',
      note: 'Sumá Hornero Shell, config, greeter y horneroctl sobre tu sistema actual en 4 pasos.',
    },
    {
      href: '/docs/getting-started/install-step-by-step/',
      kicker: 'Documentación',
      label: 'Guía de instalación paso a paso',
      note: 'Particionado Btrfs, selección de kernel, perfil SCX y primeros pasos tras reiniciar.',
    },
  ],
};

export type Messages = typeof es;

const en: Messages = {
  packages: [
    { name: 'horneroctl-bin', what: 'the system CLI (native binary)' },
    { name: 'hornero-shell', what: 'the Quickshell desktop shell and its layout presets' },
    { name: 'hornero-config', what: 'the desktop defaults and theme packs' },
    { name: 'hornero-greeter', what: 'the SDDM login screen' },
  ],
  plannedPlanificadoExperimentalExperimentalPrevie: {
    planned: 'Planned',
    experimental: 'Experimental',
    preview: 'Preview',
    supported: 'Supported',
  },
  descargaHorneroosTresPasosDescargar:
    'Download HorneroOS: three steps (download the signed 3.2 GB ISO, verify SHA-256 and signature, pick edition and compositor).',
  descargaHorneroosIsoActualFirmada: 'Download HorneroOS | Signed current x86_64 ISO',
  descargaHorneroosUnaIsoX86:
    'Download HorneroOS: one signed offline-capable x86_64 ISO with the Desktop, Studio and Gaming everyday-use editions, with a SHA-256 checksum and GPG signature. If you already run Arch, the desktop also installs as packages.',
  descarga: 'Download',
  descargaHorneroos: 'Download HorneroOS',
  unaIsoX8664Instala:
    'One signed x86_64 ISO (HorneroOS v0.3.0, 3.2 GB with Calamares 3.4.3) installs Desktop, Studio, or Gaming. Daily-driven on 3+ physical machines and UEFI KVM (unencrypted UEFI install and UEFI/Legacy BIOS live boot menus validated; automated Legacy BIOS disk install and LUKS remain unvalidated).',
  appleSiliconNoticeTitle: 'x86_64 only · Apple Silicon (M1-M4 Macs) notice',
  appleSiliconNoticeBody:
    'This 3.2 GB ISO targets x86_64 PCs only. On Apple Silicon Macs (M1-M4), Hypervisor.framework cannot hardware-virtualize x86_64 (UTM falls back to slow QEMU TCG CPU emulation; native ARM64 and Parallels FEX are unsupported). Read the compatibility notes before downloading.',
  appleSiliconNoticeTryLink: 'Check VM compatibility on Try HorneroOS (/try)',
  windowsHintTitle: 'Coming from Windows? USB writer, checksum & Secure Boot',
  windowsHintBody:
    'Verify SHA-256 with CertUtil in PowerShell/CMD, flash with Rufus in DD Image mode (not ISO Image mode) or balenaEtcher, and disable Secure Boot in UEFI (back up your BitLocker recovery key and turn off Fast Startup before dual-booting). For a fast QEMU/KVM VM trial, a signed v0.3.0 preinstalled Desktop QCOW2 (2.0 GB) is also published.',
  windowsHintCmd: 'CertUtil -hashfile horneroos-0.3.0-x86_64.iso SHA256',
  launchGuideLabel: 'Launch Guide (Windows, Mac & Arch)',
  tryQcow2Cta: 'Download v0.3.0 QCOW2 on /try',
  descargarLaIsoActual: (v0: string | number | null | undefined): string => `Download v0.3.0 ISO (${v0})`,
  downloadCardEyebrow: 'Official signed image',
  downloadCardChecksumLink: '.sha256',
  downloadCardSigLink: '.sig (GPG)',
  downloadCardVerifyLink: 'Verify download',
  downloadCardOrgsLink: 'Organizations',
  downloadCardArchLink: 'Already on Arch? AUR guide',
  downloadCardCompareLink: 'Compare editions',
  probarAntesEnPlayground: 'Try in VM or Live USB',
  comparaLasEdiciones: 'Compare the editions',
  yaUsasArchInstalaLos: 'Already run Arch? Install the packages',
  tambienAnunciadaEnLa: 'Also announced on the ',
  paginaDeLaRelease: (v0: string | number | null | undefined): string => `${v0} release page`,
  verificaCadaCopiaConEl: 'Verify every copy with the ',
  checksumSha256: 'SHA-256 checksum',
  yLa: 'and the ',
  firmaGpgDesacoplada: 'detached GPG signature',
  laImagenDeInstalacionActual: 'the current install image (Desktop + Studio + Gaming)',
  firma: 'Signature',
  paquetesMasNuevosQueLa: (v0: string | number | null | undefined): string => `Packages newer than the ISO: ${v0}`,
  laIsoDeArribaSigue: (
    v0: string | number | null | undefined,
    v1: string | number | null | undefined,
    v2: string | number | null | undefined,
  ): string =>
    `The ISO above is still ${v0}: there is no new ISO. ${v1}${v2} is an AUR package release that brings Hornero Signal. An install made from the ISO, or an existing one, gets it by updating those packages:`,
  registroDeLaRelease: 'Release record',
  checklistYEvidencia: 'Checklist and evidence',
  enElHistorialDeReleases: 'In the release history',
  lasReleasesHastaAhoraSon: 'Releases so far are compositions: exact shell and config commits tested together.',
  laUltimaEtiquetadaEs: 'The latest tagged one is ',
  y: ', and ',
  seEstaPreparando: 'is being prepared',
  delArchivoAlEscritorioY: 'From file to desktop, and after',
  verifica: 'Verify',
  antesDeGrabarLaIso:
    'Before writing the ISO, verify its SHA-256 checksum and GPG signature with your OS command or by dropping the file into the local verifier below.',
  copyLabel: 'Copy',
  copiedLabel: 'Copied',
  copyShaAria: 'Copy SHA-256 checksum',
  copyFingerprintAria: 'Copy GPG key fingerprint',
  copyVerifyCmdAria: 'Copy verification command',
  copyUpdateCmdAria: 'Copy update commands',
  copyWindowsCmdAria: 'Copy Windows CertUtil command',
  verifierEyebrow: 'Integrity verifier',
  verifierHeading: 'Verify your download before flashing a USB',
  verifierIntro:
    'Pick your operating system to copy the terminal check, or verify the SHA-256 directly in your browser with zero network upload.',
  osTabsLabel: 'Verification commands by operating system',
  osTabs: (isoName: string, sha256: string) => [
    {
      id: 'linux',
      label: 'Linux',
      note: 'Imports the official HorneroOS release public key, checks the SHA-256 checksum, and verifies the detached GPG signature.',
      command: `curl -fsSL https://raw.githubusercontent.com/HorneroOS/hornero/main/packaging/keys/hornero-release.pub.asc | gpg --import\nsha256sum -c ${isoName}.sha256\ngpg --verify ${isoName}.sig ${isoName}`,
    },
    {
      id: 'windows',
      label: 'Windows PowerShell',
      note: 'Computes the built-in PowerShell SHA-256 hash and compares it directly against the published value (use Gpg4win for gpg --verify).',
      command: `(Get-FileHash .\\${isoName} -Algorithm SHA256).Hash -eq "${sha256.toUpperCase()}"`,
    },
    {
      id: 'macos',
      label: 'macOS',
      note: 'Computes SHA-256 with shasum and, with gnupg installed (brew install gnupg), verifies the GPG signature as well.',
      command: `shasum -a 256 ${isoName}\ncurl -fsSL https://raw.githubusercontent.com/HorneroOS/hornero/main/packaging/keys/hornero-release.pub.asc | gpg --import && gpg --verify ${isoName}.sig ${isoName}`,
    },
  ],
  dropTitle: 'Local SHA-256 file verifier (100% client-side · zero network)',
  dropHint:
    'Drop the downloaded .iso file here or pick it manually. Hashing runs locally in your browser via WebCrypto / chunked reading; zero bytes leave your machine.',
  dropButton: 'Choose .iso file',
  dropClient: {
    reading: 'Computing local SHA-256 ({pct}%)…',
    match: 'Matches the official HorneroOS SHA-256 ({hash}).',
    mismatch: 'Mismatch. Computed: {hash} · Expected: {expected}. Do not flash this file.',
    error: 'Could not read the selected file in this browser.',
    expectedLabel: 'Expected SHA-256:',
  },
  orgsCtaLabel: 'Provisioning a team? See HorneroOS for Organizations',
  instala: 'Install',
  elegiLaEdicionLasEspecializaciones:
    'Pick the edition (Desktop, Studio, or Gaming; Server and Agents remain planned), kernel provider and variant (Arch official or opt-in CachyOS + fallback), sched-ext/SCX profile, Visual Personality / starter Nest, compositor (Hyprland or Niri), and boot/launcher options. Unencrypted UEFI installation and both UEFI and Legacy BIOS live boot menus are validated; if your setup depends on automated Legacy BIOS disk install or LUKS, test in a VM or on a machine you can reinstall.',
  actualiza: 'Update',
  despuesDeInstalarLasNovedades:
    'After installing, new work arrives as packages, not as a new ISO. HorneroOS packages come from the AUR, so you update them with an AUR helper such as yay (the ISO does not install one). First save your configuration and see what is pending:',
  horneroctlPackageUpgradeCorrePacman:
    'horneroctl package upgrade runs pacman -Syu: it updates the Arch repositories, not AUR packages. No command rolls the system back; the snapshot keeps Hornero configuration only.',
  leeLaGuiaDeActualizaciones: 'Read the updates and rollback guide (OS rollback is still planned)',
  guiasOficiales: 'Official guides: ',
  instalacionPasoAPaso: 'step-by-step installation',
  primerosPasosTrasInstalar: 'first steps after installing',
  y2: ' and ',
  problemasPorSintoma: 'troubleshooting by symptom',
  laActualizacionEnElLugar: (v0: string | number | null | undefined): string =>
    `The in-place upgrade to ${v0} is still listed as pending verification in its checklist.`,
  loQueTodaviaNoEsta: 'What is not in this ISO yet',
  laIsoEsLaUltima: (v0: string | number | null | undefined): string =>
    `The ${v0} ISO is the latest published. What follows is not in that image.`,
  loLanzadoComoPaquetesSe: 'What was released as packages arrives by updating (step 03). ',
  loQueEstaEnMain:
    'What is on main arrives with a future release, when the project ledger marks it as released; what is planned does not exist yet.',
  comoSeVeInstalarHorneroos: 'What installing HorneroOS looks like',
  todaviaNoPublicamosCapturasDel:
    'Real UEFI KVM captures of HorneroOS v0.2.0: the live ISO boot menu, the live session with Hornero Welcome and the Calamares 3.4.3 Welcome step, plus the post-install Updates & backups pane.',
  comoEstaLaInstalacion: 'Where installation stands',
  imagenDeInstalacion: 'Install image',
  instalador: 'Installer',
  provisorio: 'Provisional',
  laBuildDeCalamaresPaso:
    "The Calamares build passed unencrypted UEFI validation for this ISO (Desktop, Studio and Gaming), alongside UEFI and Legacy BIOS live boot menus; automated Legacy BIOS disk install and LUKS remain unvalidated paths. Panda Foss's custom installer remains the future official path.",
  paquetesDeEscritorio: 'Desktop packages',
  disponible: 'Available',
  cuatroPaquetesDeAurPara: 'Four AUR packages, for people who already run Arch Linux',
  queExisteHoy: 'What exists today',
  hoyHorneroosSeInstalaDe:
    `Today HorneroOS installs two ways: the signed v0.3.0 ISO above, or the latest desktop packages from the AUR (${aurPkgList}) on an existing Arch Linux system. Hyprland is the default compositor (Supported) and Niri is Supported with bounded capabilities; MangoWC, Sway, Scroll, MiracleWM, and labwc remain Experimental / unverified in live sessions.`,
  elPaqueteDelGreeterEs:
    'The greeter packages are optional: hornero-greeter themes SDDM and hornero-greeter-greetd provides the same Signal design as a native greetd greeter.',
  estadoDeLasEdiciones: 'Edition readiness',
  lasEdicionesCompartenUnSolo:
    'Editions share one composition model. Desktop, Studio, and Gaming are daily-driven and tested on physical hardware; Server and Agents remain planned.',
  desktopEsLaEdicionBase:
    'Desktop is the everyday-use base edition. Studio and Gaming install from the same current ISO with selectable specializations and profiles, and are daily-driven on physical hardware; their status today is ',
  laEvidenciaDeHardwareDe: '. Server and Agents have composition definitions but no bootable image yet. Both Hyprland and Niri are supported within Desktop.',
  todaviaEstaPendienteAsiQue: '',
  comoEncajanLasEdiciones: 'How the editions fit together.',
  pruebasYReportes: 'Testing and reports',
  siAlgoSaleMalEn:
    'If something goes wrong on your machine, reports from real hardware are the most useful thing you can send. Include the ISO name, your firmware type, whether the disk is encrypted, and the step where it failed.',
  reportarUnProblemaDeInstalacion: 'Report an install problem',
  notasDeLaReleaseY: 'Release notes and checksums',
  elInstalador: 'The installer',
  laBuildDeCalamaresEn: 'The Calamares build in ',
  esUnPuenteProvisorioPara: ' is a provisional bridge for testing compositions and install flows. ',
  estaDesarrollandoElInstaladorA:
    ' is developing the custom HorneroOS installer that is meant to become the official path, and will own it. The Calamares build is not that installer and stays provisional until the custom one is ready to publish and passes acceptance. It uses the edition and compositor contract instead of defining its own package model. The current ISO above already installs Desktop, Studio and Gaming with this Calamares build.',
  quienesContribuyenPuedenSeguirEl: 'Contributors can follow the ',
  lenguajeDeDisenoDeHorneroos: 'HorneroOS design language',
  queApuntaALasFuentes:
    ', which points to the authoritative design sources for the desktop, website, greeter and installer.',
  paraSeguirLasComposicionesEtiquetadas: 'To follow tagged compositions, see ',
  oLa: ' or the ',
  organizacionHorneroos: 'HorneroOS organization',
  enGithub: ' on GitHub.',
  installerCapabilitiesTitle: 'What you configure step by step in the installer',
  installerCapabilitiesIntro:
    'Every Calamares choice reads directly from the canonical catalogue (editions/catalogue.yaml) and HorneroOS/installer allowlists, using progressive disclosure with zero stub options:',
  installerCapabilities: [
    {
      title: 'Editions & compositors',
      body: 'Desktop, Studio, and Gaming (Supported) paired with Hyprland or Niri; Server and Agents remain clearly labeled Planned (no installable image yet).',
    },
    {
      title: 'Multi-provider kernels & ESP sizing',
      body: 'First-class Arch official kernels (linux, linux-lts, linux-zen, linux-hardened) and opt-in CachyOS variants (including linux-cachyos-eac), plus fallback kernel choice and automatic ESP sizing.',
    },
    {
      title: '7 sched-ext / SCX profiles',
      body: 'Initial performance preset selection (balanced, performance, development, studio, gaming, competitive-gaming, or battery) with clean EEVDF fallback.',
    },
    {
      title: 'Visual Personality & starter Nest',
      body: 'Choose from 6 Visual Personalities (Signal, Cozy, Kawaii, Quiet, Neo, Arcade) and matching starter Nests (including Studio and Gaming).',
    },
    {
      title: 'Bootloader, Btrfs & EAC guidance',
      body: 'GRUB or systemd-boot (UEFI), Btrfs /@snapshots layout, LUKS readiness and dual-boot preservation, plus explicit opt-in EAC Linux v2 UEFI prep guidance without silently mutating firmware keys.',
    },
    {
      title: 'Gaming launchers & app bundles',
      body: 'Steam, Lutris, Heroic, and Epic Games Launcher (with explicit proprietary consent), workstation profiles, and role-matched extension compositions.',
    },
  ],
  releasesKey: (fingerprint: string): string =>
    `HorneroOS releases key ${fingerprint}; verify with the public key in the hornero repository (`,
  currentIsoNote: (tag: string): string =>
    `Current offline-capable ISO published and signed (${tag}), verified in guest and on host; a tampered copy fails checksum and signature verification.`,
  nextSteps: [
    {
      href: '/try',
      kicker: 'Zero-disk alternative',
      label: 'Try in Local VM or Live USB',
      note: 'Grab the preinstalled Desktop QCOW2 (2.0 GB) or inspect the 4-tier hypervisor matrix.',
    },
    {
      href: '/install/arch',
      kicker: 'Already on Arch',
      label: 'Install via AUR packages',
      note: 'Layer Hornero Shell, config, greeter, and horneroctl onto your existing Arch setup in 4 steps.',
    },
    {
      href: '/docs/getting-started/install-step-by-step/',
      kicker: 'Documentation',
      label: 'Step-by-step installation guide',
      note: 'Btrfs layout, kernel provider selection, SCX profile, and first-boot checklist.',
    },
  ],
};

export const messages: Record<Locale, Messages> = { es, en };
