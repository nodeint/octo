'use client';

import * as React from 'react';

import type { CoreIconName, IconName, IconRegistry } from './iconNames';

/** One drawn icon. It must paint with `currentColor` and take its size from CSS (`className`). */
export type IconGlyph = React.ComponentType<React.SVGProps<SVGSVGElement>>;

/** Every core name mapped to a glyph. A pack that misses a name does not compile. */
export type CoreIconPack = Readonly<Record<CoreIconName, IconGlyph>>;

/** Every name `Icon` accepts mapped to a glyph: a core pack plus the glyphs of the names an app registered. */
export type IconPack = Readonly<Record<IconName, IconGlyph>>;

type RegisteredIconName = Exclude<keyof IconRegistry, CoreIconName>;

/** Glyphs of the registered names, which may also replace a core glyph. */
export type IconExtra = Readonly<Record<RegisteredIconName, IconGlyph> & Partial<Record<CoreIconName, IconGlyph>>>;

type IconProviderProps = {
  /** The glyphs of the core catalog, such as a pack the design system ships. */
  pack: CoreIconPack;
  children: React.ReactNode;
} & ([RegisteredIconName] extends [never]
  ? { extra?: IconExtra }
  : { extra: IconExtra });

const IconPackContext = React.createContext<IconPack | null>(null);

/**
 * Gives every `Icon` below it the glyphs of `pack`, plus those of `extra`.
 * When a name is in both, the glyph in `extra` wins, so an app can replace a core glyph.
 * Once an app registers a name in `IconRegistry`, `extra` must draw it.
 * There is no default pack, so an app only bundles the packs it imports.
 */
export function IconProvider({ pack, extra, children }: IconProviderProps): React.JSX.Element {
  const merged = React.useMemo<IconPack>(() => ({ ...pack, ...extra }), [pack, extra]);
  return <IconPackContext.Provider value={merged}>{children}</IconPackContext.Provider>;
}

/** Returns the pack of the nearest `IconProvider`; throws when there is none. */
export function useIconPack(): IconPack {
  const pack = React.useContext(IconPackContext);
  if (!pack) {
    throw new Error('[Icon] No IconProvider found. Wrap the app in <IconProvider pack={...}>.');
  }
  return pack;
}
