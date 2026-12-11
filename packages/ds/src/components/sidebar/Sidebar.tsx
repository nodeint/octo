'use client';

import * as React from 'react';

import { withDefaultVariant } from '../../lib/action';
import { type OmitFromUnion } from '../../lib/paint';
import { clampWidth, type SidebarSide, widthAfterDrag, widthAfterKey } from '../../lib/sidebar-width';
import { cn } from '../../lib/utils';
import { Action } from '../action';
import { Button } from '../button';
import { Collapsible } from '../collapsible';
import { Drawer } from '../drawer';
import { Icon } from '../icon';
import { List } from '../list';
import { Panel } from '../panel';
import { ScrollArea } from '../scroll-area';
import { Separator } from '../separator';
import { Stack } from '../stack';
import type { Text } from '../text';
import { Tooltip } from '../tooltip';
import {
  Tree,
  TreeBranch,
  type TreeBranchProps,
  TreeButton,
  TreeButtonAddon,
  type TreeButtonAddonProps,
  type TreeButtonProps,
  TreeChevron,
  TreeGroup,
  type TreeGroupProps,
  TreeItem,
  TreeItemIcon,
  type TreeItemProps,
  type TreeProps,
  TreeTrigger,
  type TreeTriggerProps,
} from '../tree/Tree';

/**
 * How much of the sidebar shows. `expanded` shows everything, `icon` keeps a narrow rail of icons, and `hidden`
 * takes no space. In `overlay` the sidebar is open only while `expanded`.
 */
type SidebarMode = 'expanded' | 'icon' | 'hidden'

/** The mode a toggle collapses to. */
type SidebarCollapsedMode = Exclude<SidebarMode, 'expanded'>

const DEFAULT_WIDTH = 256;
const DEFAULT_MIN_WIDTH = 200;
const DEFAULT_MAX_WIDTH = 480;

/** How far one arrow key press moves the rail, in pixels. */
const KEYBOARD_STEP = 16;

type SidebarContextValue = {
  mode: SidebarMode
  setMode: (mode: SidebarMode) => void
  /** Collapses an expanded sidebar to `collapsedMode`, and expands any other. */
  toggle: () => void
  width: number
  setWidth: (width: number) => void
  minWidth: number
  maxWidth: number
  isResizing: boolean
  setResizing: (isResizing: boolean) => void
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

const SidebarSideContext = React.createContext<SidebarSide>('left');

/** The state of the sidebar it is inside. It throws outside a `SidebarProvider`, which owns that state. */
function useSidebar(): SidebarContextValue {
  const context = React.useContext(SidebarContext);
  if (context === null) {
    throw new Error('useSidebar must be used inside a SidebarProvider.');
  }
  return context;
}

/** A value the parent controls when it passes one, and the component keeps itself otherwise. */
function useControllableState<Value>(
  controlled: Value | undefined,
  defaultValue: Value,
  onChange: ((value: Value) => void) | undefined
): readonly [Value, (value: Value) => void] {
  const [internal, setInternal] = React.useState(defaultValue);
  const isControlled = controlled !== undefined;
  const set = React.useCallback((next: Value) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  }, [isControlled, onChange]);
  return [isControlled ? controlled : internal, set];
}

type SidebarProviderProps = {
  /** The mode, when the parent controls it. */
  mode?: SidebarMode
  defaultMode?: SidebarMode
  onModeChange?: (mode: SidebarMode) => void
  /** What the toggle collapses to. Defaults to `icon`. */
  collapsedMode?: SidebarCollapsedMode
  /** The width in pixels, when the parent controls it. */
  width?: number
  defaultWidth?: number
  onWidthChange?: (width: number) => void
  /** The narrowest width the rail allows. */
  minWidth?: number
  /** The widest width the rail allows. */
  maxWidth?: number
  children?: React.ReactNode
}

/**
 * The state of one sidebar. It renders no element, so it places nothing: a layout puts the `Sidebar` where it wants.
 * Use one provider per sidebar; a left and a right sidebar are two providers. The app stores the state: this
 * provider only reports changes through `onModeChange` and `onWidthChange`.
 */
