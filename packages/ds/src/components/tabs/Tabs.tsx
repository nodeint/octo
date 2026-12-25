'use client';

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { createContext, use } from 'react';

import { Action } from '../action';
import { ControlGroup } from '../control-group';
import { Scrollable } from '../scrollable';

type ListVariant = 'default' | 'line' | 'filled'
type LineSide = 'start' | 'end'
type ListSize = 'sm' | 'md'
type Orientation = 'horizontal' | 'vertical'

/** Lets a trigger pick the action size, and with it the label font, that matches its list. */
const ListSizeContext = createContext<ListSize>('md');

/** Lets a list frame know which way its tabs run, so a scrollable list scrolls along that axis. */
const OrientationContext = createContext<Orientation>('horizontal');

function Root({ className, orientation = 'horizontal', render, ...props }: Root.Props): React.JSX.Element {
  return (
    <OrientationContext value={orientation}>
      <TabsPrimitive.Root
        data-tabs="root"
        data-orientation={orientation}
        className={className}
        render={render ?? <div />}
        {...props}
      />
    </OrientationContext>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tabs.Root.Props`
namespace Root {
  export type Props = TabsPrimitive.Root.Props;
}

/**
 * The row or column of tabs. Put a `Tabs.Indicator` first in it, so it sits behind the triggers.
 * To scroll a list that overflows, render it as the viewport of a `Tabs.ListFrame`:
 * `<Tabs.ListFrame><Scrollable.Viewport render={<Tabs.List />} /></Tabs.ListFrame>`, with the same `variant`, `size`,
 * `track` and `lineSide` on both.
 */
function List({
  className,
  variant = 'default',
  size = 'md',
  track = true,
  lineSide = 'end',
  fullWidth = false,
  children,
  render,
  ...props
}: List.Props): React.JSX.Element {
  return (
    <TabsPrimitive.List
      data-tabs="list"
      data-variant={variant}
      data-track={track}
      data-line-side={lineSide}
      data-full-width={fullWidth}
      className={className}
      render={(listProps, state) => (
        <ControlGroup.Root
          {...listProps}
          variant="segmented"
          size={size}
          orientation={state.orientation}
          render={typeof render === 'function' ? (domProps) => render(domProps, state) : render}
        />
      )}
      {...props}
    >
      <ListSizeContext value={size}>
        {children}
      </ListSizeContext>
    </TabsPrimitive.List>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tabs.List.Props`
namespace List {
  export type Props = TabsPrimitive.List.Props & {
    variant?: ListVariant
    /** The size of the triggers; the list is as tall as they are. Default `md`. */
    size?: ListSize
    /** Whether the `line` variant draws its track, the line under the indicator. Ignored by others. Default `true`. */
    track?: boolean
    /** Which side of a vertical `line` list the line sits on, in the writing direction. Default `end`. */
    lineSide?: LineSide
    /** Stretch the list to its container and share the width evenly between triggers. Default `false`. */
    fullWidth?: boolean
  };
}

/**
 * The frame of a list that scrolls when its triggers overflow: a `Scrollable.Root` that fades each hidden end. Put a
 * `Scrollable.Viewport` in it that renders a `Tabs.List`, and a `Scrollable.Arrow` with a glyph for each end that
 * should have an arrow. The frame keeps the fill, the corner and the track, which must not fade with the list.
 * A vertical list scrolls only inside a parent with a definite height.
 */
function ListFrame({
  className,
  variant = 'default',
  size = 'md',
  track = true,
  lineSide = 'end',
  orientation,
  ...props
}: ListFrame.Props): React.JSX.Element {
  const rootOrientation = use(OrientationContext);
  const frameOrientation = orientation ?? rootOrientation;

  return (
    <ControlGroup.Root
      variant="segmented"
      size={size}
      orientation={frameOrientation}
      // The frame only holds the list, which is the `tablist`: it is not a group of its own.
      role={undefined}
      render={(
        <Scrollable.Root
          orientation={frameOrientation}
          revealAttribute="aria-selected"
          data-tabs="list-frame"
          data-variant={variant}
          data-track={track}
          data-line-side={lineSide}
          className={className}
          {...props}
        />
      )}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tabs.ListFrame.Props`
namespace ListFrame {
  export type Props = Scrollable.Root.Props & {
    /** The same `variant` as the list inside. */
    variant?: ListVariant
    /** The same `size` as the list inside. */
    size?: ListSize
    /** The same `track` as the list inside. */
    track?: boolean
    /** The same `lineSide` as the list inside. */
    lineSide?: LineSide
  };
}

/** The mark behind the active trigger. Put it first in a `Tabs.List`. */
function Indicator({ className, render, ...props }: Indicator.Props): React.JSX.Element {
  return (
    <TabsPrimitive.Indicator
      data-tabs="indicator"
      className={className}
      render={render ?? <span />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tabs.Indicator.Props`
namespace Indicator {
  export type Props = TabsPrimitive.Indicator.Props;
}

/**
 * The trigger is an `action` with the `base-ghost` paint. Its height, padding, icon and radius come from the list's
 * item step; its action size, and so its label font, follows the list's size. The active tab is drawn by the
 * list's indicator.
 */
function Tab({ className, style, value, render, ...props }: Tab.Props): React.JSX.Element {
  const size = use(ListSizeContext);
  const tabValue: unknown = value;

  return (
    <Action.Root<'button'>
      data-tabs="tab"
      variant="ghost"
      size={size}
      shape="default"
      render={<TabsPrimitive.Tab value={tabValue} className={className} style={style} render={render ?? <button />} />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tabs.Tab.Props`
namespace Tab {
  export type Props = TabsPrimitive.Tab.Props;
}

function Panel({ className, render, ...props }: Panel.Props): React.JSX.Element {
  return (
    <TabsPrimitive.Panel
      data-tabs="panel"
      className={className}
      render={render ?? <div />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tabs.Panel.Props`
namespace Panel {
  export type Props = TabsPrimitive.Panel.Props;
}

export type { LineSide, ListSize, ListVariant };
export { Indicator, List, ListFrame, Panel, Root, Tab };
