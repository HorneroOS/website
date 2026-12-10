// Documentation navigation taxonomy across all HorneroOS/docs folders.
// Every folder in HorneroOS/docs maps to a curated tier so no page is orphaned
// and internal audits/drafts are grouped cleanly without cluttering user guides.

export type DocsTierId = 'start' | 'desktop' | 'hardware' | 'architecture' | 'archive';

export interface DocsTier {
  id: DocsTierId;
  defaultCollapsed?: boolean;
}

export interface DocsAreaDef {
  id: string;
  label: string;
  tier: DocsTierId;
}

export function canonicalOf(id: string): string {
  if (id === 'es') return 'index';
  return id.startsWith('es/') ? id.slice(3) : id;
}

export const docsTiers: ReadonlyArray<DocsTier> = [
  { id: 'start' },
  { id: 'desktop' },
  { id: 'hardware' },
  { id: 'architecture' },
  { id: 'archive', defaultCollapsed: true },
];

export const docsAreas: ReadonlyArray<DocsAreaDef> = [
  { id: 'getting-started', label: 'Getting started', tier: 'start' },
  { id: 'editions', label: 'Editions', tier: 'start' },
  { id: 'organizations', label: 'Organizations', tier: 'start' },

  { id: 'desktop', label: 'Desktop', tier: 'desktop' },
  { id: 'applications', label: 'Apps & workflows', tier: 'desktop' },
  { id: 'studio', label: 'Studio & media', tier: 'desktop' },

  { id: 'hardware', label: 'Hardware', tier: 'hardware' },
  { id: 'troubleshooting', label: 'Troubleshooting', tier: 'hardware' },
  { id: 'security', label: 'Security & privacy', tier: 'hardware' },

  { id: 'architecture', label: 'Architecture', tier: 'architecture' },
  { id: 'infrastructure', label: 'Infrastructure', tier: 'architecture' },
  { id: 'contributing', label: 'Contributing', tier: 'architecture' },
  { id: 'development', label: 'Development', tier: 'architecture' },

  { id: 'releases', label: 'Releases', tier: 'archive' },
  { id: 'outreach', label: 'Outreach', tier: 'archive' },
];

const MAINTENANCE_RE =
  /(?:^|\/)(?:.*-audit(?:-.*)?|.*-draft|dotfiles-wiki-disposition|incident-.*)$/;

export function isMaintenanceArtifact(canonicalSlug: string): boolean {
  return MAINTENANCE_RE.test(canonicalSlug);
}
