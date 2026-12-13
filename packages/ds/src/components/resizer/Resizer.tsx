'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import * as React from 'react';

import { type ResizeEdge, toGrowDirection, widthAfterDrag, widthAfterKey } from '../../lib/resize-width';

/** How far one arrow key press moves the handle, in pixels. */
const KEYBOARD_STEP = 16;

type Drag = {
  startX: number
  startWidth: number
};

function toDirection(element: Element, edge: ResizeEdge): ReturnType<typeof toGrowDirection> {
  return toGrowDirection(edge, getComputedStyle(element).direction === 'rtl');
}

/**
 * The handle on an edge of a resizable element: a focusable separator that is dragged, or moved with the arrow keys,
 * Home and End. It holds no width of its own: it reports the next one, inside `min` and `max`. Place it in a positioned
 * parent and give it an `aria-label`.
 */
function Resizer({
  edge = 'end',
  value,
  min = 0,
  max = Number.POSITIVE_INFINITY,
  step = KEYBOARD_STEP,
  autoHide = true,
  onValueChange,
  onResizingChange,
  ...props
}: Resizer.Props): React.JSX.Element {
  const drag = React.useRef<Drag | null>(null);
  const [isResizing, setResizing] = React.useState(false);

  const setDrag = (next: Drag | null) => {
    drag.current = next;
    setResizing(next !== null);
    onResizingChange?.(next !== null);
  };

  const stop = () => {
    if (drag.current !== null) setDrag(null);
  };

  return (
    <div
      {...mergeProps<'div'>(
        {
          onPointerDown: (event) => {
            if (event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            setDrag({ startX: event.clientX, startWidth: value });
          },
          onPointerMove: (event) => {
            if (drag.current === null) return;
            onValueChange(widthAfterDrag({
              grows: toDirection(event.currentTarget, edge),
              startWidth: drag.current.startWidth,
              startX: drag.current.startX,
              currentX: event.clientX,
              min,
              max,
            }));
          },
          onPointerUp: stop,
          onPointerCancel: stop,
          onKeyDown: (event) => {
            const next = widthAfterKey({
              grows: toDirection(event.currentTarget, edge),
              key: event.key,
              width: value,
              step,
              min,
              max,
            });
            if (next === undefined) return;
            event.preventDefault();
            onValueChange(next);
          },
        },
        props
      )}
      role="separator"
      aria-orientation="vertical"
      aria-valuenow={Math.round(value)}
      aria-valuemin={min}
      aria-valuemax={Number.isFinite(max) ? max : undefined}
      tabIndex={0}
      data-resizer="root"
      data-edge={edge}
      data-auto-hide={autoHide ? '' : undefined}
      data-resizing={isResizing ? '' : undefined}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Resizer.Props`
namespace Resizer {
  export type Edge = ResizeEdge;
  export type Props = React.ComponentProps<'div'> & {
    /** The edge of the resized element the handle sits on, in the writing direction. Default `end`. */
    edge?: Edge
    /** The width in pixels now. */
    value: number
    /** The narrowest width. Default 0. */
    min?: number
    /** The widest width. Without one, End does nothing. */
    max?: number
    /** How far one arrow key press moves the handle, in pixels. Default 16. */
    step?: number
    /** Shows the line only on hover, focus and drag. Default `true`. */
    autoHide?: boolean
    /** Called with the next width while the handle is dragged or moved by a key. */
    onValueChange: (value: number) => void
    /** Called when a drag starts and ends. */
    onResizingChange?: (isResizing: boolean) => void
  };
}

export { Resizer };
