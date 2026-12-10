// Message catalog for OrganizationsPage.astro.
// Spanish (Rioplatense voseo) is the source shape; English must satisfy Messages.
import type { Locale } from '../ui';

const es = {
  pageTitle: 'HorneroOS para organizaciones | Estándar compartido sin fork privado',
  pageDescription:
    'Adoptá HorneroOS upstream como estación de trabajo estándar para tu organización: aprovisionamiento reproducible con horneroctl, perfiles por equipo, libertad de personalización y colaboración directa vía GitHub Sponsors.',
  socialAlt:
    'Tarjeta social de HorneroOS para organizaciones: estación de trabajo compartida sobre Arch Linux con aprovisionamiento reproducible, perfiles de equipo y patrocinio voluntario en GitHub Sponsors.',
  plateKicker: 'Organizaciones',
  plateScope: 'Upstream compartido + overlay liviano',
  plateStack: 'Base Arch · x86_64',
  heroTitle: 'Un estándar de estación de trabajo compartido, sin mantener un fork propio.',
  heroLede:
    'Usá el HorneroOS upstream como base para tus equipos —desarrollo, IA, diseño, audiovisual, audio, datos y trabajo general— y mantené solo tus manifiestos de aplicaciones, políticas de origen, perfiles y extensiones internas en un repositorio liviano.',
  ctaAdopt: 'Adoptar HorneroOS',
  ctaSponsor: 'Patrocinar en GitHub Sponsors',
  ctaOrgTemplate: 'Explorar org-template',
  ctaDocs: 'Leer guía en Docs',
  telemetryApps: 'Apps verificadas',
  telemetryProfiles: 'Perfiles de store',
  telemetryPlugins: 'Plugins oficiales',
  telemetryLayouts: 'Layouts y temas',
  telemetryLayoutsValue: (layoutsCount: number, themesCount: number): string =>
    `${layoutsCount} layouts · ${themesCount} temas`,

  valueEyebrow: 'Propuesta de valor',
  valueSub: 'Por qué equipos y empresas eligen el upstream compartido',
  valueTitle: 'Estandarizá la base. No clones a las personas.',
  valueLede:
    'HorneroOS separa los valores del sistema (/etc/xdg y /usr/share/hornero) de las preferencias personales ($HOME). Tu organización consigue entornos reproducibles, menos deriva de configuración y onboarding rápido sin obligar a cada persona a usar el mismo layout, tema o compositor.',
  valuePoints: [
    {
      title: 'Onboarding y aprovisionamiento reproducible',
      text: 'Describí qué aplicaciones necesita un rol en un manifiesto JSON (horneroctl store manifest apply), definí políticas de origen confiables y aplicá perfiles de 5 dominios en minutos sobre una ISO offline-capable o un Arch existente.',
    },
    {
      title: 'Menos deriva, sin mantener un OS propio',
      text: 'Las actualizaciones de Arch, el instalador, Hornero Shell, Signal y el catálogo de {apps} apps verificadas siguen llegando desde HorneroOS upstream. Tu equipo mantiene configuración declarativa, no paquetes del sistema.',
    },
    {
      title: 'Flujos de trabajo preparados para IA local y agentes',
      text: 'Slices dedicados de systemd (app-models.slice con CPUWeight=20 y app-agents.slice), atribución de ancestría de agentes en prompts Polkit (insignia AI AGENT), ejecución sandboxed en horneroctl agent y métricas en Agent Deck.',
    },
    {
      title: 'Herramientas consistentes para ingeniería y oficio creativo',
      text: 'Desktop y Studio conviven en la misma base: terminales sincronizadas, dev tools y stack audiovisual/audio de PipeWire con modos Balanced, Low-Latency y Broadcast opt-in.',
    },
    {
      title: 'Extensible con PluginKit 4 y Web Apps aisladas',
      text: 'Agregá widgets internos de barra o Dashboard en QML con permisos declarados en PluginKit 4, o empaquetá wikis, tableros e intranet con perfiles aislados vía horneroctl store webapp.',
    },
    {
      title: 'Libertad real para cada integrante del equipo',
      text: 'Estandarizar la base no impone el mismo escritorio a todos: cada persona elige Hyprland o Niri, cualquiera de los {layouts} layouts, {themes} temas o Hornero Chromatic, y sus 5 modos de experiencia sin romper las políticas ni perder ajustes al actualizar.',
    },
  ],

  archetypesEyebrow: 'Para quién es',
  archetypesSub: '7 perfiles reales de equipo',
  archetypesTitle: 'Diseñado para organizaciones enteras, no solo para programación.',
  archetypesLede:
    'Cada área trabaja con distintas herramientas pero comparte la misma base operativa, actualizaciones predecibles y soporte de catálogo.',
  archetypes: [
    {
      id: '01',
      name: 'Equipos de ingeniería de software',
      edition: 'Desktop · Hyprland / Niri',
      summary:
        'Terminales sincronizadas (Kitty, Alacritty, Ghostty, WezTerm), tmux/Zellij, lazygit, Contenedores en PluginKit, y manifiestos reproducibles para alinear toolchains sin perder libertad de editor.',
    },
    {
      id: '02',
      name: 'Organizaciones nativas en IA',
      edition: 'Desktop + slices systemd',
      summary:
        'Aislamiento de recursos para modelos y agentes locales (app-models.slice, app-agents.slice), trazabilidad AI AGENT en Polkit, harness sandboxed y telemetría de uso local en Agent Deck.',
    },
    {
      id: '03',
      name: 'Estudios creativos y agencias',
      edition: 'Studio + Desktop',
      summary:
        'Un mismo estándar para equipos mixtos de dirección, diseño y producción: perfiles exportables con apps y ruteo, sin administrar distribuciones distintas para cada puesto.',
    },
    {
      id: '04',
      name: 'Diseño, arte y producción audiovisual',
      edition: 'Studio · Krita, Blender, Kdenlive, OBS',
      summary:
        'Stack creativo integrado desde la ISO y el catálogo verificado (Darktable, Inkscape, GIMP, Scribus, Godot, OBS Studio), con modos Signal Day de alto contraste y Modo Focus para entregas.',
    },
    {
      id: '05',
      name: 'Equipos de música y producción de audio',
      edition: 'Studio · PipeWire + qpwgraph',
      summary:
        'Presets explícitos de PipeWire (Balanced por defecto, Low-Latency y Broadcast opt-in), Ardour, Carla, Guitarix, soporte opcional de REAPER y perfiles portables que capturan quantum y ruteo de audio.',
    },
    {
      id: '06',
      name: 'Ciencia de datos e investigación',
      edition: 'Desktop · notebooks, CLI y Web Apps',
      summary:
        'Entornos reproducibles en Linux nativo x86_64, ejecución controlada de procesos pesados en cgroups, Web Apps aisladas para paneles internos y diagnósticos horneroctl hardware rollcall listos para tickets.',
    },
    {
      id: '07',
      name: 'Estaciones corporativas de propósito general',
      edition: 'Desktop · políticas de origen',
      summary:
        'Navegación, ofimática y herramientas web corporativas con perfiles aislados, políticas de Hornero Apps (--verified-only, control de AUR y software propietario) y sembrado no destructivo para cuentas existentes.',
    },
  ],

  archEyebrow: 'Arquitectura',
  archSub: 'Upstream compartido vs. fork privado',
  archTitle: 'Qué mantiene HorneroOS y qué vive en tu repositorio de organización.',
  archLede:
    'Bifurcar una distribución Linux obliga a construir ISOs, parchear conflictos y perseguir actualizaciones de seguridad por cuenta propia. Con HorneroOS, la base y la shell siguen en upstream mientras tu organización mantiene únicamente su overlay liviano.',
  archUpstreamTitle: 'HorneroOS Upstream (mantenido por el proyecto)',
  archUpstreamTag: 'Compartido · código abierto',
  archUpstreamItems: [
    'Base Arch Linux x86_64, kernel, drivers Mesa/Vulkan y tunings de estación de trabajo',
    'Pipeline de ISO offline-capable firmada (v0.3.0, 3.2 GB), QCOW2 de VM (2.0 GB) y paquetes AUR',
    'Hornero Shell (Hyprland + Niri), SDDM/greetd Signal Greeter y Hornero Welcome',
    'Sistema visual Hornero Signal, {themes} temas, {layouts} layouts, Chromatic y 5 modos de experiencia',
    'Catálogo de Hornero Apps ({apps} apps verificadas en 6 backends) y CLI horneroctl en V',
    'Ediciones Desktop, Studio y Gaming + mejoras continuas de QA y seguridad',
  ],
  archOverlayTitle: 'Overlay de tu organización (p. ej. HorneroOS/org-template)',
  archOverlayTag: 'Propio · sin fork del SO',
  archOverlayItems: [
    'Manifiestos declarativos por rol (ApplicationManifest en JSON para horneroctl store manifest)',
    'Política de orígenes del store (/etc/hornero/hornero-apps/policy.json o por usuario)',
    'Perfiles exportables de 5 dominios (horneroctl profile export/import)',
    'Plugins internos PluginKit 4 y Web Apps corporativas aisladas (--profile-dir)',
    'Fondos, identidad visual y defaults adicionales en /etc/xdg sin tocar código base',
    'Script de onboarding con seed-user.sh --dest "$HOME" (solo archivos faltantes)',
  ],
  compareHeaders: ['Dimensión', 'Upstream compartido + overlay', 'Fork privado del sistema operativo'],
  compareRows: [
    {
      dim: 'Mantenimiento de ISOs y paquetes',
      shared: 'Nulo para el SO base: usás la ISO y paquetes firmados de HorneroOS.',
      fork: 'Debés compilar ISOs, reconstruir repositorios y resolver regresiones cada mes.',
    },
    {
      dim: 'Actualizaciones de seguridad y upstream',
      shared: 'Llegan directo con pacman/yay sin conflictos ni rebases de parches propios.',
      fork: 'Cada actualización upstream exige fusionar conflictos en dotfiles, shell e instalador.',
    },
    {
      dim: 'Onboarding de personas nuevas',
      shared: 'ISO estándar o Arch existente + horneroctl store manifest apply + profile apply.',
      fork: 'Depende de imágenes personalizadas que quedan viejas entre contrataciones.',
    },
    {
      dim: 'Personalización de cada integrante',
      shared: 'Total en $HOME: compositor, tema, layout y modo sin romper la política de la empresa.',
      fork: 'Suele quedar bloqueada o se pierde cuando el equipo pisa configuraciones.',
    },
    {
      dim: 'Aportes y retorno a la comunidad',
      shared: 'Las mejoras que patrocinás o enviás vuelven al upstream que todos mantienen.',
      fork: 'Cada arreglo queda encerrado en un fork privado y aumenta la deuda técnica.',
    },
  ],

  provEyebrow: 'Aprovisionamiento y extensiones',
  provSub: 'Comandos reales disponibles hoy en horneroctl y config',
  provTitle: 'Del repositorio de tu equipo al escritorio listo para trabajar.',
  provLede:
    'Cada paso usa comandos verificados en HorneroOS/hornero y HorneroOS/config, con modo --dry-run antes de aplicar cambios y separación limpia entre defaults del sistema y espacio del usuario.',
  copyLabel: 'Copiar',
  copiedLabel: 'Copiado',
  provCommands: [
    {
      id: 'manifest',
      title: '1. Aplicar el manifiesto de apps del equipo',
      summary:
        'Exportá un conjunto curado desde una estación piloto y aplicalo en nuevas máquinas con vista previa y registro en audit.jsonl.',
      command: 'horneroctl store manifest apply ./team-apps.json --dry-run && horneroctl store manifest apply ./team-apps.json --yes',
    },
    {
      id: 'policy',
      title: '2. Fijar política de orígenes y licencias',
      summary:
        'Restringí fuentes no verificadas o AUR por máquina (/etc/hornero/hornero-apps/policy.json) o por usuario sin bloquear la herramienta.',
      command: 'horneroctl store policy set --verified-only true --aur-policy opt-in --proprietary-policy opt-in --yes',
    },
    {
      id: 'profile',
      title: '3. Importar y activar perfiles de 5 dominios',
      summary:
        'Compartí bundles portables de Experiencia, Audio/PipeWire, Energía, Extensiones y Companion Apps con reversión automática a baseline/previous.',
      command: 'horneroctl profile import ./studio-rig.json --id team-studio --yes && horneroctl profile apply team-studio --yes',
    },
    {
      id: 'seed',
      title: '4. Sembrar defaults sin pisar dotfiles propios',
      summary:
        'seed-user.sh copia únicamente archivos que faltan en $HOME y deja intacta la configuración que cada persona ya eligió.',
      command: 'seed-user.sh --dest "$HOME" --dry-run && seed-user.sh --dest "$HOME"',
    },
    {
      id: 'webapp',
      title: '5. Publicar herramientas internas como Web Apps aisladas',
      summary:
        'Integrá portales internos en el lanzador con perfil de navegador aislado para separar sesiones corporativas.',
      command: 'horneroctl store webapp add team-wiki --name "Team Wiki" --url https://wiki.example.com --yes',
    },
  ],
  capturesHeading: 'Así se ve en ejecución real (HorneroOS v0.2.0)',
  captures: [
    {
      src: '/captures/showcase/vm-apps-discover-1080p.webp',
      badge: 'Hornero Apps · v0.2.0',
      title: 'Catálogo curado y políticas de origen',
      caption: '{apps} aplicaciones verificadas con procedencia explícita por backend y perfiles por rol.',
      alt: 'Captura real 1920x1080 UEFI KVM de Hornero Apps Discover en HorneroOS v0.2.0.',
    },
    {
      src: '/captures/showcase/vm-desktop-night-1080p.webp',
      badge: 'Signal Night · v0.2.0',
      title: 'Escritorio estándar en Signal Night',
      caption: 'Base compartida en Wayland con barra configurable, telemetría y terminales sincronizadas.',
      alt: 'Captura real 1920x1080 UEFI KVM del escritorio HorneroOS v0.2.0 en Signal Night.',
    },
    {
      src: '/captures/showcase/vm-desktop-day-1080p.webp',
      badge: 'Signal Day · v0.2.0',
      title: 'Libertad de tema para cada usuario',
      caption: 'Cada integrante cambia a Signal Day, otro layout o Chromatic sin alterar las políticas base.',
      alt: 'Captura real 1920x1080 UEFI KVM del escritorio HorneroOS v0.2.0 en Signal Day.',
    },
  ],

  sponsorEyebrow: 'Colaboración directa y patrocinio',
  sponsorSub: 'GitHub Sponsors · voluntario',
  sponsorTitle: 'Trabajá directo con quienes construyen y mantienen el sistema operativo.',
  sponsorLede:
    'HorneroOS es gratuito y de código abierto: nunca hace falta pagar para usarlo en tu organización. Si tu equipo quiere impulsar el proyecto y colaborar de forma directa con los maintainers (sujeto a disponibilidad y alcance acordado en conjunto), podés hacerlo mediante GitHub Sponsors.',
  sponsorNote:
    'El patrocinio es siempre voluntario. No inventamos ni ofrecemos SLAs comerciales, tiempos de respuesta garantizados, certificaciones ni compromisos contractuales desde esta página.',
  sponsorAreasTitle: 'En qué áreas podés colaborar con los maintainers',
  sponsorAreas: [
    'Guía de adopción y modernización de estaciones de trabajo Linux en tu equipo',
    'Armado de repositorios de organización (estilo HorneroOS/org-template)',
    'Aprovisionamiento reproducible con manifiestos, políticas de store y seed-user.sh',
    'Diseño de perfiles portables de 5 dominios por rol técnico o creativo',
    'Curaduría de colecciones de aplicaciones y Web Apps corporativas aisladas',
    'Extensiones y widgets a medida para barra o Dashboard sobre PluginKit 4',
    'Integraciones con herramientas internas y flujos propios de tu organización',
    'Integraciones de IA local, agentic workflows, sandboxing y atribución Polkit',
    'Ajustes e integraciones para Creative Studio (PipeWire, OBS, DAWs y flujo audiovisual)',
    'Resolución de fricciones de adopción y mejoras de diagnóstico',
    'Priorización de funcionalidades o arreglos upstream relevantes para casos reales',
    'Contribuciones abiertas que benefician tanto a tu organización como a la comunidad',
  ],
  sponsorCtas: {
    sponsor: 'Patrocinar en GitHub',
    discuss: 'Conversar necesidades de tu organización',
    template: 'Explorar org-template',
    provisioning: 'Ver instalación y Hornero Apps',
  },

  journeyEyebrow: 'Hoja de adopción',
  journeySub: '4 pasos progresivos',
  journeyTitle: 'De probar en una VM segura al despliegue en equipo.',
  journeySteps: [
    {
      n: '01',
      title: 'Evaluá sin riesgo',
      text: 'Probá la ISO v0.3.0 (3.2 GB) o el QCOW2 preinstalado (2.0 GB) en KVM/QEMU o en tu stack interno de Playground antes de tocar equipos reales.',
      href: '/try',
      link: 'Abrir Probar HorneroOS',
    },
    {
      n: '02',
      title: 'Piloto con org-template',
      text: 'Creá un repositorio liviano para tu organización con el manifiesto de apps, la política de store y el sembrado inicial.',
      href: 'https://github.com/HorneroOS/org-template',
      link: 'Ver HorneroOS/org-template',
      external: true,
    },
    {
      n: '03',
      title: 'Desplegá perfiles y políticas',
      text: 'Aplicá perfiles por área (ingeniería, IA, diseño, audio) preservando la libertad de cada usuario para elegir compositor, tema y layout.',
      href: '/apps',
      link: 'Explorar Hornero Apps',
    },
    {
      n: '04',
      title: 'Colaborá y patrociná upstream',
      text: 'Enviá feedback o contribuciones al upstream, o patrociná el desarrollo continuo vía GitHub Sponsors.',
      href: 'https://github.com/sponsors/ulises-jeremias',
      link: 'GitHub Sponsors',
      external: true,
    },
  ],

  faqEyebrow: 'Preguntas frecuentes',
  faqTitle: 'Dudas prácticas sobre licencias, libertad del equipo y mantenimiento.',
  faqs: [
    {
      q: '¿Qué licencia tiene HorneroOS y podemos bifurcarlo si algún día lo necesitamos?',
      a: 'HorneroOS se publica con licencias abiertas (MIT en config/hornero/website y GPL-3.0 en Hornero Shell heredada de Caelestia Shell, además de las licencias propias de Arch Linux y cada paquete). Tu organización conserva total libertad para auditar, adaptar o bifurcar los repositorios si alguna vez lo necesitara.',
    },
    {
      q: '¿La estandarización obliga a todo el equipo a usar exactamente el mismo tema, layout o compositor?',
      a: 'No. Los defaults de paquete viven en /etc/xdg y /usr/share/hornero, mientras que la configuración personal vive en $HOME y seed-user.sh nunca sobrescribe archivos existentes. Cada integrante puede cambiar entre Hyprland y Niri, elegir cualquiera de los {layouts} layouts, {themes} temas o Chromatic, y alternar los 5 modos de experiencia sin afectar las políticas de la organización.',
    },
    {
      q: '¿Hay vendor lock-in o dependencia de un servicio en la nube?',
      a: 'No. Es Arch Linux estándar con pacman, Flatpak y archivos XDG legibles. Los manifiestos de aplicaciones y perfiles son archivos JSON versionables bajo apiVersion hornero.os/v1 que podés exportar, auditar o retirar en cualquier momento, sin telemetría obligatoria ni cuentas en la nube.',
    },
    {
      q: '¿Hace falta patrocinar en GitHub Sponsors para usar HorneroOS en una empresa o estudio?',
      a: 'No. HorneroOS es gratuito y abierto para uso personal y organizacional. El patrocinio vía GitHub Sponsors es voluntario y ayuda a sostener el desarrollo abierto y habilitar espacios de colaboración directa con los maintainers según disponibilidad y alcance acordado.',
    },
    {
      q: '¿Cómo funcionan las actualizaciones, la seguridad y el rollback hoy?',
      a: 'Las actualizaciones del sistema usan pacman/yay de forma explícita (horneroctl package check solo consulta; nunca actualiza solo). Antes de actualizar podés crear snapshots de configuración con horneroctl config snapshot create --yes e inspeccionar el estado con horneroctl recovery doctor. Como indica nuestro registro de capacidades, el rollback atómico completo del sistema operativo sigue planificado y no se promete como función ya entregada.',
    },
    {
      q: '¿Qué hardware y esquemas de arranque están validados actualmente?',
      a: 'HorneroOS apunta a equipos x86_64 (probado a diario en más de 3 computadoras físicas y en KVM/QEMU con aceleración VirGL/OVMF). La instalación UEFI sin cifrado y los menús de arranque en vivo UEFI y BIOS están validados en la ISO v0.3.0; la instalación automatizada en BIOS heredado y LUKS siguen como caminos avanzados sin validación completa, y Apple Silicon ARM64 no está soportado.',
    },
  ],
  nextSteps: [
    {
      href: '/install',
      kicker: 'Despliegue base',
      label: 'Descargar ISO y verificar',
      note: 'ISO x86_64 firmada, verificación SHA-256/GPG e instalación sobre Arch existente.',
    },
    {
      href: '/docs/organizations/',
      kicker: 'Guía técnica',
      label: 'Documentación para organizaciones',
      note: 'Referencia completa de manifiestos, políticas de origen, org-template y perfiles.',
    },
    {
      href: '/try',
      kicker: 'Evaluación segura',
      label: 'Probar en VM (QCOW2)',
      note: 'Evaluá HorneroOS en KVM/QEMU o browser antes de desplegar en estaciones reales.',
    },
  ],
};

