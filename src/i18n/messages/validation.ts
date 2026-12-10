// Message catalog for ValidationPage.astro (QA evidence archive).
import type { Locale } from '../ui';

const es = {
  pageTitle: 'Archivo de validación QA | HorneroOS',
  pageDescription:
    'Matriz técnica de validación QA, límites de compositores Wayland, cobertura de hardware/VM de HorneroOS v0.3.0 y archivo de procedencia de capturas.',
  eyebrowKicker: 'Evidencia QA',
  eyebrowRoute: '/validation/',
  eyebrowNote: 'Registro técnico · sin marketing',
  heroTitle: 'Archivo de validación y procedencia QA',
  heroLede:
    'Esta página concentra las matrices de prueba, límites de soporte por compositor y trazabilidad de capturas archivadas, manteniendo el Showroom público enfocado exclusivamente en Shell 2.0.0.',
  ctaShowroom: 'Ir al Showroom público',
  ctaJson: 'Endpoint compositors.json',
  compTitle: 'Matriz de compositores Wayland (7 backends)',
  compIntro:
    'La garantía pública se limita estrictamente a Hyprland (por defecto) y Niri (soportado con alcance acotado de capacidades). MangoWC, Sway, Scroll, MiracleWM y labwc permanecen como backends experimentales sin verificación en sesión viva.',
  compHeaders: ['Compositor', 'Estado público', 'Catálogo fijado', 'Capacidades verificadas'],
  compTiers: {
    'supported-default': 'Soportado (por defecto)',
    'supported-bounded': 'Soportado (capacidades acotadas)',
    'experimental-unverified': 'Experimental / sin verificar en sesión viva',
  },
  compNone: 'Ninguna garantizada en sesión viva',
  hwTitle: 'Validación de instalación, hardware y VM (v0.3.0 + Shell 2.0.0)',
  hwRows: [
    {
      scope: 'HorneroOS v0.3.0 ISO (3.2 GB)',
      status: 'Validado (UEFI sin cifrado)',
      detail:
        'Probado en uso diario en 3+ equipos físicos y en KVM UEFI (OVMF). Menús de arranque UEFI y BIOS validados; instalación en disco BIOS heredado y LUKS siguen como caminos avanzados sin validación; rollback atómico de SO sigue planificado.',
    },
    {
      scope: 'HorneroOS v0.3.0 QCOW2 (2.0 GB)',
      status: 'Validado (QEMU/KVM + VirGL)',
      detail:
        'Imagen preinstalada x86_64 firmada con GPG. 60 FPS acelerados en Linux KVM/libvirt/Quickemu con VirGL; software fallback documentado para VirtualBox, UTM ARM e Hyper-V.',
    },
    {
      scope: 'Showcase Shell 2.0.0 (6 composiciones)',
      status: 'Verificado (offscreen Quickshell)',
      detail:
        'Capturas 1920×1080 PNG y clips MP4/WebM (15 fps) generados mediante hornero-qa y verificados con perf_motion (0 cuadros en blanco, 0 eventos de parpadeo). Renderizados con plataforma offscreen de Qt sin scanout DRM/KMS por GPU en este entorno.',
    },
  ],
  archiveTitle: 'Archivo de capturas y procedencia histórica',
  archiveIntro:
    'Las capturas heredadas de hornero-shell 1.3.3-1 fueron retiradas del Inicio y del Showroom público. Sus registros y archivos permanecen inventariados aquí como evidencia histórica.',
  archiveStats: (captured: number, archived: number, docsOnly: number, pending: number): string =>
    `Inventario en capture-slots.json: ${captured} activas · ${archived} archivadas (sin render público) · ${docsOnly} solo documentación · ${pending} pendientes.`,
  archiveHeaders: ['Slot ID', 'Estado', 'Shell pin', 'Nota de registro'],
  nextSteps: [
    {
      href: '/showroom',
      kicker: 'Shell 2.0.0',
      label: 'Showroom público',
      note: 'Las 6 composiciones curadas en 1920×1080 y clips verificados con hornero-qa.',
    },
    {
      href: '/stats/',
      kicker: 'Métricas abiertas',
      label: 'Descargas y adopción',
      note: 'Contadores de ISO, QCOW2 VM, GitHub Releases, AUR y Arch pkgstats.',
    },
    {
      href: '/desktop',
      kicker: 'Edición base',
      label: 'HorneroOS Desktop',
      note: 'Detalles de Hyprland, Niri, atajos de teclado y plataforma de rendimiento.',
    },
  ],
};

