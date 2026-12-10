export type InternalRefType = 'doc' | 'section' | 'page';

export type InternalRefKind =
  | 'docs'
  | 'section'
  | 'install'
  | 'try'
  | 'nests'
  | 'themes'
  | 'modes'
  | 'extensions'
  | 'terminals'
  | 'stats'
  | 'releases'
  | 'editions'
  | 'page';

export interface InternalRefDescriptor {
  type: InternalRefType;
  kind: InternalRefKind;
  path: string;
  hash: string;
}

export interface RefIconShape {
  tag: 'path' | 'rect' | 'circle';
  attrs: Record<string, string>;
}

export function classifyInternalRef(rawHref: string): InternalRefDescriptor | null;
export function isExternalHttpHref(rawHref: string): boolean;
export function shouldShowSectionBadge(ref: InternalRefDescriptor | null, labelText: string): boolean;
export function formatSectionBadge(hash: string): string;
export const REF_ICON_SHAPES: Record<InternalRefKind, ReadonlyArray<RefIconShape>>;
export function getRefIconShapes(kind: InternalRefKind | string): ReadonlyArray<RefIconShape>;