export type Messages = typeof es;

const en: Messages = {
  pageTitle: 'HorneroOS for Organizations | Shared upstream without a private fork',
  pageDescription:
    'Adopt upstream HorneroOS as your organization workstation standard: reproducible provisioning with horneroctl, team profiles, personal customization freedom, and direct maintainer collaboration via GitHub Sponsors.',
  socialAlt:
    'HorneroOS for Organizations social card: shared Arch-based workstation with reproducible provisioning, team profiles, and voluntary GitHub Sponsors support.',
  plateKicker: 'Organizations',
  plateScope: 'Shared upstream + lightweight overlay',
  plateStack: 'Arch-based · x86_64',
  heroTitle: 'A shared workstation standard, without maintaining a private Linux fork.',
  heroLede:
    'Adopt upstream HorneroOS across engineering, AI, creative, audio, research, and general teams — and keep only your curated app manifests, store policies, profiles, and internal extensions in a lightweight organization repo.',
  ctaAdopt: 'Adopt HorneroOS',
  ctaSponsor: 'Sponsor HorneroOS',
  ctaOrgTemplate: 'Explore org-template',
  ctaDocs: 'Read technical guide',
  telemetryApps: 'Verified apps',
  telemetryProfiles: 'Store profiles',
  telemetryPlugins: 'Official plugins',
  telemetryLayouts: 'Layouts & themes',
  telemetryLayoutsValue: (layoutsCount: number, themesCount: number): string =>
    `${layoutsCount} layouts · ${themesCount} themes`,

  valueEyebrow: 'Value proposition',
  valueSub: 'Why teams standardize on shared upstream',
  valueTitle: 'Standardize the foundation. Never clone the people.',
  valueLede:
    'HorneroOS separates system defaults (/etc/xdg and /usr/share/hornero) from user preferences ($HOME). Organizations get reproducible provisioning, lower configuration drift, and fast onboarding without forcing every employee onto the same layout, theme, or compositor.',
  valuePoints: [
    {
      title: 'Simplified onboarding & reproducible provisioning',
      text: 'Declare role software in a JSON manifest (horneroctl store manifest apply), set source trust rules, and apply 5-domain workspace profiles in minutes on the offline-capable ISO or an existing Arch install.',
    },
    {
      title: 'Cut configuration drift without an OS fork',
      text: 'Arch packages, the installer, Hornero Shell, Signal, and the {apps}-app verified catalog keep shipping from upstream HorneroOS. Your team maintains declarative overlays rather than OS rebuilds.',
    },
    {
      title: 'AI-native workstation controls out of the box',
      text: 'Dedicated systemd cgroup isolation (app-models.slice with CPUWeight=20 and app-agents.slice), Coding-Agent Ancestry Attribution on Polkit prompts (AI AGENT badge), sandboxed horneroctl agent runs, and Agent Deck telemetry.',
    },
    {
      title: 'Consistent tooling across engineering and creative craft',
      text: 'Desktop and Studio share the same base: synced terminals and developer tools alongside PipeWire audio and creative suites with explicit Balanced, Low-Latency, and opt-in Broadcast modes.',
    },
    {
      title: 'Extend cleanly with PluginKit 4 and isolated Web Apps',
      text: 'Ship internal bar or Dashboard QML widgets with declared PluginKit 4 permissions, or wrap internal dashboards and wikis as isolated Web Apps via horneroctl store webapp.',
    },
    {
      title: 'Customization freedom for every employee',
      text: 'Standardization never locks down personal ergonomics: individuals switch freely between Hyprland and Niri, {layouts} layouts, {themes} themes or Hornero Chromatic, and 5 experience modes without breaking policies or losing settings on upgrade.',
    },
  ],

  archetypesEyebrow: 'Who it is for',
  archetypesSub: '7 real team archetypes',
  archetypesTitle: 'Built for whole organizations, not developers alone.',
  archetypesLede:
    'Different teams need different tools, yet all benefit from one coherent operating base, predictable updates, and curated software provenance.',
  archetypes: [
    {
      id: '01',
      name: 'Software engineering teams',
      edition: 'Desktop · Hyprland / Niri',
      summary:
        'Synchronized terminals (Kitty, Alacritty, Ghostty, WezTerm), tmux/Zellij, lazygit, PluginKit containers widget, and reproducible manifests across dev workstations.',
    },
    {
      id: '02',
      name: 'AI-native organizations',
      edition: 'Desktop + systemd slices',
      summary:
        'Cgroup resource isolation for local models and coding agents (app-models.slice, app-agents.slice), Polkit AI AGENT attribution, sandboxed harness tooling, and Agent Deck local quota tracking.',
    },
    {
      id: '03',
      name: 'Creative studios & agencies',
      edition: 'Studio + Desktop',
      summary:
        'One shared operating baseline across producers, designers, and developers — portable profiles for apps and hardware setups without maintaining separate OS stacks.',
    },
    {
      id: '04',
      name: 'Designers, artists & audiovisual professionals',
      edition: 'Studio · Krita, Blender, Kdenlive, OBS',
      summary:
        'Curated creative software from the ISO and verified store (Darktable, Inkscape, GIMP, Scribus, Godot, OBS Studio), crisp Signal Day light surfaces, and Focus mode for uninterrupted delivery.',
    },
    {
      id: '05',
      name: 'Music & audio production teams',
      edition: 'Studio · PipeWire + qpwgraph',
      summary:
        'Explicit PipeWire modes (Balanced default, opt-in Low-Latency and Broadcast), Ardour, Carla, Guitarix, opt-in REAPER support, and portable profiles that capture audio quantums and routing.',
    },
    {
      id: '06',
      name: 'Data science & research teams',
      edition: 'Desktop · native Linux + isolated Web Apps',
      summary:
        'Native x86_64 Arch workloads, cgroup isolation for heavy local compute, isolated browser Web Apps for internal notebooks/portals, and sub-5ms privacy-safe horneroctl hardware rollcall reports.',
    },
    {
      id: '07',
      name: 'General-purpose corporate workstations',
      edition: 'Desktop · store source policies',
      summary:
        'Clean browsing, office suites, and isolated internal web apps backed by Hornero Apps trust policies (--verified-only, AUR and proprietary controls) plus non-destructive seeding for existing accounts.',
    },
  ],

  archEyebrow: 'Architecture',
  archSub: 'Shared upstream vs private downstream fork',
  archTitle: 'What upstream HorneroOS maintains vs. what your organization owns.',
  archLede:
    'Forking a Linux distribution forces your team to build ISOs, resolve upstream merge conflicts, and track security updates alone. With HorneroOS, the OS layer stays shared upstream while your organization owns a small declarative overlay.',
  archUpstreamTitle: 'HorneroOS Upstream (maintained in public)',
  archUpstreamTag: 'Shared · open source',
  archUpstreamItems: [
    'Arch Linux x86_64 base, kernel, Mesa/Vulkan stack, and workstation sysctl/systemd tuning',
    'Signed offline-capable ISO (v0.3.0, 3.2 GB), preinstalled QCOW2 VM image (2.0 GB), and AUR packages',
    'Hornero Shell (Hyprland + Niri), Signal SDDM/greetd greeter, and Hornero Welcome',
    'Hornero Signal design system, {themes} coordinated themes, {layouts} layouts, Chromatic, and 5 modes',
    'Hornero Apps catalog ({apps} verified apps across 6 backends) and native V horneroctl CLI',
    'Desktop, Studio, and Gaming editions plus continuous QA and security fixes',
  ],
  archOverlayTitle: 'Organization Overlay (e.g. HorneroOS/org-template)',
  archOverlayTag: 'Org-owned · zero OS fork',
  archOverlayItems: [
    'Role-specific declarative app manifests (ApplicationManifest JSON for horneroctl store manifest)',
    'Store source & license policy (/etc/hornero/hornero-apps/policy.json or user scope)',
    'Exported 5-domain workspace profiles (horneroctl profile export/import)',
    'Internal PluginKit 4 extensions and isolated corporate Web Apps (--profile-dir)',
    'Org wallpapers, brand assets, and additive /etc/xdg defaults without patching base code',
    'Onboarding script using missing-only seed-user.sh --dest "$HOME"',
  ],
  compareHeaders: ['Dimension', 'Shared upstream + org overlay', 'Private downstream OS fork'],
  compareRows: [
    {
      dim: 'ISO & base package maintenance',
      shared: 'Zero OS rebuild tax: deploy standard signed HorneroOS ISOs and packages.',
      fork: 'Must maintain custom ISO builders, package repos, and installer forks.',
    },
    {
      dim: 'Security & upstream updates',
      shared: 'Flow through cleanly with pacman/yay without merge conflicts in base files.',
      fork: 'Every upstream update requires rebasing downstream patches across repos.',
    },
    {
      dim: 'Team onboarding speed',
      shared: 'Standard ISO or existing Arch + horneroctl store manifest apply + profile apply.',
      fork: 'Custom images quickly drift between hires and hardware generations.',
    },
    {
      dim: 'Individual employee ergonomics',
      shared: 'Full freedom in $HOME for compositor, theme, layout, and mode without drift.',
      fork: 'Often locked down or overwritten whenever central scripts re-run.',
    },
    {
      dim: 'Community & upstream leverage',
      shared: 'Fixes and improvements you sponsor or contribute stay maintained upstream.',
      fork: 'Fixes remain siloed in a private fork and increase long-term debt.',
    },
  ],

  provEyebrow: 'Provisioning & extensions',
  provSub: 'Real shipped commands in horneroctl and config',
  provTitle: 'From your team repo to a ready workstation.',
  provLede:
    'Every step uses verified commands from HorneroOS/hornero and HorneroOS/config, with --dry-run previews before mutating state and strict separation between read-only system defaults and user configuration.',
  copyLabel: 'Copy',
  copiedLabel: 'Copied',
  provCommands: [
    {
      id: 'manifest',
      title: '1. Apply a team application manifest',
      summary:
        'Export a verified software set from a pilot machine and apply it across workstations with dry-run preview and audit.jsonl logging.',
      command: 'horneroctl store manifest apply ./team-apps.json --dry-run && horneroctl store manifest apply ./team-apps.json --yes',
    },
    {
      id: 'policy',
      title: '2. Enforce store source & license policies',
      summary:
        'Restrict unverified sources or control AUR/proprietary software globally (/etc/hornero/hornero-apps/policy.json) or per user.',
      command: 'horneroctl store policy set --verified-only true --aur-policy opt-in --proprietary-policy opt-in --yes',
    },
    {
      id: 'profile',
      title: '3. Import and apply 5-domain workspace profiles',
      summary:
        'Share portable Experience, Audio/PipeWire, Power, Extensions, and Companion App bundles with automatic baseline/previous snapshots.',
      command: 'horneroctl profile import ./studio-rig.json --id team-studio --yes && horneroctl profile apply team-studio --yes',
    },
    {
      id: 'seed',
      title: '4. Seed missing defaults without overwriting user dotfiles',
      summary:
        'seed-user.sh copies only missing files into $HOME so existing personal configs stay untouched.',
      command: 'seed-user.sh --dest "$HOME" --dry-run && seed-user.sh --dest "$HOME"',
    },
    {
      id: 'webapp',
      title: '5. Register internal tools as isolated Web Apps',
      summary:
        'Surface wikis, dashboards, and portals in the launcher with isolated browser profile directories.',
      command: 'horneroctl store webapp add team-wiki --name "Team Wiki" --url https://wiki.example.com --yes',
    },
  ],
  capturesHeading: 'Real running HorneroOS v0.2.0 captures',
  captures: [
    {
      src: '/captures/showcase/vm-apps-discover-1080p.webp',
      badge: 'Hornero Apps · v0.2.0',
      title: 'Curated catalog & source policies',
      caption: '{apps} verified applications with explicit backend provenance and role-based profiles.',
      alt: 'Real 1920x1080 UEFI KVM capture of Hornero Apps Discover on HorneroOS v0.2.0.',
    },
    {
      src: '/captures/showcase/vm-desktop-night-1080p.webp',
      badge: 'Signal Night · v0.2.0',
      title: 'Standard Signal Night workstation',
      caption: 'Shared Wayland baseline with configurable bar, telemetry, and synchronized terminals.',
      alt: 'Real 1920x1080 UEFI KVM capture of HorneroOS v0.2.0 desktop in Signal Night.',
    },
    {
      src: '/captures/showcase/vm-desktop-day-1080p.webp',
      badge: 'Signal Day · v0.2.0',
      title: 'Personal theme freedom per user',
      caption: 'Team members switch to Signal Day, another layout, or Chromatic without breaking org policies.',
      alt: 'Real 1920x1080 UEFI KVM capture of HorneroOS v0.2.0 desktop in Signal Day.',
    },
  ],

  sponsorEyebrow: 'Direct collaboration & GitHub Sponsors',
  sponsorSub: 'Voluntary sponsorship',
  sponsorTitle: 'Collaborate directly with the people building and maintaining the OS.',
  sponsorLede:
    'HorneroOS is free and open source — sponsorship is never required to use it in an organization. Teams that adopt HorneroOS can voluntarily sponsor ongoing development on GitHub Sponsors and collaborate directly with the maintainers, subject to maintainer availability and mutually agreed scope.',
  sponsorNote:
    'Sponsorship is strictly voluntary. We do not fabricate or imply commercial SLAs, guaranteed response times, certifications, or contractual commitments.',
  sponsorAreasTitle: 'Areas where sponsoring organizations can collaborate with maintainers',
  sponsorAreas: [
    'Workstation adoption & Linux ecosystem modernization guidance',
    'Designing lightweight organization overlay repositories (HorneroOS/org-template pattern)',
    'Reproducible provisioning with store manifests, trust policies, and seed-user.sh',
    'Custom 5-domain workspace profiles for engineering, AI, or creative roles',
    'Curated application collections and isolated internal Web Apps',
    'Custom PluginKit 4 extensions and Dashboard or bar widgets',
    'Internal tool and developer/creative workflow integrations',
    'Local AI, agentic harness, cgroup isolation, and Polkit attribution workflows',
    'Creative Studio audio, video, PipeWire, and OBS workflow integrations',
    'Troubleshooting rollout friction and improving upstream diagnostics',
    'Prioritizing relevant upstream features and fixes uncovered during adoption',
    'Open-source contributions that benefit both the sponsoring org and the community',
  ],
  sponsorCtas: {
    sponsor: 'Sponsor on GitHub',
    discuss: 'Discuss your organization’s needs',
    template: 'Explore org-template',
    provisioning: 'Explore provisioning & Hornero Apps',
  },

  journeyEyebrow: 'Adoption journey',
  journeySub: '4 progressive steps',
  journeyTitle: 'From a safe VM evaluation to team-wide rollout.',
  journeySteps: [
    {
      n: '01',
      title: 'Evaluate safely',
      text: 'Boot the signed v0.3.0 Live ISO (3.2 GB) or preinstalled QCOW2 (2.0 GB) in KVM/QEMU or a self-hosted Playground stack before touching production laptops.',
      href: '/try',
      link: 'Open Try HorneroOS',
    },
    {
      n: '02',
      title: 'Pilot with org-template',
      text: 'Set up a lightweight organization overlay repo holding your app manifest, store source policy, and non-destructive onboarding script.',
      href: 'https://github.com/HorneroOS/org-template',
      link: 'Open HorneroOS/org-template',
      external: true,
    },
    {
      n: '03',
      title: 'Roll out profiles & policies',
      text: 'Apply role-based 5-domain profiles and store policies while preserving each employee’s freedom to pick their compositor, layout, and theme.',
      href: '/apps',
      link: 'Explore Hornero Apps',
    },
    {
      n: '04',
      title: 'Collaborate upstream & sponsor',
      text: 'Share feedback and improvements upstream, and optionally support ongoing OS work through GitHub Sponsors.',
      href: 'https://github.com/sponsors/ulises-jeremias',
      link: 'GitHub Sponsors',
      external: true,
    },
  ],

  faqEyebrow: 'Frequently asked questions',
  faqTitle: 'Practical answers on licensing, team freedom, and maintenance.',
  faqs: [
    {
      q: 'What license does HorneroOS use, and can we fork it if we ever need to?',
      a: 'HorneroOS is open source (MIT across config, hornero, and website; GPL-3.0 on Hornero Shell adapted from Caelestia Shell; alongside upstream Arch Linux package licenses). Your organization retains full freedom to inspect, modify, or fork every repository if you ever choose to.',
    },
    {
      q: 'Does standardizing on HorneroOS force every employee into the exact same layout, theme, or compositor?',
      a: 'No. System defaults live under /etc/xdg and /usr/share/hornero while user preferences live in $HOME, and seed-user.sh never overwrites existing files. Each person can switch between Hyprland and Niri, any of the {layouts} layouts, {themes} themes or Chromatic, and 5 experience modes without breaking organization policies.',
    },
    {
      q: 'Is there any vendor lock-in or mandatory cloud service?',
      a: 'No. HorneroOS is standard Arch Linux with pacman, Flatpak, and plain XDG configuration. App manifests and workspace profiles are portable JSON documents (apiVersion hornero.os/v1) you can audit, export, or replace at any time with zero mandatory telemetry.',
    },
    {
      q: 'Do we have to sponsor on GitHub Sponsors to use HorneroOS commercially?',
      a: 'No. HorneroOS is free to use for individuals and organizations alike. Sponsorship via GitHub Sponsors is completely voluntary — it sustains open-source development and supports direct collaboration with maintainers subject to availability and mutually agreed scope.',
    },
    {
      q: 'How do updates, security, and OS rollback work today?',
      a: 'Updates run explicitly through pacman and yay (horneroctl package check only inspects and never auto-installs). You can take configuration snapshots before changes with horneroctl config snapshot create --yes and inspect readiness with horneroctl recovery doctor. As documented in our feature ledger, full atomic OS rollback remains planned and is never overstated as shipped.',
    },
    {
      q: 'What hardware and boot environments are currently validated?',
      a: 'HorneroOS targets x86_64 hardware and is daily-driven on 3+ physical computers plus KVM/QEMU (VirGL/OVMF). Unencrypted UEFI installation and both UEFI and Legacy BIOS live boot menus are validated on the v0.3.0 ISO; automated Legacy BIOS disk installation and LUKS remain advanced/unvalidated paths, and Apple Silicon ARM64 is unsupported.',
    },
  ],
  nextSteps: [
    {
      href: '/install',
      kicker: 'Base deployment',
      label: 'Download & verify ISO',
      note: 'Signed x86_64 ISO, SHA-256/GPG verification, and existing Arch installation.',
    },
    {
      href: '/docs/organizations/',
      kicker: 'Technical guide',
      label: 'Organizations documentation',
      note: 'Full reference for app manifests, store trust policies, org-template, and profiles.',
    },
    {
      href: '/try',
      kicker: 'Safe evaluation',
      label: 'Try in a VM (QCOW2)',
      note: 'Evaluate HorneroOS in KVM/QEMU or a browser playground before fleet rollout.',
    },
  ],
};

export const messages: Record<Locale, Messages> = { es, en };
