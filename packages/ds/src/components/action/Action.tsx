import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { type ActionPaint, resolveActionPaint, withDefaultVariant } from '../../lib/action';
import { toBoxState } from '../../lib/box-state';
import { paintName } from '../../lib/paint';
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

/** A step of the control height scale (`--control-height-*`), `full` for 100%, or `auto` for the height of the content. */
type ActionHeight = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | 'auto';

/** The row shapes the action recipe lays out: a row with its inset, an icon-only square, or the label alone. */
type ActionShape = 'default' | 'icon' | 'text';

/** `adaptive` rounds the action concentrically with the Box around it; else a step of `--action-radius-*`. */
type ActionRadius = BoxRadius | 'adaptive';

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
type ActionBoxProps<Element extends React.ElementType = 'div'> = ActionBoxBaseProps<Element>;

/** An `Action` takes the props of an `ActionBox`: it differs by behavior, not by input. */
type ActionProps<Element extends React.ElementType = 'div'> = ActionBoxProps<Element>;

/** The paint name and the border edge an action draws. Without `variant`, `tone` and `emphasis` it is `default`. */
function resolveActionBoxPaint(
  input: { variant?: ActionPaint['variant'], tone?: ActionPaint['tone'], emphasis?: ActionPaint['emphasis'] },
  bordered: BoxBordered | undefined
): { paint: string, edge: BoxBordered | undefined } {
  const resolved = resolveActionPaint(input, 'default');
  return { paint: paintName(resolved), edge: bordered ?? (resolved.bordered ? true : undefined) };
}

type ActionOwn = {
  interactive: boolean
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
        'className': own.className,
        'data-action': 'root',
        'data-action-interactive': own.interactive ? '' : undefined,
        'data-box': 'root',
        'data-slot': own.interactive ? 'action' : 'action-box',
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
  variant, tone, emphasis, size, shape, justify, underline, bleed, width, height,
  radius, radiusTop, radiusBottom, radiusStart, radiusEnd,
  radiusTopStart, radiusTopEnd, radiusBottomStart, radiusBottomEnd,
  shadow, z, position, overflow, overflowX, overflowY, flex, gap,
  p, px, py, pt, pb, ps, pe, bordered, borderWidth, borderType,
  className, render,
  ...props
}: ActionProps & { interactive: boolean }): React.JSX.Element {
  const { paint, edge } = resolveActionBoxPaint({ variant, tone, emphasis }, bordered);
  return useRender({
    defaultTagName: 'div',
    props: mergeActionProps({ interactive, className, paint, edge, size, shape, justify, underline, radius }, props),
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
 * `Action` and `ActionBox` type their props from the tag they render. The implementation cannot narrow that,
 * so the signature is declared here.
 */
type ActionComponent = <Element extends React.ElementType = 'div'>(props: ActionProps<Element>) => React.JSX.Element;

type ActionBoxComponent = <Element extends React.ElementType = 'div'>(props: ActionBoxProps<Element>) => React.JSX.Element;

/**
 * A `div` laid out like a `Box` but sized from the control and action scales: padding reads `--action-inset-*`,
 * gap `--control-gap-*`, height `--control-height-*`, radius and border width `--action-*`. It paints like an
 * `Action` but is not pressable: no pointer, touch target, hover, pressed, focus or disabled paint. Use it for a
 * label, a chip or a status that must match the controls beside it. Without `variant` or `tone` it is `ghost`.
 */
function ActionBoxRoot(props: ActionBoxProps): React.JSX.Element {
  return renderAction({ ...withDefaultVariant(props, 'ghost'), interactive: false });
}

/**
 * An `ActionBox` that a person can press. It takes the `data-action-interactive` attribute, so it has the pointer, the
 * touch target and the hover, pressed, focus and disabled paint of a button.
 *
 * Accessibility contract: a `div` is neither focusable nor announced as pressable. The caller gives it
 * `role`, `tabIndex` and the key handlers, or swaps the element with `render` (`<Action render={<a href />} />`).
 * Disable it with `aria-disabled`.
 */
function ActionRoot(props: ActionProps): React.JSX.Element {
  return renderAction({ ...props, interactive: true });
}

const ActionBox = ActionBoxRoot as ActionBoxComponent;
const Action = ActionRoot as ActionComponent;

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
function ActionAddon({ align, className, render, ...props }: ActionAddonProps): React.JSX.Element {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className,
        'data-action': 'addon',
        'data-slot': 'action-addon',
        'data-align': align,
      } as React.ComponentProps<'div'>,
      props
    ),
    render,
  });
}

export { Action, ActionAddon, ActionBox };
export type {
  ActionAddonAlign,
  ActionAddonProps,
  ActionBoxProps,
  ActionGap,
  ActionHeight,
  ActionPadding,
  ActionProps,
  ActionRadius,
  ActionShape,
  ActionSize,
  ActionUnderline,
};