function SidebarProvider({
  mode: modeProp,
  defaultMode = 'expanded',
  onModeChange,
  collapsedMode = 'icon',
  width: widthProp,
  defaultWidth = DEFAULT_WIDTH,
  onWidthChange,
  minWidth = DEFAULT_MIN_WIDTH,
  maxWidth = DEFAULT_MAX_WIDTH,
  children,
}: SidebarProviderProps): React.JSX.Element {
  const [mode, setMode] = useControllableState(modeProp, defaultMode, onModeChange);
  const [width, setStoredWidth] = useControllableState(widthProp, defaultWidth, onWidthChange);
  const [isResizing, setResizing] = React.useState(false);

  const setWidth = React.useCallback(
    (next: number) => setStoredWidth(clampWidth(next, { min: minWidth, max: maxWidth })),
    [setStoredWidth, minWidth, maxWidth]
  );
  const toggle = React.useCallback(
    () => setMode(mode === 'expanded' ? collapsedMode : 'expanded'),
    [setMode, mode, collapsedMode]
  );

  const value = React.useMemo<SidebarContextValue>(
    () => ({
      mode,
      setMode,
      toggle,
      width: clampWidth(width, { min: minWidth, max: maxWidth }),
      setWidth,
      minWidth,
      maxWidth,
      isResizing,
      setResizing,
    }),
    [mode, setMode, toggle, width, setWidth, minWidth, maxWidth, isResizing]
  );

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

type SidebarProps = Omit<Panel.Root.Props, 'size'> & {
  /**
   * The control size the icon rail is one control wide for. A menu row of this size or smaller stays centered in the
   * rail while the sidebar is collapsed to `icon`; a row sets its own `size`. Default `md`.
   */
  collapsedSize?: Action.Size

  /** The edge the sidebar sits on. It sets the border edge, the rail edge and the edge a drawer opens from. */
  side?: SidebarSide
  /**
   * Shows the sidebar in a drawer over the page instead of beside it. The app decides when, for example below a
   * breakpoint: the design system has no viewport logic.
   */
  overlay?: boolean
  /** The accessible name of the sidebar. */
  label?: string
}

/**
 * A column of navigation or tools beside the main area. It fills the height its parent gives it and sets no
 * position, so any layout can hold it. Inside it use `SidebarHeader`, `SidebarContent` and `SidebarFooter`.
 */
function Sidebar({
  side = 'left',
  overlay = false,
  collapsedSize = 'md',
  label = 'Sidebar',
  className,
  style,
  children,
  ...props
}: SidebarProps): React.JSX.Element {
  const { mode, setMode, width, isResizing } = useSidebar();

  if (overlay) {
    return (
      <SidebarSideContext.Provider value={side}>
        <Drawer.Root
          side={side}
          open={mode === 'expanded'}
          onOpenChange={(open) => setMode(open ? 'expanded' : 'hidden')}
        >
          {/* Temporary: assembles the drawer parts until P9 moves them to the consumer. */}
          <Drawer.Portal>
            <Drawer.Backdrop />
            <Drawer.Viewport>
              <Drawer.Popup aria-label={label}>
                <Drawer.Content
                  render={<Panel.Root size="sm" tone="base" emphasis="surface-elevate" shadow="overlay" />}
                  data-sidebar="overlay"
                  className={className}
                  {...props}
                >
                  {children}
                </Drawer.Content>
              </Drawer.Popup>
            </Drawer.Viewport>
          </Drawer.Portal>
        </Drawer.Root>
      </SidebarSideContext.Provider>
    );
  }

  return (
    <SidebarSideContext.Provider value={side}>
      <Panel.Root
        size="sm"
        radius="0"
        height="full"
        position="relative"
        bordered={side === 'left' ? 'end' : 'start'}
        render={<aside aria-label={label} />}
        data-sidebar-side={side}
        data-sidebar-mode={mode}
        data-sidebar-collapsed-size={collapsedSize}
        data-sidebar-resizing={isResizing ? '' : undefined}
        data-sidebar="root"
        className={className}
        style={{ '--sidebar-width': `${width}px`, ...style } as React.CSSProperties}
        {...props}
      >
        {children}
      </Panel.Root>
    </SidebarSideContext.Provider>
  );
}

/** The pinned top of the sidebar, such as a logo, a workspace switcher or a search field. */
function SidebarHeader({ className, ...props }: Panel.Header.Props): React.JSX.Element {
  return <Panel.Header data-sidebar="header" className={className} {...props} />;
}

function SidebarHeaderMedia(props: Panel.HeaderMedia.Props): React.JSX.Element {
  return <Panel.HeaderMedia {...props} />;
}

/** The text column of a header. It is hidden while the sidebar shows only icons. */
function SidebarHeaderContent(props: Panel.HeaderContent.Props): React.JSX.Element {
  return <Panel.HeaderContent data-sidebar-collapse="fade" {...props} />;
}

function SidebarHeaderTitle(props: Panel.HeaderTitle.Props): React.JSX.Element {
  return <Panel.HeaderTitle {...props} />;
}

/** The trailing controls of a header. They are hidden while the sidebar shows only icons. */
function SidebarHeaderAction(props: Panel.HeaderAction.Props): React.JSX.Element {
  return <Panel.HeaderAction data-sidebar-collapse="fade" {...props} />;
}

type SidebarContentProps = Panel.ScrollArea.Props & Pick<ScrollArea.Viewport.Props, 'anchor' | 'maxHeight'> & {
  /** The element that scrolls. */
  viewportRef?: React.Ref<HTMLDivElement>;
  /** `hidden` keeps the scrolling and draws no scrollbar. */
  scrollbar?: 'auto' | 'hidden';
};

/** The part that scrolls: the header and footer stay put. Put groups, menus or any long list in it. */
function SidebarContent({
  children,
  viewportRef,
  anchor,
  maxHeight,
  orientation = 'vertical',
  scrollbar = 'auto',
  ...props
}: SidebarContentProps): React.JSX.Element {
  // Temporary: assembles the scroll area parts until P9 moves them to the consumer.
  return (
    <Panel.ScrollArea data-sidebar="content" orientation={orientation} {...props}>
      <ScrollArea.Viewport ref={viewportRef} anchor={anchor} maxHeight={maxHeight} orientation={orientation}>
        <Stack gap="md">{children}</Stack>
      </ScrollArea.Viewport>
      {scrollbar === 'hidden' ? null : (
        <ScrollArea.Scrollbar orientation={orientation}>
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
      )}
      <ScrollArea.Corner />
    </Panel.ScrollArea>
  );
}

/** The pinned bottom of the sidebar, such as the signed-in user. It has no rule or fill unless asked. */
function SidebarFooter({
  bordered = false,
  filled = false,
  className,
  ...props
}: Panel.Footer.Props): React.JSX.Element {
  return <Panel.Footer bordered={bordered} filled={filled} data-sidebar="footer" className={className} {...props} />;
}

/** The row above a group's rows. It folds away while the sidebar shows only icons. Put a `SidebarGroupLabel` in it. */
function SidebarGroupHeader({ className, ...props }: Action.Box.Props): React.JSX.Element {
  return <List.GroupHeader data-sidebar-collapse="fold" data-sidebar="group-header" className={className} {...props} />;
}

/** A trailing slot of a `SidebarGroupHeader` for a button or an icon: a `List.GroupHeaderActions`. */
function SidebarGroupHeaderActions(props: Action.Addon.Props): React.JSX.Element {
  return <List.GroupHeaderActions {...props} />;
}

/** The title of a `SidebarGroup`. Give it an `id` and point the group's `aria-labelledby` at it. */
function SidebarGroupLabel(props: Text.Props): React.JSX.Element {
  return <List.GroupLabel {...props} />;
}

type SidebarGroupProps = List.Group.Props;

/** A set of rows. Put a `SidebarGroupHeader` first and name the group with `aria-labelledby` pointing at its `id`. */
function SidebarGroup(props: SidebarGroupProps): React.JSX.Element {
  return <List.Group {...props} />;
}

/**
 * The menu of a sidebar: a `Tree`, with its keyboard and `role="tree"`. Name it with `aria-label` or `aria-labelledby`.
 * The `SidebarMenu*` parts wrap the `Tree*` parts one to one and add only what the icon rail needs.
 */
function SidebarMenu(props: TreeProps): React.JSX.Element {
  return <Tree {...props} />;
}

/** A leaf of the menu: a `TreeItem`. */
function SidebarMenuItem(props: TreeItemProps): React.JSX.Element {
  return <TreeItem {...props} />;
}

/** An item that opens onto a `SidebarMenuGroup`: a `TreeBranch`. */
function SidebarMenuSub(props: TreeBranchProps): React.JSX.Element {
  return <TreeBranch {...props} />;
}

/** The row of an item: a `TreeButton`. */
function SidebarButton({ className, ...props }: TreeButtonProps): React.JSX.Element {
  return <TreeButton data-sidebar="menu-item-button" className={className} {...props} />;
}

/** The leading icon of a row: a `TreeItemIcon`. It stays visible while the sidebar shows only icons. */
function SidebarMenuIcon(props: Icon.Props): React.JSX.Element {
  return <TreeItemIcon emphasis='subtle' {...props} />;
}

type SidebarButtonTriggerProps = TreeTriggerProps & {
  /** The label of the tooltip shown while the sidebar shows only icons. Defaults to `children` when it is text. */
  tooltip?: string
};

/**
 * The primary action of a row: a `TreeTrigger` whose label is hidden while the sidebar shows only icons. There it
 * takes the tooltip as its accessible name.
 */
function SidebarButtonTrigger({ tooltip, children, ...props }: SidebarButtonTriggerProps): React.JSX.Element {
  const { mode } = useSidebar();
  const side = React.useContext(SidebarSideContext);
  const tooltipLabel = tooltip ?? (typeof children === 'string' ? children : undefined);
  const isIconOnly = mode === 'icon';
  const labelRef = React.useRef<HTMLSpanElement>(null);
  const trigger = (
    <TreeTrigger aria-label={isIconOnly ? tooltipLabel : undefined} {...props}>
      <span ref={labelRef} data-sidebar-collapse="fade">{children}</span>
    </TreeTrigger>
  );
  // The tooltip wraps the trigger in every mode, so the label keeps its element when the rail folds and can fade out.
  return (
    <Tooltip.Root disabled={!isIconOnly || tooltipLabel === undefined}>
      <Tooltip.Trigger render={trigger} />
      {tooltipLabel !== undefined && (
        // The trigger's own box is the label, which the rail hides: the tooltip points at the row, whose icon stays.
        <Tooltip.Portal>
          <Tooltip.Positioner side={side === 'left' ? 'right' : 'left'} anchor={() => labelRef.current?.closest("[data-tree='row']") ?? null}>
            <Tooltip.Popup>
              <Tooltip.Content>
                {tooltipLabel}
                <Tooltip.Arrow />
              </Tooltip.Content>
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      )}
    </Tooltip.Root>
  );
}

/**
 * A trailing element of a row, such as a badge or a button: a `TreeButtonAddon`, hidden while the sidebar shows only
 * icons.
 */
function SidebarButtonAddon({ className, ...props }: TreeButtonAddonProps): React.JSX.Element {
  return <TreeButtonAddon className={cn(className)} {...props} />;
}

/** The chevron at the end of a branch row: a `TreeChevron`, hidden while the sidebar shows only icons. */
function SidebarMenuChevron(props: Collapsible.Icon.Props): React.ReactNode {
  return <TreeChevron data-sidebar-collapse="fade" {...props} />;
}

/**
 * The children of a branch: a `TreeGroup`, folded away while the sidebar shows only icons. An open panel is as tall as
 * `auto`, which cannot animate, so it publishes its content height as `--sidebar-fold-size` for the fold to run on.
 */
function SidebarMenuGroup(props: Omit<TreeGroupProps, 'ref'>): React.JSX.Element {
  const attach = React.useCallback((panel: HTMLDivElement | null) => {
    if (panel === null) return undefined;
    const publish = (): void => {
      // A closed panel has no height to publish; without the property it has no cap.
      if (panel.scrollHeight > 0) panel.style.setProperty('--sidebar-fold-size', `${panel.scrollHeight}px`);
      else panel.style.removeProperty('--sidebar-fold-size');
    };
    publish();
    const observer = new ResizeObserver(publish);
    for (const child of panel.children) observer.observe(child);
    return () => observer.disconnect();
  }, []);
  return <TreeGroup ref={attach} data-sidebar-collapse="fold" {...props} />;
}

/** A rule between groups. */
function SidebarSeparator(props: React.ComponentProps<typeof Separator>): React.JSX.Element {
  return <Separator data-sidebar="separator" {...props} />;
}

type SidebarTriggerProps = OmitFromUnion<React.ComponentProps<typeof Button>, 'children'>

/** An icon button that collapses an expanded sidebar and expands any other. Place it anywhere under the provider. */
function SidebarTrigger({ onClick, ...props }: SidebarTriggerProps): React.JSX.Element {
  const { toggle, mode } = useSidebar();
  return (
    <Button
      size="sm"
      shape="icon"
      aria-label="Toggle sidebar"
      aria-expanded={mode === 'expanded'}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) toggle();
      }}
      {...withDefaultVariant(props, 'ghost')}
    >
      <Icon name="panel-left" />
    </Button>
  );
}

