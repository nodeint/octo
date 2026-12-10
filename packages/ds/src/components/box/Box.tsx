import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { toBoxState } from '../../lib/box-state';
import { paintName, resolveSurfacePaint, type SurfacePaint } from '../../lib/paint';
import { cn } from '../../lib/utils';
import type {
  BoxBleed,
  BoxBordered,
  BoxBorderSide,
  BoxBorderType,
  BoxBorderWidth,
  BoxGap,
  BoxMaxHeight,
  BoxOverflow,
  BoxPadding,
  BoxPaddingProps,
  BoxPaddingSide,
  BoxPosition,
  BoxRadius,
  BoxShadow,
  BoxSize,
  BoxStyleProps,
  BoxWidth,
  BoxZ,
} from '../../types';

/**
 * Without `variant`, `tone` and `emphasis` the box is not painted. `variant` takes the paint of one preset pair;
 * `tone` with `emphasis` takes the paint of that pair.
 */
type BoxPaint = SurfacePaint

type BoxBaseProps<Element extends React.ElementType = 'div'> = useRender.ComponentProps<Element>
  & BoxPaint
  & BoxStyleProps
  & BoxPaddingProps
  & {
    /**
     * The width, a step of the `--surface-w-*` scale, `full`, or `anchor` for the width of the anchor of a popup
     * (`--anchor-width`, at least `--surface-w-sm`). Ignored while `bleed` covers the inline axis.
     */
    width?: BoxWidth;
    /** The height, a step of the `--surface-h-*` scale or `full`. */
    height?: BoxSize;
    /**
     * The tallest the box grows: a step of the `--surface-h-*` scale, `full`, or `available` for the space a popup has
     * left in the viewport (`--available-height`). Pair with `overflowY` to scroll.
     */
    maxHeight?: BoxMaxHeight;
    /** The space between children. Takes effect on a flex or grid box, such as Stack and Grid. */
    gap?: BoxGap;
  };

/**
 * `Element` is the tag the box renders (`div` by default). It types the native props of that tag, so
 * `<Box<'fieldset'> render={<fieldset />} disabled>` accepts `disabled`. `render` still swaps the element at run time.
 */
type BoxProps<Element extends React.ElementType = 'div'> = BoxBaseProps<Element>;

/** The paint name and the border edge a box draws: its own `bordered`, else the one its paint carries. */
function resolveBoxPaint(
  input: BoxPaint,
  bordered: BoxBordered | undefined
): { paint: string | undefined; edge: BoxBordered | undefined } {
  if (input.variant === undefined && input.tone === undefined) {
    return { paint: undefined, edge: bordered };
  }
  const resolved = resolveSurfacePaint(input, 'primary');
  return { paint: paintName(resolved), edge: bordered ?? (resolved.bordered ? true : undefined) };
}

function BoxRoot({
  variant,
  tone,
  emphasis,
  bleed,
  width,
  height,
  maxHeight,
  radius,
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
  bordered,
  borderWidth,
  borderType,
  className,
  render,
  ...props
}: BoxProps): React.JSX.Element {
  const { paint, edge } = resolveBoxPaint({ variant, tone, emphasis }, bordered);
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>({ className: cn('box', className) } as React.ComponentProps<'div'>, props),
    state: toBoxState({
      paint,
      edge,
      bleed,
      width,
      height,
      maxHeight,
      radius,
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
 * `Box` types its props from the tag it renders. The implementation cannot narrow that,
 * so the signature is declared here.
 */
type BoxComponent = <Element extends React.ElementType = 'div'>(props: BoxProps<Element>) => React.JSX.Element;

const Box = BoxRoot as BoxComponent;

export { Box };
export type {
  BoxBleed,
  BoxBordered,
  BoxBorderSide,
  BoxBorderType,
  BoxBorderWidth,
  BoxGap,
  BoxOverflow,
  BoxPadding,
  BoxPaddingSide,
  BoxPaint,
  BoxPosition,
  BoxProps,
  BoxRadius,
  BoxShadow,
  BoxSize,
  BoxWidth,
  BoxZ,
};
