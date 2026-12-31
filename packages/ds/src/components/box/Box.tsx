import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { toBoxState } from '../../lib/box-state';
import { resolveSurfacePaint, type SurfaceEmphasis, type SurfacePaint, type SurfaceTone } from '../../lib/paint';
import type { Breakpoint } from '../../lib/responsive';
import type {
  BoxAlignSelf,
  BoxBleed,
  BoxBordered,
  BoxBorderSide,
  BoxBorderType,
  BoxBorderWidth,
  BoxDivided,
  BoxGap,
  BoxHeight,
  BoxMargin,
  BoxMarginProps,
  BoxOffset,
  BoxOverflow,
  BoxPadding,
  BoxPaddingProps,
  BoxPaddingSide,
  BoxPosition,
  BoxRadius,
  BoxStyleProps,
  BoxWidth,
  BoxZ,
  TextAlignment,
} from '../../types';

/**
 * Without `variant`, `tone` and `emphasis` the box is not painted. `variant` takes the paint of one preset pair.
 * Without `variant`, a missing axis takes its default: `tone` is `base`, `emphasis` is `surface`.
 */
type BoxPaint = SurfacePaint & {
  /** Paints the box as the inverse of the page: a surface fill or text flips to the opposite color-scheme. */
  contrast?: boolean;
};

type BoxBaseProps<Element extends React.ElementType = 'div'> = useRender.ComponentProps<Element>
  & BoxPaint
  & BoxStyleProps
  & BoxPaddingProps
  & BoxMarginProps
  & {
    /**
     * Whether the box draws the shadow its emphasis sets. `false` turns it off; unset keeps the emphasis default.
     */
    shadow?: boolean;
    /**
     * The width, a step of the `--surface-w-*` scale, `full`, or `screen` for the width of the viewport. Ignored while
     * `bleed` covers the inline axis.
     */
    width?: BoxWidth;
    /**
     * The height, a step of the `--surface-h-*` scale, a `control-*` step of the `--control-h-*` scale, `full`, or
     * `screen` for the height of the viewport.
     */
    height?: BoxHeight;
    /**
     * The tallest the box grows: a step of the `--surface-h-*` scale, `full`, `screen` for the height of the viewport,
     * or `available` for the space a popup has left in the viewport (`--available-height`). Pair with `overflowY` to
     * scroll.
     */
    maxHeight?: BoxHeight | 'available';
    /** The widest the box grows: a step of the `--surface-w-*` scale, `full`, or `screen` for the viewport width. */
    maxWidth?: BoxWidth;
    /**
     * The narrowest the box shrinks: a `--surface-w-*` step, `full`, `screen` for the viewport width, or `0` to let a
     * flex or grid child shrink below its content.
     */
    minWidth?: BoxWidth | '0';
    /** The shortest the box shrinks: a `--surface-h-*` step, `full`, or `screen` for the viewport height. */
    minHeight?: BoxHeight;
    /** The space between children. Takes effect on a flex or grid box, such as Stack and Grid. */
    gap?: BoxGap;
    /** Aligns text within the box. Start and end follow the writing direction. */
    textAlign?: TextAlignment;
    /** Hides the box on a viewport narrower than the breakpoint. CSS only, so it holds before hydration. */
    hideBelow?: Breakpoint;
    /** Hides the box on a viewport as wide as the breakpoint or wider. CSS only, so it holds before hydration. */
    hideFrom?: Breakpoint;
    /**
     * Paints the box as glass: a blurred, translucent fill with a light stroke. `true` takes the `surface` glass
     * tokens; `action` and `field` take the tokens of those variants.
     */
    glass?: boolean | 'action' | 'field';
  };

/**
 * `Element` is the tag the box renders (`div` by default). It types the native props of that tag, so
 * `<Box<'fieldset'> render={<fieldset />} disabled>` accepts `disabled`. `render` still swaps the element at run time.
 */
type BoxProps<Element extends React.ElementType = 'div'> = BoxBaseProps<Element>;

