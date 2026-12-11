'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import type { ComponentType, ReactNode } from 'react';

import { paintName, type SurfaceTone } from '../../lib/paint';
import type { Text } from '../text';
import { ICON_NAMES, type IconName } from './iconNames';
import { type IconGlyph, type IconPack, IconProvider, useIconPack } from './IconProvider';


/** Runtime-only component icon (custom SVG). Prefer a catalog {@link IconName} with {@link Icon}. */
type IconComponent = ComponentType<{ className?: string }>;

type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

type IconBaseProps = Omit<React.ComponentProps<'svg'>, 'children'> & {
  /** Control icon size token (`--icon-*`). Omit to size via `className`. */
  size?: IconSize;
  /**
   * The color family of the icon. Left unset, the icon keeps the color it inherits.
   * Without `emphasis` the icon takes the tone's `strong` level.
   */
  tone?: SurfaceTone;
  /** The color level within the tone, or within the inherited paint when `tone` is unset. */
  emphasis?: Text.Emphasis;
};

type IconProps = IconBaseProps & {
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
    'data-emphasis': emphasis,
    ...(tone === undefined ? {} : { 'data-paint': paintName({ tone, emphasis: 'ghost' }) }),
    'data-icon': 'root',
    className,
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
function Icon({ render, ...props }: Icon.Props): ReactNode {
  if (render !== undefined) {
    return <RenderedIcon {...props} render={render} />;
  }
  return <CatalogIcon {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- holds the `Provider` value, not only types
namespace Icon {
  export type Props = IconProps;
  export type Size = IconSize;
  export type Name = IconName;
  export type Component = IconComponent;
  export type Glyph = IconGlyph;
  export type Pack = IconPack;
  /** Gives every `Icon` below it the glyphs of a pack. */
  export const Provider = IconProvider;
}

export { Icon };
