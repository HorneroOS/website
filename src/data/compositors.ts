// Data-driven 7-compositor matrix (M6a.3).
// Maturity and capabilities come only from the pinned product catalogue
// (src/data/product/editions.json via src/data/product). Only Hyprland (default)
// and Niri (capability-bounded) are publicly supported/guaranteed; MangoWC, Sway,
// Scroll, MiracleWM, and labwc are Experimental / unverified in live sessions.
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

export type PublicSupportTier = 'supported-default' | 'supported-bounded' | 'experimental-unverified';

export interface CompositorCapability {
  id: CompositorId;
  label: string;
  maturity: Maturity;
  publicSupport: PublicSupportTier;
  experimentalUnverified: boolean;
  /** Capabilities asserted by the pinned catalogue; empty when planned/experimental-unverified. */
  capabilities: string[];
  /** True only when the pinned catalogue lists the compositor at all. */
  inCatalogue: boolean;
}

export const compositorCapability = (id: CompositorId): CompositorCapability => {
  const entry = editionCatalogue.compositors.find((c) => c.id === id);
  const publicSupport: PublicSupportTier =
    id === 'hyprland' ? 'supported-default' : id === 'niri' ? 'supported-bounded' : 'experimental-unverified';
  return {
    id,
    label: COMPOSITOR_LABELS[id],
    maturity: entry?.maturity ?? 'planned',
    publicSupport,
    experimentalUnverified: publicSupport === 'experimental-unverified',
    capabilities: entry?.capabilities ?? [],
    inCatalogue: Boolean(entry),
  };
};

export const compositorMatrix: CompositorCapability[] = COMPOSITOR_IDS.map(compositorCapability);

export const compositorName = (id: string): string =>
  COMPOSITOR_LABELS[id as CompositorId] ?? id;