export type Messages = typeof es;

const en: Messages = {
  pageTitle: 'QA Validation Archive | HorneroOS',
  pageDescription:
    'Technical QA validation matrix, Wayland compositor support boundaries, HorneroOS v0.3.0 hardware/VM coverage, and archived capture provenance.',
  eyebrowKicker: 'QA Evidence',
  eyebrowRoute: '/en/validation/',
  eyebrowNote: 'Technical ledger · non-promotional',
  heroTitle: 'QA validation & provenance archive',
  heroLede:
    'This route houses verification matrices, Wayland compositor support boundaries, and archived capture provenance, keeping the public Showroom focused exclusively on curated Shell 2.0.0 compositions.',
  ctaShowroom: 'Open public Showroom',
  ctaJson: 'compositors.json endpoint',
  compTitle: 'Wayland compositor matrix (7 backends)',
  compIntro:
    'Public support guarantees are strictly limited to Hyprland (default) and Niri (supported with bounded capabilities). MangoWC, Sway, Scroll, MiracleWM, and labwc remain Experimental / unverified in live sessions.',
  compHeaders: ['Compositor', 'Public guarantee', 'Pinned catalogue', 'Verified capabilities'],
  compTiers: {
    'supported-default': 'Supported (default)',
    'supported-bounded': 'Supported (capability-bounded)',
    'experimental-unverified': 'Experimental / unverified in live sessions',
  },
  compNone: 'None guaranteed in live sessions',
  hwTitle: 'Install, hardware & VM validation (v0.3.0 + Shell 2.0.0)',
  hwRows: [
    {
      scope: 'HorneroOS v0.3.0 ISO (3.2 GB)',
      status: 'Validated (unencrypted UEFI)',
      detail:
        'Daily-driven on 3+ physical machines and verified in UEFI KVM (OVMF). UEFI and Legacy BIOS live boot menus are validated; automated Legacy BIOS disk install and LUKS remain unvalidated advanced paths; atomic OS rollback remains planned.',
    },
    {
      scope: 'HorneroOS v0.3.0 QCOW2 (2.0 GB)',
      status: 'Validated (QEMU/KVM + VirGL)',
      detail:
        'GPG-signed x86_64 preinstalled VM image. 60 FPS accelerated on Linux KVM/libvirt/Quickemu with VirGL; software fallback documented for VirtualBox, UTM ARM, and Hyper-V.',
    },
    {
      scope: 'Shell 2.0.0 Showcase (6 compositions)',
      status: 'Verified (offscreen Quickshell)',
      detail:
        '1920×1080 PNG stills and MP4/WebM clips (15 fps) produced via hornero-qa and checked with perf_motion (0 blank mid-transition frames, 0 flicker events). Rendered via Qt offscreen QPA without hardware DRM/KMS scanout in this environment.',
    },
  ],
  archiveTitle: 'Capture archive & historical provenance',
  archiveIntro:
    'Legacy hornero-shell 1.3.3-1 captures were retired from the Homepage and public Showroom. Their records remain inventoried here for provenance without rendering legacy assets.',
  archiveStats: (captured: number, archived: number, docsOnly: number, pending: number): string =>
    `capture-slots.json inventory: ${captured} active · ${archived} archived (unrendered) · ${docsOnly} docs-only · ${pending} pending.`,
  archiveHeaders: ['Slot ID', 'Status', 'Shell pin', 'Record note'],
  nextSteps: [
    {
      href: '/showroom',
      kicker: 'Shell 2.0.0',
      label: 'Public Showroom',
      note: 'All 6 curated 1920×1080 compositions and motion clips verified via hornero-qa.',
    },
    {
      href: '/stats/',
      kicker: 'Open metrics',
      label: 'Downloads & adoption',
      note: 'Live counts for ISO, QCOW2 VM, GitHub Releases, AUR, and Arch pkgstats.',
    },
    {
      href: '/desktop',
      kicker: 'Core edition',
      label: 'HorneroOS Desktop',
      note: 'Hyprland and Niri boundaries, keyboard shortcuts, and performance platform.',
    },
  ],
};

export const messages: Record<Locale, Messages> = { es, en };
