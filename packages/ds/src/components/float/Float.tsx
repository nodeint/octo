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
  inset: 'var(--inset)',
  xs: 'var(--surface-space-xs)',
  sm: 'var(--surface-space-sm)',
  md: 'var(--surface-space-md)',
  lg: 'var(--surface-space-lg)',
};

function resolveOffset(offset: FloatOffset | undefined): string | undefined {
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
  return (
    <Box
      data-float="root"
      className={className}
      style={{
        '--float-offset-x': resolveOffset(offsetX ?? offset),
        '--float-offset-y': resolveOffset(offsetY ?? offset),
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
