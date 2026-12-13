import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { type ActionPaint, resolveActionPaint, withDefaultVariant } from '../../lib/action';
import { toBoxState } from '../../lib/box-state';
import { paintName } from '../../lib/paint';
import type { BoxPaddingProps, BoxStyleProps } from '../../types';
import type { Box as BoxStyles } from '../box';
import type { Flex } from '../flex';

/**
 * A size is a preset of height, inline inset, gap, radius and text step (`--action-*` in components/action/Action.css).
 * A height, padding, gap or radius prop wins over the part of the preset it names.
 */
type ActionSize = 'xs' | 'sm' | 'md' | 'lg';

/** A step of the action inset scale (`--action-inset-*`). */
type ActionPadding = 'xxs' | 'xs' | 'sm' | 'md' | 'lg';

/** A step of the control gap scale (`--control-gap-*`); `0` removes the gap. */
type ActionGap = ActionSize | 0 | '0';

/**
 * A step of the control height scale (`--control-height-*`), `full` for 100%,
 * or `auto` for the height of the content.
 */
type ActionHeight = ActionSize | 'full' | 'auto';

/** The row shapes the action recipe lays out: a row with its inset, an icon-only square, or the label alone. */
type ActionShape = 'default' | 'icon' | 'text';

/** `adaptive` rounds the action concentrically with the Box around it; else a step of `--action-radius-*`. */
type ActionRadius = BoxStyles.Radius | 'adaptive';

/** The inline side whose padding the action pulls back with a negative margin; `x` is both. */
type ActionFlush = 'x' | 'start' | 'end';

/** When the label of a `text` shape is underlined. */
type ActionUnderline = 'none' | 'hover' | 'always';

type ActionBoxBaseProps<Element extends React.ElementType = 'div'> = useRender.ComponentProps<Element>
  & ActionPaint
  & Omit<BoxStyleProps, 'radius'>
  & BoxPaddingProps<ActionPadding>
  & {
    /** The preset of height, inset, gap and radius. Without it the action takes no preset; the props below size it. */
    size?: ActionSize;
    /** The layout of the row. Without it the action takes no shape. */
    shape?: ActionShape;
    /** When the label of a `text` shape is underlined. Default `none`. */
    underline?: ActionUnderline;
    /**
     * Pulls the action out by its own inline padding, so its content lines up with the text around it while the fill
     * reaches past it. It needs a `size` or a padding prop, does nothing on the `icon` and `text` shapes, and is
     * not for an action in a group.
     */
    flush?: ActionFlush;
    /** Aligns the contents along the main axis. Defaults to center. */
    justify?: Flex.Justify;
    /** The corner radius on every corner. */
    radius?: ActionRadius;
    /** The width, a step of the `--surface-w-*` scale or `full`. */
    width?: BoxStyles.Width;
    /** The height, a step of the `--control-height-*` scale or `full`. */
    height?: ActionHeight;
    /** The space between children, a step of the `--control-gap-*` scale. */
    gap?: ActionGap;
  };

/**
 * `Element` is the tag the action renders (`div` by default). It types the native props of that tag, so
 * `<Action<'a'> render={<a />} href="/">` accepts `href`. `render` still swaps the element at run time.
 */
type ActionBoxProps<Element extends React.ElementType = 'div'> = ActionBoxBaseProps<Element>;

/** An `Action` takes the props of an `ActionBox`: it differs by behavior, not by input. */
type ActionProps<Element extends React.ElementType = 'div'> = ActionBoxProps<Element>;

/** The paint name and the border edge an action draws. Without `variant`, `tone` and `emphasis` it is `default`. */
function resolveActionBoxPaint(
  input: { variant?: ActionPaint['variant'], tone?: ActionPaint['tone'], emphasis?: ActionPaint['emphasis'] },
  bordered: BoxStyles.Bordered | undefined
): { paint: string, edge: BoxStyles.Bordered | undefined } {
  const resolved = resolveActionPaint(input, 'default');
  return { paint: paintName(resolved), edge: bordered ?? (resolved.bordered ? true : undefined) };
}

type ActionOwn = {
  interactive: boolean
  className: string | undefined
  paint: string
  edge: BoxStyles.Bordered | undefined
  size: ActionSize | undefined
  shape: ActionShape | undefined
  justify: Flex.Justify | undefined
  underline: ActionUnderline | undefined
  radius: ActionRadius | undefined
  flush: ActionFlush | undefined
};

/**
 * The attributes that carry the action's own props win over the same attributes in `props`, so a trigger that renders
 * an action with its own paint, size or shape does not override what the action was given.
 */
function mergeActionProps(own: ActionOwn, props: React.ComponentProps<'div'>): Record<string, unknown> {
  const owned = {
    'data-paint': own.paint,
    'data-bordered': own.edge ? true : undefined,
    'data-action-size': own.size,
    'data-shape': own.shape,
    'data-action-justify': own.justify,
    'data-underline': own.underline,
    'data-action-flush': own.flush,
    'data-action-radius': own.radius === 'adaptive' ? 'adaptive' : undefined,
  };
  const defined = Object.entries(owned).filter(([name, value]) => value !== undefined || name === 'data-bordered');
  return {
    ...mergeProps<'div'>(
      {
        'className': own.className,
        'data-action': own.interactive ? 'root' : 'box',
        'data-action-interactive': own.interactive ? '' : undefined,
        'data-box': 'root',
        'data-box-scale': 'action',
      } as React.ComponentProps<'div'>,
      props
    ),
    ...Object.fromEntries(defined),
  };
}

