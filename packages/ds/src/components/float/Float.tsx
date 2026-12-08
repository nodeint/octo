import type * as React from 'react';

import { cn } from '../../lib/utils';
import { Box, type BoxProps } from '../box/Box';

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

type FloatProps = BoxProps & {
  /** Which edge, corner or center of the container the element's own center sits on. Default `top-end`. */
  placement?: FloatPlacement;
  /**
   * Puts the element's edge, not its center, on the anchor: it sits inside the container, and an offset is the
   * distance from the container's edge. Default `false`.
   */
  inside?: boolean;
  /** Moves the element inward along the inline axis, as any CSS length. Wins over `offset`. */
  offsetX?: string;
  /** Moves the element inward along the block axis, as any CSS length. Wins over `offset`. */
  offsetY?: string;
  /** Moves the element along both axes, as any CSS length. */
  offset?: string;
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
}: FloatProps): React.JSX.Element {
  return (
    <Box
      className={cn('float', className)}
      style={{
        '--float-offset-x': offsetX ?? offset,
        '--float-offset-y': offsetY ?? offset,
        ...style,
      } as React.CSSProperties}
      data-slot="float"
      data-float-placement={placement}
      data-float-inside={inside || undefined}
      {...props}
    />
  );
}

export { Float };
export type { FloatPlacement, FloatProps };
