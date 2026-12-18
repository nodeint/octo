/** A rectangle in viewport coordinates. */
type Rect = Readonly<{ top: number, left: number, width: number, height: number }>

/** What `visibleScrollport` reads from a scroll container that is an element. */
type ElementScrollport = Readonly<{
  kind: 'element'
  /** `getBoundingClientRect()` of the container. */
  bounds: Rect
  clientTop: number
  clientLeft: number
  clientWidth: number
  clientHeight: number
}>

/** The document scroller: it has no rectangle of its own, only the layout viewport. */
type DocumentScrollport = Readonly<{ kind: 'document' }>

type ScrollportInput = Readonly<{
  container: ElementScrollport | DocumentScrollport
  /** The layout viewport: `documentElement.clientWidth` by `clientHeight`. */
  viewport: Readonly<{ width: number, height: number }>
}>

const EMPTY_RECT: Rect = { top: 0, left: 0, width: 0, height: 0 };

/** The part of `rect` that is inside `bounds`, or an empty rectangle when the two do not overlap. */
function intersect(rect: Rect, bounds: Rect): Rect {
  const top = Math.max(rect.top, bounds.top);
  const left = Math.max(rect.left, bounds.left);
  const bottom = Math.min(rect.top + rect.height, bounds.top + bounds.height);
  const right = Math.min(rect.left + rect.width, bounds.left + bounds.width);
  if (bottom <= top || right <= left) return { ...EMPTY_RECT, top, left };
  return { top, left, width: right - left, height: bottom - top };
}

/**
 * The part of a scroll container that shows content and is inside the window. An element leaves out its borders and
 * classic scrollbar (`clientTop`, `clientLeft`, `clientWidth`, `clientHeight`); the document is the layout viewport,
 * never the bounding rectangle of the whole page. The result is cut to the layout viewport.
 */
function visibleScrollport({ container, viewport }: ScrollportInput): Rect {
  const layoutViewport: Rect = { top: 0, left: 0, width: viewport.width, height: viewport.height };
  if (container.kind === 'document') return layoutViewport;
  const { bounds, clientTop, clientLeft, clientWidth, clientHeight } = container;
  return intersect(
    { top: bounds.top + clientTop, left: bounds.left + clientLeft, width: clientWidth, height: clientHeight },
    layoutViewport
  );
}

type TopInput = Readonly<{
  /** The placeholder, which holds the place of the content in the flow. */
  placeholder: Rect
  scrollport: Rect
  /** Distance from the top edge of the scrollport to the pinned element, in pixels. */
  offset: number
}>

/** Where a pinned element sits, in viewport coordinates. */
type Pin = Readonly<{ top: number, left: number, width: number }>

/**
 * Pins once the placeholder has scrolled above the offset line. The pin keeps the placeholder's horizontal position
 * and width. Returns `null` while the element stays in the flow.
 */
function decideTop({ placeholder, scrollport, offset }: TopInput): Pin | null {
  const line = scrollport.top + offset;
  if (placeholder.top >= line) return null;
  return { top: line, left: placeholder.left, width: placeholder.width };
}

type FocusInput = Readonly<{
  /** The focused element. */
  target: Rect
  /** The pinned element. */
  pinned: Rect
}>

/**
 * How far to scroll back for a focused element to end up just below the pinned element: the distance from the
 * target's top to the pinned element's bottom. It is `0` when the two do not overlap on both axes.
 */
function focusCorrection({ target, pinned }: FocusInput): number {
  const isInlineOverlap = target.left < pinned.left + pinned.width && target.left + target.width > pinned.left;
  const isBlockOverlap = target.top < pinned.top + pinned.height && target.top + target.height > pinned.top;
  if (!isInlineOverlap || !isBlockOverlap) return 0;
  return pinned.top + pinned.height - target.top;
}

export { decideTop, focusCorrection, visibleScrollport };
export type { Rect };
