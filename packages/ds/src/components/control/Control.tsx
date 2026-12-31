import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { toBoxState } from '../../lib/box-state';
import {
  type ActionPaint,
  type ControlPaint,
  type ControlVariant,
  resolveControlPaint,
  withDefaultVariant,
} from '../../lib/control';
import type { FieldWidth } from '../../lib/field-width';
import type { SurfaceEmphasis, SurfaceTone } from '../../lib/paint';
import type { BoxMarginProps, BoxPaddingProps, BoxStyleProps } from '../../types';
import type { Box as BoxStyles } from '../box';
import type { Flex } from '../flex';

/**
 * A size is a preset of height, inline inset, gap, radius and text step (`--control-*` in
 * styles/recipes/control.css).
 * A height, padding, gap or radius prop wins over the part of the preset it names.
 */
type ActionSize = 'xs' | 'sm' | 'md' | 'lg';

/** A step of the action inset scale (`--control-inset-*`). */
type ActionPadding = 'xxs' | 'xs' | 'sm' | 'md' | 'lg';

/** A step of the control gap scale (`--control-gap-*`); `0` removes the gap. */
type ActionGap = ActionSize | 0 | '0';

/**
 * A step of the control height scale (`--control-h-*`), `full` for 100%,
 * or `auto` for the height of the content.
 */
type ActionHeight = ActionSize | 'full' | 'auto';

/** The row shapes the action recipe lays out: a row with its inset, an icon-only square, or the label alone. */
type ActionShape = 'default' | 'icon' | 'text';

/**
 * `adaptive` rounds the action concentrically with the Box around it; `pill` rounds the ends fully, so an icon
 * action is a circle; else a step of `--control-radius-*`.
 */
type ActionRadius = BoxStyles.Radius | 'adaptive' | 'pill';

/** The inline side whose padding the action pulls back with a negative margin; `x` is both. */
type ActionFlush = 'x' | 'start' | 'end';

/** When the label of a `text` shape is underlined. */
type ActionUnderline = 'none' | 'hover' | 'always';

type ActionBoxBaseProps<Element extends React.ElementType = 'div'> = useRender.ComponentProps<Element>
  & ActionPaint
  & {
    /** Paints the action as the inverse of the page: a surface fill or text flips to the opposite color-scheme. */
    contrast?: boolean;
    /** Whether the action draws the shadow its emphasis sets. `false` turns it off; unset keeps the default. */
    shadow?: boolean;
  }
  & Omit<BoxStyleProps, 'radius' | 'divided'>
  & BoxPaddingProps<ActionPadding>
  & BoxMarginProps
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
    /** The height, a step of the `--control-h-*` scale or `full`. */
    height?: ActionHeight;
    /** The space between children, a step of the `--control-gap-*` scale. */
    gap?: ActionGap;
  };

/**
 * `Element` is the tag the action renders (`div` by default). It types the native props of that tag, so
 * `<Control<'a'> render={<a />} href="/">` accepts `href`. `render` still swaps the element at run time.
 */
type ActionBoxProps<Element extends React.ElementType = 'div'> = ActionBoxBaseProps<Element>;

/** An `Control` takes the props of an `ActionBox`: it differs by behavior, not by input. */
type ActionProps<Element extends React.ElementType = 'div'> = ActionBoxProps<Element> & {
  /** Paints the action as glass: a blurred, translucent fill with a light stroke, from the `action` glass tokens. */
  glass?: boolean;
};

/**
 * The tone, emphasis and border edge of a control part (Action, Box, Field), from the shared control paint. `bordered`
 * wins over the preset's border, so a tone and emphasis pair draws none unless `bordered` asks for it.
 */
function resolveControlBoxPaint(
  input: ControlPaint,
  bordered: BoxStyles.Bordered | undefined,
  fallback: ControlVariant
): {
  paint: { tone: SurfaceTone, emphasis: SurfaceEmphasis }
  edge: BoxStyles.Bordered | undefined
} {
  const resolved = resolveControlPaint(input, fallback);
  return {
    paint: { tone: resolved.tone, emphasis: resolved.emphasis },
    edge: bordered ?? (resolved.bordered ? true : undefined),
  };
}

type ActionOwn = {
  interactive: boolean
  className: string | undefined
  paint: { tone: SurfaceTone, emphasis: SurfaceEmphasis }
  edge: BoxStyles.Bordered | undefined
  glass: 'action' | undefined
  shadow: boolean | undefined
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
    'data-tone': own.paint.tone,
    'data-emphasis': own.paint.emphasis,
    'data-bordered': own.edge ? true : undefined,
    'data-glass': own.glass,
    'data-box-shadow': own.shadow === false ? 'off' : 'on',
    'data-control-size': own.size,
    'data-shape': own.shape,
    'data-box-flex-justify': own.justify,
    'data-underline': own.underline,
    'data-action-flush': own.flush,
    'data-action-radius': own.radius === 'adaptive' || own.radius === 'pill' ? own.radius : undefined,
  };
  const defined = Object.entries(owned).filter(([name, value]) => value !== undefined || name === 'data-bordered');
  return {
    ...mergeProps<'div'>(
      {
        'className': own.className,
        'data-control': own.interactive ? 'action' : 'box',
        'data-action-interactive': own.interactive ? '' : undefined,
        'data-box-scale': 'action',
      } as React.ComponentProps<'div'>,
      props
    ),
    ...Object.fromEntries(defined),
  };
}

