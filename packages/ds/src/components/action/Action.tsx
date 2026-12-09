import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { type ActionPaint, resolveActionPaint } from '../../lib/action';
import { toBoxState } from '../../lib/box-state';
import { paintName } from '../../lib/paint';
import { cn } from '../../lib/utils';
import type { BoxBordered, BoxPaddingProps, BoxRadius, BoxSize, BoxStyleProps } from '../../types';
import type { FlexJustify } from '../flex/Flex';

/**
 * A size is a preset of height, inline inset, gap, radius and text step (`--action-*` in components/action/Action.css).
 * A height, padding, gap or radius prop wins over the part of the preset it names.
 */
type ActionSize = 'xs' | 'sm' | 'md' | 'lg';

/** A step of the action inset scale (`--action-inset-*`). */
type ActionPadding = 'xs' | 'sm' | 'md' | 'lg';

/** A step of the control gap scale (`--control-gap-*`); `0` removes the gap. */
type ActionGap = 0 | '0' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** A step of the control height scale (`--control-height-*`), or `full` for 100%. */
type ActionHeight = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

/** The row shapes the action recipe lays out: a row with its inset, an icon-only square, or the label alone. */
type ActionShape = 'default' | 'icon' | 'text';

/** `adaptive` rounds the action concentrically with the Box around it; else a step of `--action-radius-*`. */
type ActionRadius = BoxRadius | 'adaptive';

/** When the label of a `text` shape is underlined. */
type ActionUnderline = 'none' | 'hover' | 'always';

type ActionBaseProps<Element extends React.ElementType = 'div'> = useRender.ComponentProps<Element>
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
    /** Aligns the contents along the main axis. Defaults to center. */
    justify?: FlexJustify;
    /** The corner radius on every corner. */
    radius?: ActionRadius;
    /** The width, a step of the `--surface-w-*` scale or `full`. */
    width?: BoxSize;
    /** The height, a step of the `--control-height-*` scale or `full`. */
    height?: ActionHeight;
    /** The space between children, a step of the `--control-gap-*` scale. */
    gap?: ActionGap;
  };

/**
 * `Element` is the tag the action renders (`div` by default). It types the native props of that tag, so
 * `<Action<'a'> render={<a />} href="/">` accepts `href`. `render` still swaps the element at run time.
 */
type ActionProps<Element extends React.ElementType = 'div'> = ActionBaseProps<Element>;

/** The paint name and the border edge an action draws. Without `variant`, `tone` and `emphasis` it is `default`. */
function resolveActionBoxPaint(
  input: { variant?: ActionPaint['variant'], tone?: ActionPaint['tone'], emphasis?: ActionPaint['emphasis'] },
  bordered: BoxBordered | undefined
): { paint: string, edge: BoxBordered | undefined } {
  const resolved = resolveActionPaint(input, 'default');
  return { paint: paintName(resolved), edge: bordered ?? (resolved.bordered ? true : undefined) };
}

type ActionOwn = {
  className: string | undefined
  paint: string
  edge: BoxBordered | undefined
  size: ActionSize | undefined
  shape: ActionShape | undefined
  justify: FlexJustify | undefined
  underline: ActionUnderline | undefined
  radius: ActionRadius | undefined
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
    'data-action-radius': own.radius === 'adaptive' ? 'adaptive' : undefined,
  };
  const defined = Object.entries(owned).filter(([name, value]) => value !== undefined || name === 'data-bordered');
  return {
    ...mergeProps<'div'>(
      {
        'className': cn('box', 'action', own.className),
        'data-slot': 'action',
        'data-box-scale': 'action',
      } as React.ComponentProps<'div'>,
      props
    ),
    ...Object.fromEntries(defined),
  };
}

/**
 * A `div` that a person can press, laid out like a `Box` but sized from the control and action scales:
 * padding reads `--action-inset-*`, gap `--control-gap-*`, height `--control-height-*`, radius and border width
 * `--action-*`. It takes the `action` recipe, so it has the hover, pressed, focus and disabled paint of a button.
 *
 * Accessibility contract: a `div` is neither focusable nor announced as pressable. The caller gives it
 * `role`, `tabIndex` and the key handlers, or swaps the element with `render` (`<Action render={<a href />} />`).
 * Disable it with `aria-disabled`.
 */
function ActionRoot({
  variant, tone, emphasis, size, shape, justify, underline, bleed, width, height,
  radius, radiusTop, radiusBottom, radiusStart, radiusEnd,
  radiusTopStart, radiusTopEnd, radiusBottomStart, radiusBottomEnd,
  shadow, z, position, overflow, overflowX, overflowY, flex, gap,
  p, px, py, pt, pb, ps, pe, bordered, borderWidth, borderType,
  className, render,
  ...props
}: ActionProps): React.JSX.Element {
  const { paint, edge } = resolveActionBoxPaint({ variant, tone, emphasis }, bordered);
  return useRender({
    defaultTagName: 'div',
    props: mergeActionProps({ className, paint, edge, size, shape, justify, underline, radius }, props),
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
 * `Action` types its props from the tag it renders. The implementation cannot narrow that,
 * so the signature is declared here.
 */
type ActionComponent = <Element extends React.ElementType = 'div'>(props: ActionProps<Element>) => React.JSX.Element;

const Action = ActionRoot as ActionComponent;

/** The side of the action an addon sits on. */
type ActionAddonPosition = 'start' | 'end';

type ActionAddonProps = useRender.ComponentProps<'div'> & {
  /**
   * The side the addon sits on; the action pads that side. Without it the order decides:
   * the first child leads, one after the content trails.
   */
  position?: ActionAddonPosition;
};

/**
 * A leading or trailing slot of an `Action` (an icon, a badge, an avatar). Its height is the control step one below
 * the action's size (`--action-addon-height`), and its width follows its content. The side it sits on follows its
 * order among the children (`position` overrides it), and the action pads that side by
 * `(action height - addon height) / 2`, so the addon is as far from the edge as from the top and the bottom.
 * A padding prop of the action wins over that inset.
 */
function ActionAddon({ position, className, render, ...props }: ActionAddonProps): React.JSX.Element {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        'className': cn('action-addon', className),
        'data-slot': 'action-addon',
        'data-position': position,
      } as React.ComponentProps<'div'>,
      props
    ),
    render,
  });
}

export { Action, ActionAddon };
export type {
  ActionAddonPosition,
  ActionAddonProps,
  ActionGap,
  ActionHeight,
  ActionPadding,
  ActionProps,
  ActionRadius,
  ActionShape,
  ActionSize,
  ActionUnderline,
};
