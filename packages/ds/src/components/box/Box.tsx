import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import type { FlexItem } from '../../lib/flex';
import { paintName, resolveSurfacePaint, type SurfacePaint } from '../../lib/paint';
import { cn } from '../../lib/utils';

/** A corner step; `0` squares the corner, including one that `radius` or a side would round. */
type BoxRadius = 'xs' | 'sm' | 'md' | 'lg' | '0';
/** `top`, `right`, `bottom` and `left` are physical edges; `start` and `end` follow the writing direction. */
type BoxBorderSide = 'top' | 'right' | 'bottom' | 'left' | 'start' | 'end';

/** The border width step; `0` removes the border. */
type BoxBorderWidth = '0' | 'thin' | 'thick';
type BoxBorderType = 'solid' | 'dashed' | 'dotted';

/**
 * `true` draws every edge; a side draws that one edge; `false` removes the border a preset draws.
 * Without it the box draws no border, except a preset that carries one (`variant="outline"`).
 */
type BoxBordered = boolean | BoxBorderSide;
type BoxShadow = 'none' | 'resting' | 'raised' | 'floating' | 'overlay';
/** A step of the gap scale; `0` removes the gap. */
type BoxGap = 0 | '0' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';

/**
 * A step of the stacking scale (`--z-*`). It orders a box over its siblings only when the box is positioned
 * or is a flex or grid item.
 */
type BoxZ = 'base' | 'raised' | 'chrome' | 'floating' | 'top';

/** The CSS `position`. A positioned box anchors a `Float` and takes `z`. */
type BoxPosition = 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';

/** What a box does with content that overflows it. `clip` crops without making a scroll container. */
type BoxOverflow = 'visible' | 'hidden' | 'clip' | 'auto' | 'scroll';

type BoxPadding = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/**
 * A side or axis takes a step, `0` to clear the padding that `p` or an axis would give it,
 * or `inset` to pad with the surrounding container's `--inset`.
 */
type BoxPaddingSide = BoxPadding | '0' | 'inset';

/**
 * Which sides cancel the padding of the surrounding container (`--inset`).
 * `x`, `y` and `all` take both sides of an axis or every side; `top`, `bottom`, `start` and `end` take one side
 * (block start, block end, inline start, inline end).
 */
type BoxBleed = 'x' | 'y' | 'all' | 'top' | 'bottom' | 'start' | 'end';

/** A step of the box size scale (`--surface-w-*` on width, `--surface-h-*` on height), or `full` for 100%. */
type BoxSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | 'full';

/**
 * Without `variant`, `tone` and `emphasis` the box is not painted. `variant` takes the paint of one preset pair;
 * `tone` with `emphasis` takes the paint of that pair.
 */
type BoxPaint = SurfacePaint

