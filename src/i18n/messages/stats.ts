// Message catalog for StatsPage.astro (Open metrics without OS telemetry).
import type { Locale } from '../ui';

const es = {
  pageTitle: 'Métricas abiertas | HorneroOS',
  pageDescription:
    'Descargas verificadas de ISO y VM QCOW2, releases de GitHub, señales de AUR y Arch pkgstats de HorneroOS, sin telemetría en el sistema, sin cookies y sin guardar direcciones IP.',
  eyebrowKicker: 'Métricas abiertas',
  eyebrowRoute: '/stats/',
  eyebrowNote: 'Cero telemetría · cero cookies · JSON público',
  heroTitle: 'Descargas y señales de adopción en público',
  heroLede:
    'HorneroOS no incluye telemetría en el sistema operativo ni scripts de analítica en este sitio. Todas las métricas de esta página salen de descargas agregadas del gateway oficial y de APIs públicas de código abierto.',
  ctaInstall: 'Descargar la ISO',
  ctaTry: 'Probar en VM (QCOW2)',
  ctaJson: 'Endpoint /api/stats',
  chipVerifiedSuffix: 'descargas verificadas',
  chipOpenMetricsLink: 'Ver métricas abiertas',
  summaryTitle: 'Resumen en vivo',
  summaryIntro:
    'Datos cacheados 5 minutos en el edge. Las descargas directas deduplican reintentos y gestores multihilo por ventana de 24 horas usando un hash diario efímero.',
  statusLoading: 'Consultando /api/stats…',
  statusReady: 'Actualizado',
  statusUnavailable: 'Vista estática local, el endpoint /api/stats se sirve en producción.',
  cardTotalDownloads: 'Descargas acumuladas',
  cardTotalDownloadsSub: 'ISO + VM QCOW2 + assets de GitHub Releases',
  cardIsoDownloads: 'Descargas de ISO',
  cardIsoDownloadsSub: 'Vía /dl/iso (deduplicación 24h)',
  cardVmDownloads: 'Descargas de VM QCOW2',
  cardVmDownloadsSub: 'Vía /dl/vm (deduplicación 24h)',
  cardLast30: 'Medios últimos 30 días',
  cardLast30Sub: 'Descargas únicas diarias de ISO + VM',
  cardGithubStars: 'Estrellas en GitHub',
  cardGithubStarsSub: 'Repositorios públicos de HorneroOS',
  cardPkgstats: 'Arch pkgstats (mensual)',
  cardPkgstatsSub: 'Equipos opt-in con hornero-shell',
  cardPkgstatsSubMonth: 'Equipos opt-in con hornero-shell ({month})',
  cardPkgstatsZeroSub: 'Sin reportes opt-in en {month} (mes cerrado; pkgstats no viene preinstalado)',
  cardPkgstatsZeroSubNoMonth: 'Sin reportes opt-in todavía (pkgstats no viene preinstalado)',
  cardPkgstatsOptInCta: 'Cómo sumarte con pkgstats',
  pkgstatsCommand: 'sudo pacman -S pkgstats && sudo systemctl enable --now pkgstats.timer',
  pkgstatsCopyLabel: 'Copiar',
  pkgstatsCommandNote:
    'Arch pkgstats publica solo meses calendario cerrados, así que los reportes enviados este mes aparecen al mes siguiente.',
  historyTitle: 'Evolución temporal',
  historyIntro:
    'Dos escalas separadas para leer la evolución con claridad: descargas diarias directas en los últimos 30 días y descargas actuales de GitHub Releases agrupadas por fecha de publicación',
  historyTablistLabel: 'Conjunto de datos del gráfico',
  historyTabMedia: 'Medios directos (30 días)',
  historyTabReleases: 'Releases en GitHub',
  historyModeGroupLabel: 'Modo de visualización',
  historyModeCumulative: 'Acumulado',
  historyModeBars: 'Por fecha',
  historyNoteMedia:
    'Descargas diarias únicas UTC de /dl/iso y /dl/vm (retención diaria extendida a 180 días en el gateway)',
  historyNoteReleases:
    'Descargas acumuladas por asset reportadas por GitHub y agrupadas por fecha de publicación de cada release (GitHub no expone timestamps diarios de descarga)',
  historySeriesGroupLabel: 'Filtrar series visibles',
  historyFilterAll: 'Todo',
  historyFilterAllRepos: 'Todos los repos',
  historySeriesIso: 'ISO',
  historySeriesVm: 'VM QCOW2',
  historyChartAriaMedia: 'Gráfico de descargas diarias de ISO y VM QCOW2 en los últimos 30 días',
  historyChartAriaReleases: 'Gráfico de descargas de assets de GitHub Releases por fecha de publicación',
  historyPlotHint: 'Pasá el cursor, tocá una columna o usá flechas izquierda/derecha con foco en el gráfico',
  historyReadoutDate: 'Fecha',
  historyReadoutPeriod: 'En fecha',
  historyReadoutCumulative: 'Acumulado',
  historyReadoutReleases: 'releases',
  historyReadoutTotal: 'Total',
  historyReadoutZeroRepo: '0 descargas de assets registradas en sus releases publicadas',
  historyLoading: 'Cargando historial desde /api/stats…',
  historyEmptyMedia:
    'Sin serie diaria disponible todavía (en vista previa local o almacén sin configurar)',
  historyEmptyReleases: 'Sin historial de GitHub Releases disponible en este momento',
  historyTableToggle: 'Ver tabla de datos',
  historyTableDate: 'Fecha',
  historyTableIso: 'ISO',
  historyTableVm: 'VM QCOW2',
  historyTableReleases: 'Releases',
  historyTablePeriodTotal: 'Total fecha',
  historyTableCumulative: 'Acumulado',
  sourcesTitle: 'Desglose por fuente pública',
  sourcesIntro:
    'Cada fila indica qué mide exactamente y qué límites tiene, sin inflar números ni inferir usuarios activos donde solo hay descargas.',
  sourcesHeaders: ['Fuente', 'Valor actual', 'Qué mide', 'Límite honesto'],
  sourceRows: [
    {
      id: 'media-iso',
      source: 'Gateway /dl/iso',
      what: 'Descargas directas de la ISO x86_64 firmada (sitio, Quickemu, enlaces externos)',
      limit: 'Deduplica por 24h y filtra crawlers/chunks Range, pero una descarga no garantiza instalación permanente.',
    },
    {
      id: 'media-vm',
      source: 'Gateway /dl/vm',
      what: 'Descargas de la imagen Desktop QCOW2 preinstalada para QEMU/KVM y Quickemu',
      limit: 'Mide evaluaciones en VM local; no incluye sesiones efímeras de terceros.',
    },
    {
      id: 'gh-releases',
      source: 'GitHub Releases API',
      what: 'Descargas de assets publicados en hornero, installer, shell, config, greeter y plugins',
      limit: 'Conteo crudo reportado por GitHub; incluye CI y espejos automatizados.',
    },
    {
      id: 'aur-votes',
      source: 'AUR RPC v5',
      what: 'Votos acumulados y popularidad ponderada de paquetes oficiales en AUR',
      limit: 'Solo refleja usuarios con cuenta AUR que votan; los helpers AUR no votan automáticamente.',
    },
    {
      id: 'arch-pkgstats',
      source: 'Arch Linux pkgstats',
      what: 'Equipos reales que reportan hornero-shell en la encuesta mensual anónima de Arch',
      limit: 'Muestra voluntaria opt-in (~33k sistemas/mes) sobre el último mes cerrado; pkgstats no viene preinstalado en HorneroOS ni en Arch.',
    },
  ],
  aurTitle: 'Paquetes oficiales en AUR',
  aurIntro:
    'Estado consultado en vivo desde aur.archlinux.org/rpc/v5 para los paquetes publicados por el proyecto.',
  aurHeaders: ['Paquete', 'Versión en AUR', 'Votos', 'Popularidad'],
  aurEmpty: 'Sin datos de AUR disponibles en este momento.',
  privacyTitle: 'Cómo medimos sin rastrear a nadie',
  privacyRows: [
    {
      scope: 'Cero telemetría en el SO',
      status: 'Garantizado',
      detail:
        'HorneroOS nunca envía pings en segundo plano, identificadores de máquina ni reportes automáticos al arrancar o actualizar.',
    },
    {
      scope: 'Sin cookies ni analíticas de cliente',
      status: 'Garantizado',
      detail:
        'Este sitio no ejecuta Google Analytics, Plausible, pixels ni scripts de terceros. /stats consulta únicamente /api/stats en el mismo origen.',
    },
    {
      scope: 'Deduplicación sin guardar IPs',
      status: 'HMAC rotativo 24h',
      detail:
        'Al redirigir /dl/iso o /dl/vm, el servidor calcula en memoria un token HMAC de 64 bits con una sal que rota cada día UTC y descarta la IP de inmediato.',
    },
    {
      scope: 'Opt-in comunitario estándar (pkgstats)',
      status: 'Opcional',
      detail:
        'Si usás HorneroOS en diario y querés ayudar a visibilizar instalaciones activas de forma anónima, podés instalar el paquete estándar pkgstats de Arch Linux.',
    },
  ],
  nextSteps: [
    {
      href: '/install',
      kicker: 'Gateway /dl/iso',
      label: 'Descargar ISO y verificar',
      note: 'Obtené la ISO x86_64 firmada con verificación SHA-256/GPG en el navegador.',
    },
    {
      href: '/try',
      kicker: 'Gateway /dl/vm',
      label: 'Probar en VM (QCOW2)',
      note: 'Evaluá HorneroOS en QEMU/KVM, Quickemu o un entorno self-hosted.',
    },
    {
      href: '/validation/',
      kicker: 'Evidencia QA',
      label: 'Matriz de validación',
      note: 'Soporte de compositores Wayland, cobertura de hardware y archivo de capturas.',
    },
  ],
};