/** The tone, emphasis and edge a box draws: its own `bordered`, else its paint. */
function resolveBoxPaint(
  input: BoxPaint,
  { bordered }: { bordered: BoxBordered | undefined }
): {
  tone: SurfaceTone | undefined
  emphasis: SurfaceEmphasis | undefined
  edge: BoxBordered | undefined
} {
  const isUnpainted = input.variant === undefined && input.tone === undefined && input.emphasis === undefined;
  if (isUnpainted) {
    return { tone: undefined, emphasis: undefined, edge: bordered };
  }
  const axes = input.variant === undefined
    ? { tone: input.tone ?? 'base', emphasis: input.emphasis ?? 'surface' } as const
    : input;
  const resolved = resolveSurfacePaint(axes, 'primary');
  return {
    tone: resolved.tone,
    emphasis: resolved.emphasis,
    edge: bordered ?? (resolved.bordered ? true : undefined),
  };
}

/** The `data-glass` of a box: `true` is the `surface` variant, a named variant is itself, no glass is none. */
function resolveBoxGlass(glass: boolean | 'action' | 'field' | undefined): string | undefined {
  if (glass === undefined || glass === false) {
    return undefined;
  }
  return glass === true ? 'surface' : glass;
}

/**
 * Takes the margin props out of the rest of the props, so they never reach the element as attributes.
 * `margin` is the state the recipe reads; `rest` is what the element gets.
 */
function splitMargin<P extends BoxMarginProps>(
  props: P
): { margin: BoxMarginProps, rest: Omit<P, keyof BoxMarginProps> } {
  const { m, mx, my, mt, mb, ms, me, ...rest } = props;
  return { margin: { m, mx, my, mt, mb, ms, me }, rest };
}

function Box<Element extends React.ElementType = 'div'>(props: Box.Props<Element>): React.JSX.Element;
function Box({
  variant, tone, emphasis, contrast, glass,
  bleed,
  width, height, maxWidth, maxHeight, minWidth, minHeight,
  radius,
  radiusTop,
  radiusBottom,
  radiusStart,
  radiusEnd,
  radiusTopStart,
  radiusTopEnd,
  radiusBottomStart,
  radiusBottomEnd,
  z,
  position, top, bottom,
  overflow,
  overflowX,
  overflowY,
  flex, alignSelf,
  gap,
  textAlign,
  hideBelow,
  hideFrom,
  p,
  px,
  py,
  pt,
  pb,
  ps,
  pe,
  bordered,
  borderWidth,
  borderType, divided,
  shadow,
  className, render,
  ...props
}: Box.Props): React.JSX.Element {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>({ 'data-box': 'root', 'data-box-scale': 'surface', 'data-glass': resolveBoxGlass(glass), 'data-box-shadow': shadow === false ? 'off' : 'on', className } as React.ComponentProps<'div'>, splitMargin(props).rest),
    state: toBoxState({
      ...resolveBoxPaint({ variant, tone, emphasis }, { bordered }),
      contrast,
      ...splitMargin(props).margin,
      bleed,
      width, height, maxWidth, maxHeight, minWidth, minHeight,
      radius,
      radiusTop,
      radiusBottom,
      radiusStart,
      radiusEnd,
      radiusTopStart,
      radiusTopEnd,
      radiusBottomStart,
      radiusBottomEnd,
      z,
      position, top, bottom,
      overflow,
      overflowX,
      overflowY,
      flex, alignSelf,
      gap,
      textAlign,
      hideBelow,
      hideFrom,
      p,
      px,
      py,
      pt,
      pb,
      ps,
      pe,
      borderWidth,
      borderType, divided,
    }),
    render,
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Box.Props` and the prop value types
namespace Box {
  /** `Element` is the tag the box renders (`div` by default); it types the native props of that tag. */
  export type Props<Element extends React.ElementType = 'div'> = BoxProps<Element>;
  export type AlignSelf = BoxAlignSelf;
  export type Bleed = BoxBleed;
  export type Bordered = BoxBordered;
  export type BorderSide = BoxBorderSide;
  export type BorderType = BoxBorderType;
  export type BorderWidth = BoxBorderWidth;
  export type Divided = BoxDivided;
  export type Gap = BoxGap;
  export type Margin = BoxMargin;
  export type Offset = BoxOffset;
  export type Overflow = BoxOverflow;
  export type Padding = BoxPadding;
  export type PaddingSide = BoxPaddingSide;
  export type Paint = BoxPaint;
  export type Position = BoxPosition;
  export type Radius = BoxRadius;
  export type TextAlign = TextAlignment;
  export type Height = BoxHeight;
  export type Width = BoxWidth;
  export type Z = BoxZ;
}

export { Box };
