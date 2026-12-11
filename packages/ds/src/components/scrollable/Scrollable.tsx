'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { createContext, use, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { cn } from '../../lib/utils';
import { Icon } from '../icon/Icon';

type ScrollableOrientation = 'horizontal' | 'vertical'
type ScrollableEdge = 'start' | 'end' | 'top' | 'bottom'
/** The end an arrow sits at. On a vertical frame `start` is the top and `end` the bottom. */
type ScrollableArrowEdge = 'start' | 'end'

type ScrollableProps = Omit<React.ComponentProps<'div'>, 'children'> & {
  /** The axis that scrolls. Default `horizontal`. */
  orientation?: ScrollableOrientation
  /**
   * An attribute that marks the current item (`aria-selected`, `aria-current`). When it changes anywhere in the
   * viewport, the item that carries it as `"true"` is scrolled into view.
   */
  revealAttribute?: string
  /**
   * One `ScrollableViewport`, which is the element that scrolls, and a `ScrollableArrow` for each end that should
   * have an arrow; an end without one only fades.
   */
  children: React.ReactNode
}

type ScrollableViewportProps = React.ComponentProps<'div'> & {
  /** Renders another element as the one that scrolls, given the props it must receive. */
  render?: useRender.RenderProp
}

type Overflow = { start: boolean, end: boolean }

/** What an arrow reads from the frame that holds it. */
type ScrollableContextValue = {
  orientation: ScrollableOrientation
  overflow: Overflow
  scrollBy: (edge: ScrollableEdge) => void
  setViewport: (node: HTMLElement | null) => void
}

const ScrollableContext = createContext<ScrollableContextValue | null>(null);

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

/**
 * A frame around one scrolling element. The element fades out at each end that still hides content, and an optional
 * `ScrollableArrow` over a faded end scrolls it (recipes/scroll.css places both). The frame owns what must not
 * fade, such as a fill or a corner; the consumer owns the content of its `ScrollableViewport`.
 *
 * The arrows are explicit: a frame with none only fades. They are pointer-only: they stay out of the tab order
 * and the accessibility tree, because a keyboard reaches hidden items by moving focus to them, which scrolls
 * them into view.
 */
function Scrollable({
  orientation = 'horizontal',
  revealAttribute,
  className,
  children,
  ...props
}: ScrollableProps): React.JSX.Element {
  const ownRef = useRef<HTMLElement | null>(null);
  const setViewport = useCallback((node: HTMLElement | null) => {
    ownRef.current = node;
  }, []);
  const overflow = useOverflow(ownRef, orientation, revealAttribute);
  const scrollBy = useScrollBy(ownRef, orientation);

  const context = useMemo<ScrollableContextValue>(
    () => ({ orientation, overflow, scrollBy, setViewport }),
    [orientation, overflow, scrollBy, setViewport],
  );

  return (
    <ScrollableContext value={context}>
      <div
        data-slot="scrollable"
        data-orientation={orientation}
        data-scroll="frame"
        className={cn('scrollable', className)}
        {...props}
      >
        {children}
      </div>
    </ScrollableContext>
  );
}

/**
 * The element that scrolls inside a `Scrollable`. It takes the fade, the hidden scrollbar and the overflow marks the
 * frame measures, and hands itself to the frame. Put the content in it; use `render` to make it another element.
 */
function ScrollableViewport({ ref, className, render, ...props }: ScrollableViewportProps): React.JSX.Element {
  const { orientation, overflow, setViewport } = useScrollableContext('ScrollableViewport');

  return useRender({
    defaultTagName: 'div',
    ref: ref ? [ref, setViewport] : setViewport,
    props: mergeProps<'div'>(
      {
        'className': className,
        'data-scroll': 'fade',
        'data-slot': 'scrollable-viewport',
        'data-scroll-axis': AXIS[orientation],
        'data-overflow-start': overflow.start || undefined,
        'data-overflow-end': overflow.end || undefined,
      } as React.ComponentProps<'div'>,
      props,
    ),
    render,
  });
}

function useScrollableContext(name: string): ScrollableContextValue {
  const context = use(ScrollableContext);
  if (!context) {
    throw new Error(`${name} must be rendered inside a Scrollable`);
  }
  return context;
}

type ScrollableArrowProps = React.ComponentProps<'button'> & {
  /** The end the arrow sits at. On a vertical frame `start` is the top and `end` the bottom. */
  edge: ScrollableArrowEdge
  /** Renders another element as the arrow, given the props it must receive. */
  render?: useRender.RenderProp
}

/**
 * An arrow over one faded end of a `Scrollable`. Render it inside the frame, next to the viewport; it is shown
 * only while that end still hides content, and a press scrolls toward the end. Its children replace the default
 * chevron.
 */
function ScrollableArrow({ edge, className, children, render, ...props }: ScrollableArrowProps): React.JSX.Element {
  const { orientation, overflow, scrollBy } = useScrollableContext('ScrollableArrow');
  const placed = EDGES[orientation][edge === 'start' ? 0 : 1];

  return useRender({
    defaultTagName: 'button',
    props: mergeProps<'button'>(
      {
        'type': 'button',
        'tabIndex': -1,
        'aria-hidden': true,
        'data-slot': 'scrollable-button',
        'data-edge': placed,
        'data-hidden': !overflow[edge] || undefined,
        'className': cn('scrollable-button', className),
        'data-scroll': 'button',
        'onClick': () => scrollBy(placed),
        'children': children ?? <Icon name={EDGE_ICON[placed]} size="sm" />,
      } as React.ComponentProps<'button'>,
      props,
    ),
    render,
  });
}

export { Scrollable, ScrollableArrow, ScrollableViewport };
export type {
  ScrollableArrowEdge,
  ScrollableArrowProps,
  ScrollableEdge,
  ScrollableOrientation,
  ScrollableProps,
  ScrollableViewportProps,
};