type BoxBaseProps<Element extends React.ElementType = 'div'> = useRender.ComponentProps<Element> & BoxPaint & {
  /**
   * Extends the box to the edges of the container that pads it, by a negative margin of `--inset`.
   * The container declares `--inset` with the same value as its padding; without one the bleed is 0.
   * The box does not pad itself again; give it its own padding to keep content aligned.
   * A list bleeds every side it names, such as `['x', 'top']` for a band that reaches the top and both sides.
   * A bleed over the inline axis (`x`, `all`) sizes the box by its margins and wins over `width`.
   */
  bleed?: BoxBleed | readonly BoxBleed[];
  /** The width, a step of the `--surface-w-*` scale or `full`. Ignored while `bleed` covers the inline axis. */
  width?: BoxSize;
  /** The height, a step of the `--surface-h-*` scale or `full`. */
  height?: BoxSize;
  /** The corner radius step on every corner. */
  radius?: BoxRadius;
  /** The block start side: its two corners. Wins over `radius`. */
  radiusTop?: BoxRadius;
  /** The block end side: its two corners. Wins over `radius`. */
  radiusBottom?: BoxRadius;
  /** The inline start side: its two corners. Wins over `radius`. */
  radiusStart?: BoxRadius;
  /** The inline end side: its two corners. Wins over `radius`. */
  radiusEnd?: BoxRadius;
  /** The block start, inline start corner. Wins over a side and `radius`. */
  radiusTopStart?: BoxRadius;
  /** The block start, inline end corner. Wins over a side and `radius`. */
  radiusTopEnd?: BoxRadius;
  /** The block end, inline start corner. Wins over a side and `radius`. */
  radiusBottomStart?: BoxRadius;
  /** The block end, inline end corner. Wins over a side and `radius`. */
  radiusBottomEnd?: BoxRadius;
  /** The background token. Also sets `--surface` for descendants. */
  /** The elevation role; `none` clears an inherited elevation. */
  shadow?: BoxShadow;
  /** The stacking step. Takes effect on a positioned box or a flex or grid item; see `BoxZ`. */
  z?: BoxZ;
  /** The positioning scheme. `relative` makes the box the anchor of a `Float` inside it. */
  position?: BoxPosition;
  /** Clipping or scrolling of overflowing content on both axes. `overflowX` and `overflowY` win over it. */
  overflow?: BoxOverflow;
  /** Overflow on the inline axis. Wins over `overflow`. */
  overflowX?: BoxOverflow;
  /** Overflow on the block axis. Wins over `overflow`. */
  overflowY?: BoxOverflow;
  /** The flex item sizing of the box inside a flex container. */
  flex?: FlexItem;
  /** The space between children. Takes effect on a flex or grid box, such as Stack and Grid. */
  gap?: BoxGap;
  /**
   * The padding step on every side. Also sets `--inset` for descendants, so a Box `bleed` inside cancels it.
   * `inset` pads with the `--inset` of the surrounding container (0 when none declares one) and leaves it unchanged,
   * so a box that bleeds to the container edge can keep its content aligned: `<Box bleed="x" px="inset">`.
   */
  p?: BoxPadding | 'inset';
  /** The inline axis, both start and end. Wins over `p`. */
  px?: BoxPaddingSide;
  /** The block axis, both top and bottom. Wins over `p`. */
  py?: BoxPaddingSide;
  /** The block start side. Wins over `py` and `p`. */
  pt?: BoxPaddingSide;
  /** The block end side. Wins over `py` and `p`. */
  pb?: BoxPaddingSide;
  /** The inline start side. Wins over `px` and `p`. */
  ps?: BoxPaddingSide;
  /** The inline end side. Wins over `px` and `p`. */
  pe?: BoxPaddingSide;
  /**
   * The border, drawn in the paint's border color (the base border color when unpainted).
   * Without it the box has no border, except a preset that carries one (`variant="outline"`); `false` removes that one.
   */
  bordered?: BoxBordered;
  /** The border width, used by `bordered`. Default `thin`. */
  borderWidth?: BoxBorderWidth;
  /** The border style, used by `bordered`. Default `solid`. */
  borderType?: BoxBorderType;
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
    state: {
      'paint': paint,
      'box-bleed': Array.isArray(bleed) ? bleed.join(' ') : bleed,
      'box-width': width,
      'box-height': height,
      'box-radius': radius,
      'box-radius-top': radiusTop,
      'box-radius-bottom': radiusBottom,
      'box-radius-start': radiusStart,
      'box-radius-end': radiusEnd,
      'box-radius-top-start': radiusTopStart,
      'box-radius-top-end': radiusTopEnd,
      'box-radius-bottom-start': radiusBottomStart,
      'box-radius-bottom-end': radiusBottomEnd,
      'box-shadow': shadow,
      'box-z': z,
      'box-position': position,
      'box-overflow': overflow,
      'box-overflow-x': overflowX,
      'box-overflow-y': overflowY,
      'flex': flex,
      'box-gap': gap,
      'box-p': p,
      'box-px': px,
      'box-py': py,
      'box-pt': pt,
      'box-pb': pb,
      'box-ps': ps,
      'box-pe': pe,
      'box-bordered': edge === true ? 'all' : edge || undefined,
      'box-border-width': borderWidth,
      'box-border-type': borderType,
    },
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
  BoxZ,
};
