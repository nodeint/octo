/** The edge of the resized element that the handle sits on, in the writing direction. */
type ResizeEdge = 'start' | 'end'

/** The side of the screen the pointer moves to for the element to widen. */
type GrowDirection = 'left' | 'right'

type WidthLimits = Readonly<{ min: number, max: number }>

type DragInput = WidthLimits & Readonly<{
  grows: GrowDirection
  startWidth: number
  startX: number
  currentX: number
}>

type KeyInput = WidthLimits & Readonly<{
  grows: GrowDirection
  key: string
  width: number
  step: number
}>

/**
 * A handle widens its element when it moves away from it. The `end` edge is on the right, unless text runs from
 * right to left.
 */
function toGrowDirection(edge: ResizeEdge, isRightToLeft: boolean): GrowDirection {
  return (edge === 'end') === isRightToLeft ? 'left' : 'right';
}

/** Keeps a width inside the limits. */
function clampWidth(width: number, { min, max }: WidthLimits): number {
  return Math.min(Math.max(width, min), max);
}

/** The width after the handle is dragged from `startX` to `currentX`. */
function widthAfterDrag({ grows, startWidth, startX, currentX, min, max }: DragInput): number {
  const delta = currentX - startX;
  return clampWidth(grows === 'right' ? startWidth + delta : startWidth - delta, { min, max });
}

/** The width after a key on the handle, or `undefined` when the key does nothing. */
function widthAfterKey({ grows, key, width, step, min, max }: KeyInput): number | undefined {
  const growKey = grows === 'right' ? 'ArrowRight' : 'ArrowLeft';
  const shrinkKey = grows === 'right' ? 'ArrowLeft' : 'ArrowRight';
  switch (key) {
    case growKey:
      return clampWidth(width + step, { min, max });
    case shrinkKey:
      return clampWidth(width - step, { min, max });
    case 'Home':
      return min;
    case 'End':
      // Without a limit there is no widest width to jump to.
      return Number.isFinite(max) ? max : undefined;
    default:
      return undefined;
  }
}

export { clampWidth, toGrowDirection, widthAfterDrag, widthAfterKey };
export type { ResizeEdge };
