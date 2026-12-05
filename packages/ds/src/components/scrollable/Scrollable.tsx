'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { cn } from '../../lib/utils';
import { Icon } from '../icon/Icon';

type ScrollableOrientation = 'horizontal' | 'vertical'
type ScrollableEdge = 'start' | 'end' | 'top' | 'bottom'

/** What the scrolling element must receive. Spread it on the one element that has `overflow`. */
type ScrollableViewportProps = {
  ref: (node: HTMLElement | null) => void
  className: string
  'data-scroll-axis': 'x' | 'y'
  'data-overflow-start': true | undefined
  'data-overflow-end': true | undefined
}

type ScrollableProps = Omit<React.ComponentProps<'div'>, 'children'> & {
  /** The axis that scrolls. Default `horizontal`. */
  orientation?: ScrollableOrientation
  /** Receives the element that scrolls, in addition to the frame's own use of it. */
  viewportRef?: React.Ref<HTMLElement>
  /**
   * An attribute that marks the current item (`aria-selected`, `aria-current`). When it changes anywhere in the
   * viewport, the item that carries it as `"true"` is scrolled into view.
   */
  revealAttribute?: string
  /** Renders the scrolling element, given the props it must receive. */
  children: (viewport: ScrollableViewportProps) => React.ReactNode
}

type Overflow = { start: boolean, end: boolean }

const EDGES: Record<ScrollableOrientation, readonly [ScrollableEdge, ScrollableEdge]> = {
  horizontal: ['start', 'end'],
  vertical: ['top', 'bottom'],
};

const AXIS: Record<ScrollableOrientation, 'x' | 'y'> = { horizontal: 'x', vertical: 'y' };

const EDGE_ICON: Record<ScrollableEdge, string> = {
  start: 'chevron-left',
  end: 'chevron-right',
  top: 'chevron-up',
  bottom: 'chevron-down',
};

/** Share of the viewport's length one arrow press scrolls. */
const SCROLL_STEP = 0.75;

/** Scroll offsets are fractional on some displays, so an end counts as reached within this many pixels. */
const EDGE_TOLERANCE_PX = 1;

/** Reads which ends still hide content. The offset is taken by its absolute value, so it holds in right-to-left. */
function measureOverflow(viewport: HTMLElement, orientation: ScrollableOrientation): Overflow {
  const isVertical = orientation === 'vertical';
  const offset = Math.abs(isVertical ? viewport.scrollTop : viewport.scrollLeft);
  const visible = isVertical ? viewport.clientHeight : viewport.clientWidth;
  const total = isVertical ? viewport.scrollHeight : viewport.scrollWidth;

  return {
    start: offset > EDGE_TOLERANCE_PX,
    end: offset + visible < total - EDGE_TOLERANCE_PX,
  };
}

/** A state updater that returns the previous value when nothing changed, so scrolling does not re-render. */
function keepIfSame(next: Overflow): (previous: Overflow) => Overflow {
  return (previous) => (previous.start === next.start && previous.end === next.end ? previous : next);
}

/** Tracks which ends of the viewport hide content, and keeps the current item in view. */
function useOverflow(
  viewportRef: React.RefObject<HTMLElement | null>,
  orientation: ScrollableOrientation,
  revealAttribute: string | undefined,
): Overflow {
  const [overflow, setOverflow] = useState<Overflow>({ start: false, end: false });

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return undefined;
    }

    const update = (): void => setOverflow(keepIfSame(measureOverflow(viewport, orientation)));
    const reveal = (): void => {
      viewport.querySelector(`[${revealAttribute}="true"]`)?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };

    update();
    viewport.addEventListener('scroll', update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(viewport);
    const current = new MutationObserver(reveal);
    if (revealAttribute) {
      current.observe(viewport, { attributes: true, attributeFilter: [revealAttribute], subtree: true });
    }

    return () => {
      viewport.removeEventListener('scroll', update);
      resize.disconnect();
      current.disconnect();
    };
  }, [viewportRef, orientation, revealAttribute]);

  return overflow;
}

/** Scrolls the viewport one step toward an edge; the inline edges follow the writing direction. */
function useScrollBy(
  viewportRef: React.RefObject<HTMLElement | null>,
  orientation: ScrollableOrientation,
): (edge: ScrollableEdge) => void {
  return useCallback((edge) => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }
    if (orientation === 'vertical') {
      const direction = edge === 'top' ? -1 : 1;
      viewport.scrollBy({ top: direction * viewport.clientHeight * SCROLL_STEP, behavior: 'smooth' });
      return;
    }
    const isRtl = getComputedStyle(viewport).direction === 'rtl';
    const isForward = (edge === 'end') !== isRtl;
    viewport.scrollBy({ left: (isForward ? 1 : -1) * viewport.clientWidth * SCROLL_STEP, behavior: 'smooth' });
  }, [viewportRef, orientation]);
}

/** Hands one node to a ref object or a callback, whichever the caller gave. */
function assignRef(ref: React.Ref<HTMLElement> | undefined, node: HTMLElement | null): void {
  if (typeof ref === 'function') {
    ref(node);
  } else if (ref) {
    Object.assign(ref, { current: node });
  }
}

/**
 * A frame around one scrolling element. The element fades out at each end that still hides content, and an arrow
 * over each faded end scrolls it (recipes/scroll.css places both). The frame owns what must not fade, such as a
 * fill or a corner; the consumer owns the scrolling element and its content.
 *
 * The arrows are pointer-only: they stay out of the tab order and the accessibility tree, because a keyboard
 * reaches hidden items by moving focus to them, which scrolls them into view.
 */
function Scrollable({
  orientation = 'horizontal',
  viewportRef,
  revealAttribute,
  className,
  children,
  ...props
}: ScrollableProps): React.JSX.Element {
  const ownRef = useRef<HTMLElement | null>(null);
  const overflow = useOverflow(ownRef, orientation, revealAttribute);
  const scrollBy = useScrollBy(ownRef, orientation);
  const [startEdge, endEdge] = EDGES[orientation];

  const setViewport = useCallback((node: HTMLElement | null) => {
    ownRef.current = node;
    assignRef(viewportRef, node);
  }, [viewportRef]);

  return (
    <div
      data-slot="scrollable"
      data-orientation={orientation}
      className={cn('scroll-frame scrollable', className)}
      {...props}
    >
      <ScrollableButton edge={startEdge} isHidden={!overflow.start} onClick={() => scrollBy(startEdge)} />
      {children({
        ref: setViewport,
        className: 'scroll-fade',
        'data-scroll-axis': AXIS[orientation],
        'data-overflow-start': overflow.start || undefined,
        'data-overflow-end': overflow.end || undefined,
      })}
      <ScrollableButton edge={endEdge} isHidden={!overflow.end} onClick={() => scrollBy(endEdge)} />
    </div>
  );
}

function ScrollableButton({ edge, isHidden, onClick }: {
  edge: ScrollableEdge
  isHidden: boolean
  onClick: () => void
}): React.JSX.Element {
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden
      data-slot="scrollable-button"
      data-edge={edge}
      data-hidden={isHidden || undefined}
      className="scroll-button scrollable-button"
      onClick={onClick}
    >
      <Icon name={EDGE_ICON[edge]} size="sm" />
    </button>
  );
}

export { Scrollable };
export type { ScrollableEdge, ScrollableOrientation, ScrollableProps, ScrollableViewportProps };
