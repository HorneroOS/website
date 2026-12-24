// Featured tools per docs page: the applications Hornero actually
// configures or integrates on that page, shown as logo chips under the
// docs header (see src/pages/docs/[...slug].astro). Prose-only mentions
// (SDDM, Calamares, Waybar, PipeWire, CLI backends and similar) carry no
// chip by policy, see docs/DESIGN_SYSTEM_SIGNAL.md, "Artwork provenance".
// Ids resolve through src/components/AppLogo.astro; keep to at most
// four chips per page.
export const docsApps: Record<string, { id: string; name: string }[]> = {
  'desktop/compositors': [
    { id: 'hyprland', name: 'Hyprland' },
    { id: 'niri', name: 'Niri' },
  ],
  'architecture/editions': [
    { id: 'hyprland', name: 'Hyprland' },
    { id: 'niri', name: 'Niri' },
  ],
  'applications/terminal': [
    { id: 'witty', name: 'Witty' },
    { id: 'kitty', name: 'Kitty' },
    { id: 'alacritty', name: 'Alacritty' },
    { id: 'ghostty', name: 'Ghostty' },
  ],
  'applications/default-apps': [
    { id: 'witty', name: 'Witty' },
    { id: 'kitty', name: 'Kitty' },
    { id: 'alacritty', name: 'Alacritty' },
    { id: 'ghostty', name: 'Ghostty' },
  ],
  'desktop/appearance': [
    { id: 'witty', name: 'Witty' },
    { id: 'kitty', name: 'Kitty' },
    { id: 'alacritty', name: 'Alacritty' },
    { id: 'ghostty', name: 'Ghostty' },
  ],
  'applications/files': [
    { id: 'yazi', name: 'Yazi' },
    { id: 'thunar', name: 'Thunar' },
  ],
  'applications/clipboard': [{ id: 'copyq', name: 'CopyQ' }],
  'applications/media-audio': [{ id: 'cava', name: 'Cava' }],
  'applications/system-utilities': [
    { id: 'btop', name: 'btop' },
    { id: 'cava', name: 'Cava' },
  ],
  applications: [
    { id: 'btop', name: 'btop' },
    { id: 'cava', name: 'Cava' },
  ],
  'applications/studio': [
    { id: 'ardour', name: 'Ardour' },
    { id: 'obs-studio', name: 'OBS Studio' },
    { id: 'blender', name: 'Blender' },
  ],
  'applications/studio-audio': [
    { id: 'ardour', name: 'Ardour' },
    { id: 'carla', name: 'Carla' },
    { id: 'guitarix', name: 'Guitarix' },
  ],
  'applications/studio-getting-started': [
    { id: 'krita', name: 'Krita' },
    { id: 'kdenlive', name: 'Kdenlive' },
    { id: 'blender', name: 'Blender' },
  ],
  'applications/catalogue': [
    { id: 'witty', name: 'Witty' },
    { id: 'btop', name: 'btop' },
    { id: 'cava', name: 'Cava' },
  ],
};
