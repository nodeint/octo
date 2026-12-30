import type { FlexItem } from './lib/flex';

/** A corner step; `0` squares the corner, including one that `radius` or a side would round. */
type BoxRadius = 'xs' | 'sm' | 'md' | 'lg' | '0';
/** `top`, `right`, `bottom` and `left` are physical edges; `start` and `end` follow the writing direction. */
type BoxBorderSide = 'top' | 'right' | 'bottom' | 'left' | 'start' | 'end';

/** The border width step; `0` removes the border. */
type BoxBorderWidth = '0' | 'thin' | 'thick';
type BoxBorderType = 'solid' | 'dashed' | 'dotted';

/**
 * `true` draws every edge; a side draws that one edge; `false` removes the border a preset draws.
 * `overlay` draws every edge on top of the content, over its own box: it takes no layout space, so the box keeps its
 * size and the content can sit flush with the edge. Without it the box draws no border, except a preset that carries
 * one (`variant="outline"`).
 */
type BoxBordered = boolean | BoxBorderSide | 'overlay';
/** The axis a box separates its children along: `y` for stacked children, `x` for side by side ones. */
type BoxDivided = 'x' | 'y';
type BoxShadow = 'none' | 'resting' | 'raised' | 'floating' | 'overlay';
/** A step of the gap scale; `0` removes the gap. */
type BoxGap = 0 | '0' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';

/**
 * A step of the stacking scale (`--z-*`). It orders a box over its siblings only when the box is positioned
 * or is a flex or grid item.
 */
type BoxZ = 'base' | 'raised' | 'chrome' | 'floating' | 'top';

/** The CSS `position`. A positioned box anchors a `Float` and takes `z`. */
type BoxPosition = 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';

/** An offset from an edge of the containing block or, for a sticky box, of its scroll container. */
type BoxOffset = '0';

/** What a box does with content that overflows it. `clip` crops without making a scroll container. */
type BoxOverflow = 'visible' | 'hidden' | 'clip' | 'auto' | 'scroll';

/** Inline text alignment. Start and end follow the writing direction. */
type TextAlignment = 'start' | 'center' | 'end';

/** Where a flex or grid item sits on the cross axis. Start and end follow the writing direction. */
type BoxAlignSelf = 'start' | 'center' | 'end' | 'stretch' | 'baseline';

type BoxPadding = 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/**
 * A side or axis takes a step, `0` to clear the padding that `p` or an axis would give it,
 * or `inset` to pad with the surrounding container's padding on that side (`--inset-*`).
 */
type BoxPaddingSide<Step extends string = BoxPadding> = Step | '0' | 'inset';

/**
 * Which sides cancel the padding of the surrounding container (`--inset-*`).
 * `x`, `y` and `all` take both sides of an axis or every side; `top`, `bottom`, `start` and `end` take one side
 * (block start, block end, inline start, inline end).
 */
type BoxBleed = 'x' | 'y' | 'all' | 'top' | 'bottom' | 'start' | 'end';

/**
 * A box width, shared by `width`, `maxWidth` and `minWidth`: a step of the `--surface-w-*` scale, `full` for 100%,
 * `screen` for the width of the viewport, or `hug` for the width of the content.
 */
type BoxWidth = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | 'full' | 'screen' | 'hug';

/**
 * A box height, shared by `height`, `maxHeight` and `minHeight`: a step of the `--surface-h-*` scale, a `control-*`
 * step of the `--control-h-*` scale, `full` for 100%, or `screen` for the height of the viewport.
 */
type BoxHeight =
  | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  | 'control-xs' | 'control-sm' | 'control-md' | 'control-lg'
  | 'full' | 'screen';

/**
 * The props every box-like component takes whatever its scales: the box model, the position and the border.
 * The padding, gap, width and height scales differ per component and are declared beside it.
 */
