type SidebarSide = 'left' | 'right'

type WidthLimits = Readonly<{ min: number, max: number }>

type DragInput = WidthLimits & Readonly<{
  side: SidebarSide
  startWidth: number
  startX: number
  currentX: number
}>

type KeyInput = WidthLimits & Readonly<{
  side: SidebarSide
  key: string
  width: number
  step: number
}>

/** Keeps a width inside the limits. */
function clampWidth(width: number, { min, max }: WidthLimits): number {
  return Math.min(Math.max(width, min), max);
}

/**
 * The width after the rail is dragged. The rail sits on the edge that faces the main area, so moving it away
 * from the sidebar widens it: toward the end of the line for a left sidebar, toward the start for a right one.
 */
function widthAfterDrag({ side, startWidth, startX, currentX, min, max }: DragInput): number {
  const delta = currentX - startX;
  return clampWidth(side === 'left' ? startWidth + delta : startWidth - delta, { min, max });
}

/** The width after a key on the rail, or `undefined` when the key does nothing. */
function widthAfterKey({ side, key, width, step, min, max }: KeyInput): number | undefined {
  const growKey = side === 'left' ? 'ArrowRight' : 'ArrowLeft';
  const shrinkKey = side === 'left' ? 'ArrowLeft' : 'ArrowRight';
  switch (key) {
    case growKey:
      return clampWidth(width + step, { min, max });
    case shrinkKey:
      return clampWidth(width - step, { min, max });
    case 'Home':
      return min;
    case 'End':
      return max;
    default:
      return undefined;
  }
}

export { clampWidth, widthAfterDrag, widthAfterKey };
export type { SidebarSide };