/** The props, the paint and the layout that `Action` and `ActionBox` share; `interactive` is the only difference. */
function renderAction({
  interactive,
  variant, tone, emphasis, size, shape, justify, underline, flush, bleed, width, height,
  radius, radiusTop, radiusBottom, radiusStart, radiusEnd,
  radiusTopStart, radiusTopEnd, radiusBottomStart, radiusBottomEnd,
  shadow, z, position, top, bottom, overflow, overflowX, overflowY, flex, gap,
  p, px, py, pt, pb, ps, pe, bordered, borderWidth, borderType,
  className, render,
  ...props
}: ActionProps & { interactive: boolean }): React.JSX.Element {
  const { paint, edge } = resolveActionBoxPaint({ variant, tone, emphasis }, bordered);
  return useRender({
    defaultTagName: 'div',
    props: mergeActionProps(
      { interactive, className, paint, edge, size, shape, justify, underline, radius, flush },
      props
    ),
    state: toBoxState({
      paint,
      edge,
      bleed,
      width,
      height,
      radius: radius === 'adaptive' ? undefined : radius,
      radiusTop,
      radiusBottom,
      radiusStart,
      radiusEnd,
      radiusTopStart,
      radiusTopEnd,
      radiusBottomStart,
      radiusBottomEnd,
      shadow,
      z,
      position,
      top, bottom,
      overflow,
      overflowX,
      overflowY,
      flex,
      gap,
      p,
      px,
      py,
      pt,
      pb,
      ps,
      pe,
      borderWidth,
      borderType,
    }),
    render,
  });
}

/**
 * A `div` laid out like a `Box` but sized from the control and action scales: padding reads `--action-inset-*`,
 * gap `--control-gap-*`, height `--control-height-*`, radius and border width `--action-*`. It paints like an
 * `Action` but is not pressable: no pointer, touch target, hover, pressed, focus or disabled paint. Use it for a
 * label, a chip or a status that must match the controls beside it. Without `variant` or `tone` it is `ghost`.
 */
function Box<Element extends React.ElementType = 'div'>(props: Box.Props<Element>): React.JSX.Element;
function Box(props: Box.Props): React.JSX.Element {
  return renderAction({ ...withDefaultVariant(props, 'ghost'), interactive: false });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Action.Box.Props`
namespace Box {
  export type Props<Element extends React.ElementType = 'div'> = ActionBoxProps<Element>;
}

/**
 * An `Action.Box` that a person can press. It takes the `data-action-interactive` attribute, so it has the pointer, the
 * touch target and the hover, pressed, focus and disabled paint of a button.
 *
 * Accessibility contract: a `div` is neither focusable nor announced as pressable. The caller gives it
 * `role`, `tabIndex` and the key handlers, or swaps the element with `render` (`<Action.Root render={<a href />} />`).
 * Disable it with `aria-disabled`.
 */
function Root<Element extends React.ElementType = 'div'>(props: Root.Props<Element>): React.JSX.Element;
function Root(props: Root.Props): React.JSX.Element {
  return renderAction({ ...props, interactive: true });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Action.Root.Props`
namespace Root {
  export type Props<Element extends React.ElementType = 'div'> = ActionProps<Element>;
}

/** The side of the action an addon sits on. */
type ActionAddonAlign = 'start' | 'end';

type ActionAddonProps = useRender.ComponentProps<'div'> & {
  /**
   * The end of the action the addon is placed at, whatever its place among the children, and the side the action pads.
   * Without it the order decides: the first child leads, one after the content trails.
   */
  align?: ActionAddonAlign;
};

/**
 * A leading or trailing slot of an `Action` (an icon, a badge, an avatar). Its height is the control step one below
 * the action's size (`--action-addon-height`), and its width follows its content. The side it sits on follows its
 * order among the children (`align` overrides it), and the action pads that side by
 * `(action height - addon height) / 2`, so the addon is as far from the edge as from the top and the bottom.
 * A padding prop of the action wins over that inset.
 */
function Addon({ align, className, render, ...props }: Addon.Props): React.JSX.Element {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className,
        'data-action': 'addon',
        'data-align': align,
      } as React.ComponentProps<'div'>,
      props
    ),
    render,
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Action.Addon.Props`
namespace Addon {
  export type Props = ActionAddonProps;
}

export { Addon, Box, Root };
export type {
  ActionAddonAlign as AddonAlign,
  ActionFlush as Flush,
  ActionGap as Gap,
  ActionHeight as Height,
  ActionPadding as Padding,
  ActionRadius as Radius,
  ActionShape as Shape,
  ActionSize as Size,
  ActionUnderline as Underline,
};
