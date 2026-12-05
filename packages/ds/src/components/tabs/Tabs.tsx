'use client';

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { createContext, use, useCallback, useEffect, useRef, useState } from 'react';

import { cn } from '../../lib/utils';
import { Icon } from '../icon/Icon';

type TabsListVariant = 'default' | 'line' | 'pill'
type TabsLineSide = 'start' | 'end'
type TabsListSize = 'sm' | 'md' | 'lg'
type TabsTriggerSize = 'xs' | 'sm' | 'md'
type TabsOrientation = 'horizontal' | 'vertical'
type ScrollEdge = 'start' | 'end' | 'top' | 'bottom'

/** The step a trigger takes: one below its list, as the group's item step (styles/recipes/group.css). */
const TRIGGER_SIZE: Record<TabsListSize, TabsTriggerSize> = { sm: 'xs', md: 'sm', lg: 'md' };

/** Lets a trigger pick the action size, and with it the label font, that matches its list. */
const TabsListSizeContext = createContext<TabsTriggerSize>(TRIGGER_SIZE.md);

/** Lets a list know which way its tabs run, so a scrollable list scrolls along that axis. */
const TabsOrientationContext = createContext<TabsOrientation>('horizontal');

function Tabs({
  className,
  orientation = 'horizontal',
  ...props
}: TabsPrimitive.Root.Props): React.JSX.Element {
  return (
    <TabsOrientationContext value={orientation}>
      <TabsPrimitive.Root
        data-slot="tabs"
        data-orientation={orientation}
        className={cn('tabs', className)}
        {...props}
      />
    </TabsOrientationContext>
  );
}

/** The axis a scrollable list scrolls along, for recipes/scroll.css. */
const SCROLL_AXIS: Record<TabsOrientation, 'x' | 'y'> = { horizontal: 'x', vertical: 'y' };

/** Share of the list's length one arrow press scrolls. */
const SCROLL_STEP = 0.75;

type Overflow = { start: boolean, end: boolean }

/** A state updater that returns the previous value when nothing changed, so scrolling does not re-render. */
function keepIfSame(next: Overflow): (prev: Overflow) => Overflow {
  return (prev) => (prev.start === next.start && prev.end === next.end ? prev : next);
}

/**
 * Tracks which ends of a scrollable list still hide triggers, and keeps the selected trigger in view.
 * Reads the scroll offset by its absolute value, so it holds in right-to-left too.
 */
