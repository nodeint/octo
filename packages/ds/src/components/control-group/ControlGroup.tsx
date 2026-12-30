import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import type { SurfaceEmphasis, SurfaceTone } from '../../lib/paint';
import { Box } from '../box';
import { Separator as SeparatorBase } from '../separator';

/** How the items of a group are laid out. */
type Layout = 'grouped' | 'inset' | 'separated'
type Orientation = 'horizontal' | 'vertical'
type Size = 'xs' | 'sm' | 'md' | 'lg'

/** The surface of a group's own frame: a tone and an emphasis, or neither. */
type FramePaint =
  | { tone: SurfaceTone, emphasis: SurfaceEmphasis }
  | { tone?: never, emphasis?: never }

/**
 * A `separated` group has no frame, so it takes no frame prop. `grouped` and `inset` both have one. Without a frame
 * prop, `layout` takes any value, so a value typed as `Layout` is accepted.
 */
type Frame =
  | ({ layout: 'grouped' | 'inset', bordered?: boolean } & FramePaint)
  | { layout: Layout, tone?: never, emphasis?: never, bordered?: never }

/**
 * A group of controls: their layout, size, corners and separators. It sets no color on an item.
 * It holds no selection; take that from `ToggleGroup` or `Tabs`.
 */
function Root({
  className,
  layout,
  size,
  orientation = 'horizontal',
  tone,
  emphasis,
  contrast,
  bordered = false,
  divided = false,
  render,
  ...props
}: Root.Props): React.JSX.Element {
  // The frame is a Box: it paints the tone and emphasis, and draws the frame's border over the items. The group keeps
  // its own layout, its items' tokens and the dividers, which a Box does not draw.
  return (
    <Box
      role="group"
      className={className}
      render={render}
      tone={tone}
      emphasis={tone === undefined ? undefined : emphasis}
      contrast={contrast}
      bordered={bordered ? 'overlay' : undefined}
      data-control-group="root"
      data-control-group-layout={layout}
      data-control-group-size={size}
      data-orientation={orientation}
      data-divided={divided ? '' : undefined}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ControlGroup.Root.Props`
namespace Root {
  /**
   * Every `Box` prop (layout, spacing, size, radius, shadow, gap, paint through `tone` and `emphasis`), except the
   * three the group draws itself: `variant` (the paint is `tone` and `emphasis`), `bordered` (the frame's overlay
   * border) and `divided` (the lines between items).
   */
  export type Props = Omit<Box.Props, 'variant' | 'bordered' | 'divided'> & {
    /** One step of the control scale. The items inside take it. Without it each keeps its own size. */
    size?: Size
    /** The axis the items run along. Default `horizontal`. */
    orientation?: Orientation
    /**
     * Draws a line between two neighboring items of a `grouped` group. A separator between them
     * is the line, so no second one is drawn. Ignored by `separated`, whose items already stand apart.
     */
    divided?: boolean
  } & Frame;
}

/** Collects items inside a `grouped` root without breaking the join. */
function Section({ className, render, ...props }: Section.Props): React.JSX.Element {
  return useRender({
    defaultTagName: 'div',
    render,
    props: mergeProps<'div'>(
      {
        'className': className,
        'data-control-group': 'section',
      } as React.ComponentProps<'div'>,
      props,
    ),
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ControlGroup.Section.Props`
namespace Section {
  export type Props = useRender.ComponentProps<'div'>;
}

/** A line between two items. It stops short of the group's edge unless `bleed` is set. */
function Separator({
  className,
  orientation = 'vertical',
  bleed = false,
  ...props
}: Separator.Props): React.JSX.Element {
  return (
    <SeparatorBase
      data-control-group="separator"
      data-bleed={bleed ? '' : undefined}
      orientation={orientation}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ControlGroup.Separator.Props`
namespace Separator {
  export type Props = SeparatorBase.Props & {
    /** Runs the line the full length of the group. Off by default: the line stops short of the group's edge. */
    bleed?: boolean
  };
}

/** A label beside the items. It takes the height and inset of an item, so it lines up with them. */
function Text({ className, render, ...props }: Text.Props): React.JSX.Element {
  return useRender({
    defaultTagName: 'span',
    render,
    props: mergeProps<'span'>(
      {
        className,
        'data-control-group': 'text',
      } as React.ComponentProps<'span'>,
      props,
    ),
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ControlGroup.Text.Props`
namespace Text {
  export type Props = useRender.ComponentProps<'span'>;
}

export type { Layout, Orientation, Size };
export { Root, Section, Separator, Text };
