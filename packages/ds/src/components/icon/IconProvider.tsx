'use client';

import * as React from 'react';

import type { IconName } from './iconNames';

/** One drawn icon. It must paint with `currentColor` and take its size from CSS (`className`). */
export type IconGlyph = React.ComponentType<React.SVGProps<SVGSVGElement>>;

/** Every catalog name mapped to a glyph. A pack that misses a name does not compile. */
export type IconPack = Readonly<Record<IconName, IconGlyph>>;

const IconPackContext = React.createContext<IconPack | null>(null);

/**
 * Gives every `Icon` below it the glyphs of `pack`.
 * There is no default pack, so an app only bundles the packs it imports.
 */
export function IconProvider(
  { pack, children }: { pack: IconPack; children: React.ReactNode },
): React.JSX.Element {
  return <IconPackContext.Provider value={pack}>{children}</IconPackContext.Provider>;
}

/** Returns the pack of the nearest `IconProvider`; throws when there is none. */
export function useIconPack(): IconPack {
  const pack = React.useContext(IconPackContext);
  if (!pack) {
    throw new Error('[Icon] No IconProvider found. Wrap the app in <IconProvider pack={...}>.');
  }
  return pack;
}
