'use client';

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { createContext, use } from 'react';

import { cn } from '../../lib/utils';
import { Action } from '../action/Action';
import { Scrollable, ScrollableArrow, ScrollableViewport } from '../scrollable/Scrollable';

type TabsListVariant = 'default' | 'line' | 'filled'
type TabsLineSide = 'start' | 'end'
type TabsListSize = 'sm' | 'md' | 'lg'
type TabsTriggerSize = 'xs' | 'sm' | 'md'
type TabsOrientation = 'horizontal' | 'vertical'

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
        data-tabs="root"
        data-orientation={orientation}
        className={className}
        {...props}
      />
    </TabsOrientationContext>
  );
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
   * Keep triggers on one line and scroll the list when they overflow, in a `Scrollable` frame that fades each
   * hidden end and puts an arrow over it. A vertical list scrolls only inside a parent with a definite height.
   * Default `false`.
   */
  scrollable?: boolean
}): React.JSX.Element {
  const orientation = use(TabsOrientationContext);

  const renderList = (listProps: React.ComponentProps<'div'>): React.JSX.Element => (
    <TabsPrimitive.List
      {...listProps}
      data-slot="tabs-list"
      data-tabs="list"
      data-variant={variant}
      data-track={track}
      data-line-side={lineSide}
      data-full-width={fullWidth}
      data-tabs-scrollable={scrollable}
      data-group-size={size}
      data-group="root"
      className={cn(listProps.className, className)}
      {...props}
    >
      <TabsListSizeContext value={TRIGGER_SIZE[size]}>
        <TabsPrimitive.Indicator data-slot="tabs-indicator" data-tabs="indicator" />
        {children}
      </TabsListSizeContext>
    </TabsPrimitive.List>
  );

  if (!scrollable) {
    return renderList({ ref });
  }

  return (
    <Scrollable
      orientation={orientation}
      revealAttribute="aria-selected"
      data-slot="tabs-list-frame"
      data-tabs="list-frame"
      data-variant={variant}
      data-track={track}
      data-line-side={lineSide}
      data-group-size={size}
      data-group="root"
    >
      <ScrollableArrow edge="start" />
      <ScrollableViewport ref={ref} render={renderList} />
      <ScrollableArrow edge="end" />
    </Scrollable>
  );
}

/**
 * The trigger is an `action` with the `base-ghost` paint. Its height, padding, icon and radius come from the list's
 * item step; its action size, and so its label font, follows the list's size. The active tab is drawn by the
 * list's indicator.
 */
function TabsTrigger({ className, style, value, render, ...props }: TabsPrimitive.Tab.Props): React.JSX.Element {
  const size = use(TabsListSizeContext);
  const tabValue: unknown = value;

  return (
    <Action<'button'>
      data-slot="tabs-trigger"
      data-tabs="trigger"
      variant="ghost"
      size={size}
      shape="default"
      render={<TabsPrimitive.Tab value={tabValue} className={className} style={style} render={render} />}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props): React.JSX.Element {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      data-tabs="content"
      className={className}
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