type BoxStyleProps = {
  /**
   * Extends the box to the edges of the container that pads it, by a negative margin of its padding on that side.
   * The container declares `--inset-block-start`, `--inset-block-end`, `--inset-inline-start` and
   * `--inset-inline-end` with the same values as its padding; without one the bleed is 0.
   * A box that pads a side itself and also bleeds it cancels its own padding, not the container's.
   * The box does not pad itself again; give it its own padding to keep content aligned.
   * A list bleeds every side it names, such as `['x', 'top']` for a band that reaches the top and both sides.
   * A bleed over the inline axis (`x`, `all`) sizes the box by its margins and wins over `width`.
   */
  bleed?: BoxBleed | readonly BoxBleed[];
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
  /** The elevation role; `none` clears an inherited elevation. */
  shadow?: BoxShadow;
  /** The stacking step. Takes effect on a positioned box or a flex or grid item; see `BoxZ`. */
  z?: BoxZ;
  /** The positioning scheme. `relative` makes the box the anchor of a `Float` inside it. */
  position?: BoxPosition;
  /** The CSS `top`. A `sticky` box sticks to that edge once it gets an offset. */
  top?: BoxOffset;
  /** The CSS `bottom`. */
  bottom?: BoxOffset;
  /** Clipping or scrolling of overflowing content on both axes. `overflowX` and `overflowY` win over it. */
  overflow?: BoxOverflow;
  /** Overflow on the inline axis. Wins over `overflow`. */
  overflowX?: BoxOverflow;
  /** Overflow on the block axis. Wins over `overflow`. */
  overflowY?: BoxOverflow;
  /** The flex item sizing of the box inside a flex container. */
  flex?: FlexItem;
  /** The cross axis alignment of the box inside a flex or grid container. Wins over the container's alignment. */
  alignSelf?: BoxAlignSelf;
  /**
   * The border, drawn in the paint's border color (the base border color when unpainted).
   * Without it the box has no border, except a preset that carries one (`variant="outline"`); `false` removes that one.
   */
  bordered?: BoxBordered;
  /** The border width, used by `bordered`. Default `thin`. */
  borderWidth?: BoxBorderWidth;
  /** The border style, used by `bordered`. Default `solid`. */
  borderType?: BoxBorderType;
  /**
   * A line between the direct children, none after the last: `y` under each child but the last, `x` after each child
   * but the last (the inline end edge, so it follows the writing direction). Drawn in the border color, width and type
   * of `bordered`, so it does not double the box's own border at the ends.
   */
  divided?: BoxDivided;
};

/** The padding props over one scale of steps. */
type BoxPaddingProps<Step extends string = BoxPadding> = {
  /**
   * The padding step on every side. Also sets the `--inset-*` values for descendants, so a Box `bleed` inside
   * cancels it. `inset` pads with the `--inset-*` of the surrounding container (0 when none declares one) and leaves
   * them unchanged, so a box that bleeds to the container edge can keep its content aligned:
   * `<Box bleed="x" px="inset">`.
   */
  p?: Step | 'inset';
  /** The inline axis, both start and end. Wins over `p`. */
  px?: BoxPaddingSide<Step>;
  /** The block axis, both top and bottom. Wins over `p`. */
  py?: BoxPaddingSide<Step>;
  /** The block start side. Wins over `py` and `p`. */
  pt?: BoxPaddingSide<Step>;
  /** The block end side. Wins over `py` and `p`. */
  pb?: BoxPaddingSide<Step>;
  /** The inline start side. Wins over `px` and `p`. */
  ps?: BoxPaddingSide<Step>;
  /** The inline end side. Wins over `px` and `p`. */
  pe?: BoxPaddingSide<Step>;
};

/**
 * A margin step: the padding steps of the container scale (`--space-*`), `0`, or `auto` to center on the inline axis
 * or push an item to the end of a flex line. Margins are never negative here: `bleed` and `flush` cancel a padding.
 */
type BoxMargin = BoxPadding | '0' | 'auto';

/**
 * The margin props. A side wins over its axis, and an axis wins over `m`, as the padding props do. A margin prop
 * wins over `bleed` and `flush` on the same side.
 */
type BoxMarginProps = {
  /** The margin on every side. */
  m?: BoxMargin;
  /** The inline axis, both start and end. Wins over `m`. */
  mx?: BoxMargin;
  /** The block axis, both top and bottom. Wins over `m`. */
  my?: BoxMargin;
  /** The block start side. Wins over `my` and `m`. */
  mt?: BoxMargin;
  /** The block end side. Wins over `my` and `m`. */
  mb?: BoxMargin;
  /** The inline start side. Wins over `mx` and `m`. */
  ms?: BoxMargin;
  /** The inline end side. Wins over `mx` and `m`. */
  me?: BoxMargin;
};

export type {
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
  BoxShadow,
  BoxStyleProps,
  BoxWidth,
  BoxZ,
  TextAlignment,
};