export type Messages = typeof es;

const en: Messages = {
  pageTitle: 'Open Metrics | HorneroOS',
  pageDescription:
    'Verified ISO and QCOW2 VM downloads, GitHub Releases, AUR signals, and Arch pkgstats for HorneroOS, zero OS telemetry, zero cookies, and no stored IP addresses.',
  eyebrowKicker: 'Open Metrics',
  eyebrowRoute: '/en/stats/',
  eyebrowNote: 'Zero telemetry · zero cookies · open JSON',
  heroTitle: 'Public downloads & adoption signals',
  heroLede:
    'HorneroOS ships zero operating-system telemetry and this website runs no client analytics. Every metric on this page comes from aggregate redirects on our download gateway and public open-source APIs.',
  ctaInstall: 'Download ISO',
  ctaTry: 'Try VM (QCOW2)',
  ctaJson: '/api/stats endpoint',
  chipVerifiedSuffix: 'verified downloads',
  chipOpenMetricsLink: 'View open metrics',
  summaryTitle: 'Live summary',
  summaryIntro:
    'Edge-cached for 5 minutes. Direct media downloads deduplicate retries and multi-connection download managers over a 24-hour window using a rotating daily hash.',
  statusLoading: 'Fetching /api/stats…',
  statusReady: 'Updated',
  statusUnavailable: 'Local static preview, the /api/stats endpoint is served in production.',
  cardTotalDownloads: 'Total downloads',
  cardTotalDownloadsSub: 'ISO + QCOW2 VM + GitHub Release assets',
  cardIsoDownloads: 'ISO downloads',
  cardIsoDownloadsSub: 'Via /dl/iso (24h dedup)',
  cardVmDownloads: 'QCOW2 VM downloads',
  cardVmDownloadsSub: 'Via /dl/vm (24h dedup)',
  cardLast30: 'Media last 30 days',
  cardLast30Sub: 'Daily unique ISO + VM downloads',
  cardGithubStars: 'GitHub stars',
  cardGithubStarsSub: 'Public HorneroOS repositories',
  cardPkgstats: 'Arch pkgstats (monthly)',
  cardPkgstatsSub: 'Opt-in systems with hornero-shell',
  cardPkgstatsSubMonth: 'Opt-in systems with hornero-shell ({month})',
  cardPkgstatsZeroSub: 'No opt-in reports in {month} (closed month; pkgstats is not preinstalled)',
  cardPkgstatsZeroSubNoMonth: 'No opt-in reports yet (pkgstats is not preinstalled)',
  cardPkgstatsOptInCta: 'How to opt in with pkgstats',
  pkgstatsCommand: 'sudo pacman -S pkgstats && sudo systemctl enable --now pkgstats.timer',
  pkgstatsCopyLabel: 'Copy',
  pkgstatsCommandNote:
    'Arch pkgstats publishes completed calendar months only, so submissions made this month appear next month.',
  historyTitle: 'Activity over time',
  historyIntro:
    'Two separate scales keep readings honest: unique daily direct media downloads over the last 30 days, and current GitHub Release asset counts grouped by release publish date',
  historyTablistLabel: 'Chart dataset',
  historyTabMedia: 'Direct media (30d)',
  historyTabReleases: 'GitHub Releases',
  historyModeGroupLabel: 'Chart display mode',
  historyModeCumulative: 'Cumulative',
  historyModeBars: 'By date',
  historyNoteMedia:
    'Unique daily UTC downloads from /dl/iso and /dl/vm (daily bucket retention extended to 180 days)',
  historyNoteReleases:
    'Current GitHub asset download totals grouped by each release publish date (GitHub does not expose per-day download timestamps)',
  historySeriesGroupLabel: 'Filter visible series',
  historyFilterAll: 'All',
  historyFilterAllRepos: 'All repos',
  historySeriesIso: 'ISO',
  historySeriesVm: 'VM QCOW2',
  historyChartAriaMedia: 'Chart of daily ISO and QCOW2 VM downloads over the last 30 days',
  historyChartAriaReleases: 'Chart of GitHub Release asset downloads grouped by release publish date',
  historyPlotHint: 'Hover, tap a column, or focus the chart and use left/right arrow keys',
  historyReadoutDate: 'Date',
  historyReadoutPeriod: 'On date',
  historyReadoutCumulative: 'Cumulative',
  historyReadoutReleases: 'releases',
  historyReadoutTotal: 'Total',
  historyReadoutZeroRepo: '0 asset downloads recorded across published releases',
  historyLoading: 'Loading history from /api/stats…',
  historyEmptyMedia: 'No daily history available yet (local preview or unconfigured metrics store)',
  historyEmptyReleases: 'No GitHub Releases history available right now',
  historyTableToggle: 'Show data table',
  historyTableDate: 'Date',
  historyTableIso: 'ISO',
  historyTableVm: 'VM QCOW2',
  historyTableReleases: 'Releases',
  historyTablePeriodTotal: 'Date total',
  historyTableCumulative: 'Cumulative',
  sourcesTitle: 'Breakdown by public source',
  sourcesIntro:
    'Each row states exactly what is measured and its honest boundary, no inflated claims and no conflating one-time downloads with active installs.',
  sourcesHeaders: ['Source', 'Current value', 'What it measures', 'Honest caveat'],
  sourceRows: [
    {
      id: 'media-iso',
      source: 'Gateway /dl/iso',
      what: 'Direct downloads of the signed x86_64 ISO (website, Quickemu, external links)',
      limit: 'Deduplicated per 24h and filtered for crawlers/Range chunks, though a download does not guarantee a permanent install.',
    },
    {
      id: 'media-vm',
      source: 'Gateway /dl/vm',
      what: 'Downloads of the preinstalled Desktop QCOW2 image for QEMU/KVM and Quickemu',
      limit: 'Measures local VM evaluations; excludes third-party ephemeral sessions.',
    },
    {
      id: 'gh-releases',
      source: 'GitHub Releases API',
      what: 'Release asset downloads across hornero, installer, shell, config, greeter, and plugins',
      limit: 'Raw count reported by GitHub; includes automated CI and mirror fetches.',
    },
    {
      id: 'aur-votes',
      source: 'AUR RPC v5',
      what: 'Cumulative votes and weighted popularity for official AUR packages',
      limit: 'Reflects AUR account holders who manually vote; AUR helpers do not vote automatically.',
    },
    {
      id: 'arch-pkgstats',
      source: 'Arch Linux pkgstats',
      what: 'Real machines reporting hornero-shell in Arch’s monthly anonymous survey',
      limit: 'Voluntary opt-in sample (~33k systems/month) from the latest closed month; pkgstats is not preinstalled on HorneroOS or Arch.',
    },
  ],
  aurTitle: 'Official AUR packages',
  aurIntro:
    'Live package metadata fetched from aur.archlinux.org/rpc/v5 for official HorneroOS AUR packages.',
  aurHeaders: ['Package', 'AUR version', 'Votes', 'Popularity'],
  aurEmpty: 'No AUR metadata available right now.',
  privacyTitle: 'How we measure without tracking anyone',
  privacyRows: [
    {
      scope: 'Zero OS telemetry',
      status: 'Guaranteed',
      detail:
        'HorneroOS never sends background pings, machine IDs, or automatic phone-home reports on boot or update.',
    },
    {
      scope: 'No cookies or client analytics',
      status: 'Guaranteed',
      detail:
        'This site runs no Google Analytics, Plausible, pixels, or third-party scripts. /stats fetches only same-origin /api/stats.',
    },
    {
      scope: 'Deduplication without storing IPs',
      status: '24h rotating HMAC',
      detail:
        'When redirecting /dl/iso or /dl/vm, the server hashes the request in memory with a daily-rotating UTC salt to a 64-bit token and immediately discards the IP.',
    },
    {
      scope: 'Standard community opt-in (pkgstats)',
      status: 'Optional',
      detail:
        'If you daily-drive HorneroOS and want to contribute anonymously to active-install counts, you can install Arch Linux’s standard pkgstats package.',
    },
  ],
  nextSteps: [
    {
      href: '/install',
      kicker: 'Gateway /dl/iso',
      label: 'Download & verify ISO',
      note: 'Get the signed x86_64 ISO with in-browser SHA-256/GPG verification.',
    },
    {
      href: '/try',
      kicker: 'Gateway /dl/vm',
      label: 'Try in a VM (QCOW2)',
      note: 'Evaluate HorneroOS in QEMU/KVM, Quickemu, or a self-hosted playground.',
    },
    {
      href: '/validation/',
      kicker: 'QA evidence',
      label: 'Validation matrix',
      note: 'Wayland compositor guarantees, hardware coverage, and capture provenance.',
    },
  ],
};

export const messages: Record<Locale, Messages> = { es, en };