function useScrollOverflow(
  listRef: React.RefObject<HTMLDivElement | null>,
  isEnabled: boolean,
  orientation: TabsOrientation,
): Overflow {
  const [overflow, setOverflow] = useState<Overflow>({ start: false, end: false });

  useEffect(() => {
    const list = listRef.current;
    if (!isEnabled || !list) {
      return undefined;
    }

    const update = (): void => {
      const isVertical = orientation === 'vertical';
      const offset = Math.abs(isVertical ? list.scrollTop : list.scrollLeft);
      const visible = isVertical ? list.clientHeight : list.clientWidth;
      const total = isVertical ? list.scrollHeight : list.scrollWidth;
      const next: Overflow = { start: offset > 1, end: offset + visible < total - 1 };
      setOverflow(keepIfSame(next));
    };
    const reveal = (): void => {
      const tab = list.querySelector('[role="tab"][aria-selected="true"]');
      tab?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };

    update();
    list.addEventListener('scroll', update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(list);
    const selection = new MutationObserver(reveal);
    selection.observe(list, { attributes: true, attributeFilter: ['aria-selected'], subtree: true });

    return () => {
      list.removeEventListener('scroll', update);
      resize.disconnect();
      selection.disconnect();
    };
  }, [listRef, isEnabled, orientation]);

  return overflow;
}

/** Scrolls the list one step toward an edge; the inline edges follow the writing direction. */
function useScrollBy(
  listRef: React.RefObject<HTMLDivElement | null>,
  orientation: TabsOrientation,
): (edge: ScrollEdge) => void {
  return useCallback((edge) => {
    const list = listRef.current;
    if (!list) {
      return;
    }
    if (orientation === 'vertical') {
      const direction = edge === 'top' ? -1 : 1;
      list.scrollBy({ top: direction * list.clientHeight * SCROLL_STEP, behavior: 'smooth' });
      return;
    }
    const isRtl = getComputedStyle(list).direction === 'rtl';
    const isForward = (edge === 'end') !== isRtl;
    list.scrollBy({ left: (isForward ? 1 : -1) * list.clientWidth * SCROLL_STEP, behavior: 'smooth' });
  }, [listRef, orientation]);
}

function TabsList({
  className,
  ref,
  variant = 'default',
  size = 'md',
  track = true,
  lineSide = 'end',
  fullWidth = false,
  scrollable = false,
  children,
  ...props
}: TabsPrimitive.List.Props & {
  variant?: TabsListVariant
  /** One step of the control scale; the triggers sit one step below it, inside the list's padding. Default `md`. */
  size?: TabsListSize
  /** Whether the `line` variant draws its track, the line the indicator lies on. Ignored by others. Default `true`. */
  track?: boolean
  /** Which side of a vertical `line` list the line sits on, in the writing direction. Default `end`. */
  lineSide?: TabsLineSide
  /** Stretch the list to its container and share the width evenly between triggers. Default `false`. */
  fullWidth?: boolean
  /**
   * Keep triggers on one line and scroll the list when they overflow, with a fade and an arrow at each hidden end
   * (recipes/scroll.css). The list then sits in a frame element. A vertical list scrolls only inside a parent
   * with a definite height. Default `false`.
   */
  scrollable?: boolean
}): React.JSX.Element {
  const orientation = use(TabsOrientationContext);
  const listRef = useRef<HTMLDivElement | null>(null);
  const overflow = useScrollOverflow(listRef, scrollable, orientation);
  const setRef = useCallback((node: HTMLDivElement | null) => {
    listRef.current = node;
    if (typeof ref === 'function') {
      ref(node);
    } else if (ref) {
      Object.assign(ref, { current: node });
    }
  }, [ref]);

  const scrollBy = useScrollBy(listRef, orientation);

  const list = (
    <TabsPrimitive.List
      ref={setRef}
      data-slot="tabs-list"
      data-variant={variant}
      data-track={track}
      data-line-side={lineSide}
      data-full-width={fullWidth}
      data-scrollable={scrollable}
      data-scroll-axis={scrollable ? SCROLL_AXIS[orientation] : undefined}
      data-overflow-start={overflow.start || undefined}
      data-overflow-end={overflow.end || undefined}
      data-group-size={size}
      className={cn('group tabs-list', scrollable && 'scroll-fade', className)}
      {...props}
    >
      <TabsListSizeContext value={TRIGGER_SIZE[size]}>
        <TabsPrimitive.Indicator data-slot="tabs-indicator" className="tabs-indicator" />
        {children}
      </TabsListSizeContext>
    </TabsPrimitive.List>
  );

  if (!scrollable) {
    return list;
  }

  const [startEdge, endEdge]: [ScrollEdge, ScrollEdge] = orientation === 'vertical'
    ? ['top', 'bottom']
    : ['start', 'end'];

  return (
    <div
      data-slot="tabs-list-frame"
      data-variant={variant}
      data-track={track}
      data-line-side={lineSide}
      data-group-size={size}
      className="group scroll-frame tabs-list-frame"
    >
      <TabsScrollButton edge={startEdge} isHidden={!overflow.start} onClick={() => scrollBy(startEdge)} />
      {list}
      <TabsScrollButton edge={endEdge} isHidden={!overflow.end} onClick={() => scrollBy(endEdge)} />
    </div>
  );
}

const SCROLL_ICON: Record<ScrollEdge, string> = {
  start: 'chevron-left',
  end: 'chevron-right',
  top: 'chevron-up',
  bottom: 'chevron-down',
};

/**
 * An arrow over a faded end of a scrollable list (recipes/scroll.css). Pointer-only: the keyboard already moves
 * between triggers, so it stays out of the tab order and the accessibility tree.
 */
function TabsScrollButton({ edge, isHidden, onClick }: {
  edge: ScrollEdge
  isHidden: boolean
  onClick: () => void
}): React.JSX.Element {
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden
      data-slot="tabs-scroll-button"
      data-edge={edge}
      data-hidden={isHidden || undefined}
      className="scroll-button tabs-scroll-button"
      onClick={onClick}
    >
      <Icon name={SCROLL_ICON[edge]} size="sm" />
    </button>
  );
}

/**
 * The trigger is an `action` with the `base-ghost` paint. Its height, padding, icon and radius come from the list's
 * item step; its action size, and so its label font, follows the list's size. The active tab is drawn by the
 * list's indicator.
 */
function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props): React.JSX.Element {
  const size = use(TabsListSizeContext);

  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      data-paint="base-ghost"
      data-action-size={size}
      data-shape="default"
      className={cn('tabs-trigger action', className)}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props): React.JSX.Element {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn('tabs-content', className)}
      {...props}
    />
  );
}

export {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
};
export type { TabsLineSide, TabsListSize, TabsListVariant };
