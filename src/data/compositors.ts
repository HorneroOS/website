// Data-driven 7-compositor matrix (M6a.3).
// Maturity and capabilities come only from the pinned product catalogue
// (src/data/product/editions.json via src/data/product). Compositors absent
// from that catalogue are `planned`: no live session, config or capability
// is asserted for them until HorneroOS/qa promotes them in the catalogue.
import { editionCatalogue, editions, type Maturity } from './product';

export type CompositorId = 'hyprland' | 'niri' | 'mango' | 'sway' | 'scroll' | 'miracle' | 'labwc';

export const COMPOSITOR_IDS: CompositorId[] = ['hyprland', 'niri', 'mango', 'sway', 'scroll', 'miracle', 'labwc'];

export const COMPOSITOR_LABELS: Record<CompositorId, string> = {
  hyprland: 'Hyprland',
  niri: 'Niri',
  mango: 'MangoWC',
  sway: 'Sway',
  scroll: 'Scroll',
  miracle: 'MiracleWM',
  labwc: 'labwc',
};

export const EDITION_LABELS: Record<string, string> = Object.fromEntries(
  editions.map((e) => [e.id, e.title.replace('HorneroOS ', '')]),
);

export interface CompositorCapability {
  id: CompositorId;
  label: string;
  maturity: Maturity;
  /** Capabilities asserted by the pinned catalogue; empty when planned. */
  capabilities: string[];
  /** True only when the pinned catalogue lists the compositor at all. */
  inCatalogue: boolean;
}

export const compositorCapability = (id: CompositorId): CompositorCapability => {
  const entry = editionCatalogue.compositors.find((c) => c.id === id);
  return {
    id,
    label: COMPOSITOR_LABELS[id],
    maturity: entry?.maturity ?? 'planned',
    capabilities: entry?.capabilities ?? [],
    inCatalogue: Boolean(entry),
  };
};

export const compositorMatrix: CompositorCapability[] = COMPOSITOR_IDS.map(compositorCapability);

export const compositorName = (id: string): string =>
  COMPOSITOR_LABELS[id as CompositorId] ?? id;