/**
 * The strip on the edge that faces the main area. Dragging it, or pressing the arrow keys, Home or End while it has
 * focus, resizes the sidebar. It shows only while the sidebar is expanded.
 */
function SidebarRail({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  const { width, setWidth, minWidth, maxWidth, setResizing, mode } = useSidebar();
  const side = React.useContext(SidebarSideContext);
  const drag = React.useRef<{ startX: number, startWidth: number } | null>(null);

  if (mode !== 'expanded') return <></>;

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label="Resize sidebar"
      aria-valuenow={width}
      aria-valuemin={minWidth}
      aria-valuemax={maxWidth}
      tabIndex={0}
      data-sidebar="rail"
      data-sidebar-side={side}
      className={className}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { startX: event.clientX, startWidth: width };
        setResizing(true);
      }}
      onPointerMove={(event) => {
        if (drag.current === null) return;
        setWidth(widthAfterDrag({
          side,
          startWidth: drag.current.startWidth,
          startX: drag.current.startX,
          currentX: event.clientX,
          min: minWidth,
          max: maxWidth,
        }));
      }}
      onPointerUp={() => {
        drag.current = null;
        setResizing(false);
      }}
      onPointerCancel={() => {
        drag.current = null;
        setResizing(false);
      }}
      onKeyDown={(event) => {
        const next = widthAfterKey({
          side,
          key: event.key,
          width,
          step: KEYBOARD_STEP,
          min: minWidth,
          max: maxWidth,
        });
        if (next === undefined) return;
        event.preventDefault();
        setWidth(next);
      }}
      {...props}
    />
  );
}

export {
  Sidebar,
  SidebarButton,
  SidebarButtonAddon,
  SidebarButtonTrigger,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupHeader,
  SidebarGroupHeaderActions,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarHeaderAction,
  SidebarHeaderContent,
  SidebarHeaderMedia,
  SidebarHeaderTitle,
  SidebarMenu,
  SidebarMenuChevron,
  SidebarMenuGroup,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};
export type {
  SidebarButtonTriggerProps,
  SidebarCollapsedMode,
  SidebarGroupProps,
  SidebarMode,
  SidebarProps,
  SidebarProviderProps,
  SidebarTriggerProps,
};