/** The props, the paint and the layout that `Control` and `ActionBox` share; `interactive` is the only difference. */
function renderAction({
  interactive,
  variant, tone, emphasis, contrast, size, shape, justify, underline, flush, bleed, width, height,
  radius, radiusTop, radiusBottom, radiusStart, radiusEnd,
  radiusTopStart, radiusTopEnd, radiusBottomStart, radiusBottomEnd,
  z, position, top, bottom, overflow, overflowX, overflowY, flex, alignSelf, gap,
  p, px, py, pt, pb, ps, pe, m, mx, my, mt, mb, ms, me, bordered, borderWidth, borderType,
  className, render, glass, shadow,
  ...props
}: ActionProps & { interactive: boolean }): React.JSX.Element {
  const resolved = resolveControlBoxPaint({ variant, tone, emphasis }, bordered, 'primary');
  const { paint, edge } = resolved;
  return useRender({
    defaultTagName: 'div',
    props: mergeActionProps(
      {
        interactive, className, paint, edge, size, shape, justify, underline, radius, flush,
        glass: glass ? 'action' : undefined,
        shadow,
      },
      props
    ),
    state: toBoxState({
      tone: paint.tone,
      emphasis: paint.emphasis,
      contrast,
      edge,
      bleed,
      width,
      height,
      radius: radius === 'adaptive' || radius === 'pill' ? undefined : radius,
      radiusTop,
      radiusBottom,
      radiusStart,
      radiusEnd,
      radiusTopStart,
      radiusTopEnd,
      radiusBottomStart,
      radiusBottomEnd,
      z,
      position,
      top, bottom,
      overflow,
      overflowX,
      overflowY,
      flex,
      alignSelf,
      gap,
      p,
      px,
      py,
      pt,
      pb,
      ps,
      pe,
      m,
      mx,
      my,
      mt,
      mb,
      ms,
      me,
      borderWidth,
      borderType,
    }),
    render,
  });
}

/**
 * A `div` laid out like a `Box` but sized from the control and action scales: padding reads `--control-inset-*`,
 * gap `--control-gap-*`, height `--control-h-*`, radius and border width `--control-*`. It paints like an
 * `Control` but is not pressable: no pointer, hover, pressed, focus or disabled paint. Use it for a
 * label, a chip or a status that must match the controls beside it. Without `variant` or `tone` it is `ghost`.
 */
function Box<Element extends React.ElementType = 'div'>(props: Box.Props<Element>): React.JSX.Element;
function Box(props: Box.Props): React.JSX.Element {
  return renderAction({ ...withDefaultVariant(props, 'ghost'), interactive: false });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Control.Box.Props`
namespace Box {
  export type Props<Element extends React.ElementType = 'div'> = ActionBoxProps<Element>;
}

/**
 * A `Control.Action` that a person can press. It takes the `data-action-interactive` attribute, so it has the pointer,
 * the hover, pressed, focus and disabled paint of a button.
 *
 * Accessibility contract: a `div` is neither focusable nor announced as pressable. The caller gives it
 * `role`, `tabIndex` and the key handlers, or swaps the element with `render`
 * (`<Control.Action render={<a href />} />`).
 * Disable it with `aria-disabled`.
 */
function Action<Element extends React.ElementType = 'div'>(props: Action.Props<Element>): React.JSX.Element;
function Action(props: Action.Props): React.JSX.Element {
  return renderAction({ ...props, interactive: true });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Control.Action.Props`
namespace Action {
  export type Props<Element extends React.ElementType = 'div'> = ActionProps<Element>;
}

/**
 * A text field: an input, a textarea, a select trigger or a combobox input. It paints the `control-field` emphasis
 * and takes its height, inset, gap and radius from the same size set as an action (`--control-*` in Control.css).
 * `render` names the element it becomes, such as `<input />` or a Base UI primitive; the field's attributes merge into
 * it.
 * Without `size` it takes the size of its parent. Its paint is the `field` variant unless it takes a `variant`, or a
 * `tone` with an `emphasis`, as an action does. It draws the border its paint draws; `bordered` overrides it, and
 * `bordered={false}` keeps the border's space without its color.
 */
function Field<Element extends React.ElementType = 'div'>(props: Field.Props<Element>): React.JSX.Element;
function Field({
  size, width, variant, tone, emphasis, bordered, glass, className, ref, render, ...props
}: Field.Props): React.JSX.Element {
  const resolved = resolveControlBoxPaint({ variant, tone, emphasis }, bordered, 'field');
  return useRender({
    defaultTagName: 'div',
    ref,
    render,
    props: {
      ...mergeProps<'div'>({ className } as React.ComponentProps<'div'>, props),
      'data-control': 'field',
      'data-glass': glass ? 'field' : undefined,
      'data-tone': resolved.paint.tone,
      'data-emphasis': resolved.paint.emphasis,
      'data-bordered': resolved.edge ? true : undefined,
      'data-control-size': size,
      'data-box-width': width,
    },
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Control.Field.Props`
namespace Field {
  export type Props<Element extends React.ElementType = 'div'> = Omit<useRender.ComponentProps<Element>, 'size' | 'width'> & ControlPaint & {
    /** The size of the field, a step of the control scale. Omitted, the field takes the size of its parent. */
    size?: ActionSize;
    /** `hug` fits the content; a step of the box size scale fixes the width. Omitted, the field fills its parent. */
    width?: FieldWidth;
    /** Draws the border, or not, in the paint's border color. Omitted, the paint decides. */
    bordered?: boolean;
    /** Paints the field as glass: a blurred, translucent fill with a light stroke, from the `field` glass tokens. */
    glass?: boolean;
  };
}

export { Action, Box, Field };
export type {
  ActionFlush as Flush,
  ActionGap as Gap,
  ActionHeight as Height,
  ActionPadding as Padding,
  ActionRadius as Radius,
  ActionShape as Shape,
  ActionSize as Size,
  ActionUnderline as Underline,
};
