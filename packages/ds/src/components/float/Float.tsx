import type * as React from 'react';

import { Box } from '../box';

type FloatPlacement =
  | 'top-start'
  | 'top-center'
  | 'top-end'
  | 'middle-start'
  | 'middle-center'
  | 'middle-end'
  | 'bottom-start'
  | 'bottom-center'
  | 'bottom-end';

/**
 * A named distance, or any CSS length. `inset` is the padding the nearest container gives its children;
 * the sizes are the surface space scale.
 */
type FloatOffset = 'inset' | 'xs' | 'sm' | 'md' | 'lg' | (string & {});

const OFFSET_TOKENS: Record<string, string> = {
  xs: 'var(--space-xs)',
  sm: 'var(--space-sm)',
  md: 'var(--space-md)',
  lg: 'var(--space-lg)',
};

/** `inset` is the padding of the side the element is anchored to; a `center` axis ignores the offset. */
function resolveOffset(offset: FloatOffset | undefined, insetSide: string): string | undefined {
  if (offset === 'inset') {
    return `var(--inset-${insetSide})`;
  }
  return offset === undefined ? undefined : OFFSET_TOKENS[offset] ?? offset;
}

type FloatProps = Box.Props & {
  /** Which edge, corner or center of the container the element's own center sits on. Default `top-end`. */
  placement?: FloatPlacement;
  /**
   * Puts the element's edge, not its center, on the anchor: it sits inside the container, and an offset is the
   * distance from the container's edge. Default `false`.
   */
  inside?: boolean;
  /** Moves the element inward along the inline axis: a named distance or any CSS length. Wins over `offset`. */
  offsetX?: FloatOffset;
  /** Moves the element inward along the block axis: a named distance or any CSS length. Wins over `offset`. */
  offsetY?: FloatOffset;
  /** Moves the element along both axes: a named distance or any CSS length. */
  offset?: FloatOffset;
};

/**
 * Anchors an element to an edge, corner or center of its container, with the element's own center on that point.
 * The container must be positioned (`position: relative`). `Float` does not take space in the container.
 * It follows the writing direction: `start` and `end` flip in right-to-left text.
 * An offset moves the element inward from its edge, so a negative one moves it outward; a `center` axis ignores it.
 */
function Float({
  placement = 'top-end',
  offsetX,
  offsetY,
  offset,
  inside = false,
  className,
  style,
  ...props
}: Float.Props): React.JSX.Element {
  const [block = 'top', inline = 'end'] = placement.split('-');
  const blockSide = block === 'bottom' ? 'block-end' : 'block-start';
  const inlineSide = inline === 'end' ? 'inline-end' : 'inline-start';
  return (
    <Box
      data-float="root"
      className={className}
      style={{
        '--float-offset-x': resolveOffset(offsetX ?? offset, inlineSide),
        '--float-offset-y': resolveOffset(offsetY ?? offset, blockSide),
        ...style,
      } as React.CSSProperties}
      data-float-placement={placement}
      data-float-inside={inside || undefined}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Float.Props`
namespace Float {
  export type Props = FloatProps;
  export type Offset = FloatOffset;
  export type Placement = FloatPlacement;
}

export { Float };
