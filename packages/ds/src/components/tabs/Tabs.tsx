import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { createContext, use } from 'react';

import { cn } from '../../lib/utils';

type TabsListVariant = 'default' | 'line'
type TabsLineSide = 'start' | 'end'
type TabsListSize = 'sm' | 'md' | 'lg'
type TabsTriggerSize = 'xs' | 'sm' | 'md'

/** The step a trigger takes: one below its list, as the group's item step (styles/recipes/group.css). */
const TRIGGER_SIZE: Record<TabsListSize, TabsTriggerSize> = { sm: 'xs', md: 'sm', lg: 'md' };

/** Lets a trigger pick the action size, and with it the label font, that matches its list. */
const TabsListSizeContext = createContext<TabsTriggerSize>(TRIGGER_SIZE.md);

function Tabs({
  className,
  orientation = 'horizontal',
  ...props
}: TabsPrimitive.Root.Props): React.JSX.Element {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn('tabs', className)}
      {...props}
    />
  );
}

function TabsList({
  className,
  variant = 'default',
  size = 'md',
  track = true,
  lineSide = 'end',
  children,
  ...props
}: TabsPrimitive.List.Props & {
  variant?: TabsListVariant
  /** One step of the control scale; the triggers sit one step below it, inside the list's padding. Default `md`. */
  size?: TabsListSize
  /** Whether the `line` variant draws its track, the line the indicator lies on. Ignored by `default`. Default `true`. */
  track?: boolean
  /** Which side of a vertical `line` list the line sits on, in the writing direction. Default `end`. */
  lineSide?: TabsLineSide
}): React.JSX.Element {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      data-track={track}
      data-line-side={lineSide}
      data-group-size={size}
      className={cn('group tabs-list', className)}
      {...props}
    >
      <TabsListSizeContext value={TRIGGER_SIZE[size]}>
        <TabsPrimitive.Indicator data-slot="tabs-indicator" className="tabs-indicator" />
        {children}
      </TabsListSizeContext>
    </TabsPrimitive.List>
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
