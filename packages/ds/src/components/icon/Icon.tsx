'use client';

import type { ComponentType, ReactNode } from 'react';

import { cn } from '../../lib/utils';
import { ICON_NAMES, type IconName } from './iconNames';
import { useIconPack } from './IconProvider';


/** Runtime-only component icon (custom SVG). Prefer catalog {@link IconName} + {@link Icon}. */
export type IconComponent = ComponentType<{ className?: string }>;

export type { IconName } from './iconNames';
export type { IconGlyph, IconPack } from './IconProvider';
export { IconProvider } from './IconProvider';
export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type IconProps = React.ComponentProps<'svg'> & {
  /**
   * Closed catalog id. `undefined` / `null` / empty → renders nothing.
   * Host icon id strings accepted; unknown ids throw in development.
   */
  name?: string | null;
  /** Control icon size token (`--icon-*`). Omit to size via `className`. */
  size?: IconSize;
};

function isPresentName(name: IconProps['name']): name is string {
  return typeof name === 'string' && name.length > 0;
}

function isIconName(value: string): value is IconName {
  return (ICON_NAMES as readonly string[]).includes(value);
}

const NODE_ENV_PRODUCTION = 'production';

function resolveCatalogName(name: string): IconName | null {
  if (!isIconName(name)) {
    if (process.env.NODE_ENV !== NODE_ENV_PRODUCTION) {
      throw new Error(`[Icon] Unknown catalog icon: ${name}`);
    }
    return null;
  }

  return name;
}

/**
 * Product icon paint SSoT — closed catalog only. Glyphs come from the nearest `IconProvider`.
 *
 * @example
 * ```tsx
 * <Icon name="search" size="md" />
 * <Icon name={page.icon} size="md" />
 * ```
 */
export function Icon({
  name,
  size = 'md',
  className,
  ...svgProps }: IconProps): ReactNode {
  const pack = useIconPack();

  if (!isPresentName(name)) {
    return null;
  }

  const catalogName = resolveCatalogName(name);
  if (!catalogName) {
    return null;
  }

  const Glyph = pack[catalogName];

  return (
    <Glyph {...svgProps} data-size={size} className={cn('icon', className)} />
  );
}
