'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import type { ComponentType, ReactNode } from 'react';

import { paintName, type SurfaceTone } from '../../lib/paint';
import { cn } from '../../lib/utils';
import type { TextEmphasis } from '../text/Text';
import { ICON_NAMES, type IconName } from './iconNames';
import { useIconPack } from './IconProvider';


/** Runtime-only component icon (custom SVG). Prefer catalog {@link IconName} + {@link Icon}. */
export type IconComponent = ComponentType<{ className?: string }>;

export type { IconName } from './iconNames';
export type { IconGlyph, IconPack } from './IconProvider';
export { IconProvider } from './IconProvider';
export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

type IconBaseProps = Omit<React.ComponentProps<'svg'>, 'children'> & {
  /** Control icon size token (`--icon-*`). Omit to size via `className`. */
  size?: IconSize;
  /**
   * The color family of the icon. Left unset, the icon keeps the color it inherits.
   * Without `emphasis` the icon takes the tone's `strong` level.
   */
  tone?: SurfaceTone;
  /** The color level within the tone, or within the inherited paint when `tone` is unset. */
  emphasis?: TextEmphasis;
};

export type IconProps = IconBaseProps & {
  /**
   * Closed catalog id. `undefined` / `null` / empty → renders nothing.
   * Host icon id strings accepted; unknown ids throw in development.
   */
  name?: string | null;
  /**
   * A custom SVG element to paint instead of a catalog glyph, such as `<MyLogo />`; it wins over `name`.
   * It receives the icon's size, tone and `className`, so it must paint with `currentColor`
   * and pass `className` and `data-*` to its `<svg>`.
   */
  render?: React.ReactElement;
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

function iconPaintProps(
  { size, tone, emphasis, className }: Pick<IconProps, 'size' | 'tone' | 'emphasis' | 'className'>,
): Record<string, string | undefined> {
  return {
    'data-size': size,
    'data-tone-level': emphasis,
    ...(tone === undefined ? {} : { 'data-paint': paintName({ tone, emphasis: 'ghost' }) }),
    className: cn('icon', className),
  };
}

function RenderedIcon(
  { render, size = 'md', tone, emphasis, className, ...svgProps }: IconBaseProps & { render: React.ReactElement },
): ReactNode {
  return useRender({
    defaultTagName: 'svg',
    render,
    props: mergeProps<'svg'>(iconPaintProps({ size, tone, emphasis, className }), svgProps),
  });
}

function CatalogIcon(
  { name, size = 'md', tone, emphasis, className, ...svgProps }: IconBaseProps & { name?: string | null },
): ReactNode {
  const pack = useIconPack();

  if (!isPresentName(name)) {
    return null;
  }

  const catalogName = resolveCatalogName(name);
  if (!catalogName) {
    return null;
  }

  const Glyph = pack[catalogName];

  return <Glyph {...svgProps} {...iconPaintProps({ size, tone, emphasis, className })} />;
}

/**
 * Product icon paint SSoT. A catalog `name` takes its glyph from the nearest `IconProvider`;
 * `render` paints a custom SVG with the same size and tone.
 *
 * @example
 * ```tsx
 * <Icon name="search" size="md" />
 * <Icon name={page.icon} size="md" />
 * <Icon render={<MyLogo />} tone="primary" />
 * ```
 */
export function Icon({ render, ...props }: IconProps): ReactNode {
  if (render !== undefined) {
    return <RenderedIcon {...props} render={render} />;
  }
  return <CatalogIcon {...props} />;
}
