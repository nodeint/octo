'use client';

import * as React from 'react';

import { withDefaultVariant } from '../../lib/action';
import { type OmitFromUnion } from '../../lib/paint';
import { clampWidth, type SidebarSide, widthAfterDrag, widthAfterKey } from '../../lib/sidebar-width';
import { cn } from '../../lib/utils';
import { Box } from '../box/Box';
import { Button } from '../button/Button';
import {
  Collapsible,
  CollapsibleIcon,
  type CollapsibleIconProps,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '../collapsible/Collapsible';
import {
  Drawer,
  DrawerContent,
  DrawerContentPopup,
  DrawerOverlay,
  DrawerPortal,
  DrawerViewport,
} from '../drawer/Drawer';
import { Icon, type IconProps } from '../icon/Icon';
import { ListItemButton, type ListItemButtonProps, ListItemContent, ListItemTitle } from '../list/List';
import {
  Panel,
  PanelFooter,
  PanelHeader,
  PanelHeaderAction,
  PanelHeaderContent,
  PanelHeaderMedia,
  PanelHeaderTitle,
  type PanelProps,
  PanelScrollArea,
} from '../panel/Panel';
import { Separator } from '../separator/Separator';
import { Stack, type StackProps } from '../stack/Stack';
import { Text } from '../text/Text';
import { Tooltip, TooltipContent, TooltipPopup, TooltipTrigger } from '../tooltip/Tooltip';
import {
  Tree,
  TreeBranch,
  type TreeBranchProps,
  TreeChevron,
  TreeGroup,
  type TreeGroupProps,
  TreeItem,
  TreeItemAddon,
  type TreeItemAddonProps,
  TreeItemIcon,
  type TreeItemProps,
  type TreeProps,
  TreeRow,
  type TreeRowProps,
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

type SidebarProps = Omit<PanelProps, 'size'> & {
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
        <Drawer
          side={side}
          open={mode === 'expanded'}
          onOpenChange={(open) => setMode(open ? 'expanded' : 'hidden')}
        >
          <DrawerPortal>
            <DrawerOverlay />
            <DrawerViewport>
              <DrawerContentPopup aria-label={label}>
                <DrawerContent size="sm" className={cn('sidebar-overlay', className)} {...props}>
                  {children}
                </DrawerContent>
              </DrawerContentPopup>
            </DrawerViewport>
          </DrawerPortal>
        </Drawer>
      </SidebarSideContext.Provider>
    );
  }

  return (
    <SidebarSideContext.Provider value={side}>
      <Panel
        size="sm"
        radius="0"
        height="full"
        position="relative"
        bordered={side === 'left' ? 'end' : 'start'}
        render={<aside aria-label={label} />}
        data-sidebar-side={side}
        data-sidebar-mode={mode}
        data-sidebar-resizing={isResizing ? '' : undefined}
        className={cn('sidebar', className)}
        style={{ '--sidebar-width': `${width}px`, ...style } as React.CSSProperties}
        {...props}
      >
        {children}
      </Panel>
    </SidebarSideContext.Provider>
  );
}

/** The pinned top of the sidebar, such as a logo, a workspace switcher or a search field. */
function SidebarHeader({ className, ...props }: React.ComponentProps<typeof PanelHeader>): React.JSX.Element {
  return <PanelHeader data-slot="sidebar-header" className={cn('sidebar-header', className)} {...props} />;
}

function SidebarHeaderMedia(props: React.ComponentProps<typeof PanelHeaderMedia>): React.JSX.Element {
  return <PanelHeaderMedia {...props} />;
}

/** The text column of a header. It is hidden while the sidebar shows only icons. */
function SidebarHeaderContent(
  { className, ...props }: React.ComponentProps<typeof PanelHeaderContent>
): React.JSX.Element {
  return <PanelHeaderContent className={cn('sidebar-fade', className)} {...props} />;
}

function SidebarHeaderTitle(props: React.ComponentProps<typeof PanelHeaderTitle>): React.JSX.Element {
  return <PanelHeaderTitle {...props} />;
}

/** The trailing controls of a header. They are hidden while the sidebar shows only icons. */
function SidebarHeaderAction(
  { className, ...props }: React.ComponentProps<typeof PanelHeaderAction>
): React.JSX.Element {
  return <PanelHeaderAction className={cn('sidebar-fade', className)} {...props} />;
}

/** The part that scrolls: the header and footer stay put. Put groups, menus or any long list in it. */
function SidebarContent({ children, ...props }: React.ComponentProps<typeof PanelScrollArea>): React.JSX.Element {
  return (
    <PanelScrollArea data-slot="sidebar-content" {...props}>
      <Stack gap="md">{children}</Stack>
    </PanelScrollArea>
  );
}

/** The pinned bottom of the sidebar, such as the signed-in user. It has no rule or fill unless asked. */
function SidebarFooter({
  bordered = false,
  filled = false,
  className,
  ...props
}: React.ComponentProps<typeof PanelFooter>): React.JSX.Element {
  return <PanelFooter data-slot="sidebar-footer" bordered={bordered} filled={filled} className={cn('sidebar-footer', className)} {...props} />;
}

type SidebarGroupProps = StackProps & {
  /** The group title. Without it the group is a bare list. */
  label?: React.ReactNode
  /** Lets the title fold the group. */
  collapsible?: boolean
  /** Whether a collapsible group starts open. */
  defaultOpen?: boolean
}

/** A titled set of rows. */
function SidebarGroup({
  label,
  collapsible = false,
  defaultOpen = true,
  children,
  ...props
}: SidebarGroupProps): React.JSX.Element {
  const labelId = React.useId();
  if (collapsible && label !== undefined) {
    return (
      <Collapsible defaultOpen={defaultOpen}>
        <CollapsibleTrigger
          render={<ListItemButton variant="ghost" justify="space-between" />}
          className="sidebar-fold sidebar-group-trigger"
        >
          {label}
          <CollapsibleIcon />
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <Stack role="group" aria-label={typeof label === 'string' ? label : undefined} gap="xs" {...props}>
            {children}
          </Stack>
        </CollapsiblePanel>
      </Collapsible>
    );
  }
  return (
    <Stack role="group" aria-labelledby={label === undefined ? undefined : labelId} gap="xs" {...props}>
      {label !== undefined && (
        <Box px="md" className="sidebar-fold sidebar-group-label">
          <Text id={labelId} variant="label-sm" toneLevel="subtle">{label}</Text>
        </Box>
      )}
      {children}
    </Stack>
  );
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
function SidebarMenuBranch(props: TreeBranchProps): React.JSX.Element {
  return <TreeBranch {...props} />;
}

/** The row of an item: a `TreeRow`. */
function SidebarMenuRow({ className, ...props }: TreeRowProps): React.JSX.Element {
  return <TreeRow className={cn('sidebar-row', className)} {...props} />;
}

/** The leading icon of a row: a `TreeItemIcon`. It stays visible while the sidebar shows only icons. */
function SidebarMenuIcon(props: IconProps): React.JSX.Element {
  return <TreeItemIcon {...props} />;
}

type SidebarMenuTriggerProps = TreeTriggerProps & {
  /** The label of the tooltip shown while the sidebar shows only icons. Defaults to `children` when it is text. */
  tooltip?: string
};

/**
 * The primary action of a row: a `TreeTrigger` whose label is hidden while the sidebar shows only icons. There it
 * takes the tooltip as its accessible name.
 */
function SidebarMenuTrigger({ tooltip, children, ...props }: SidebarMenuTriggerProps): React.JSX.Element {
  const { mode } = useSidebar();
  const side = React.useContext(SidebarSideContext);
  const tooltipLabel = tooltip ?? (typeof children === 'string' ? children : undefined);
  const isIconOnly = mode === 'icon';
  const labelRef = React.useRef<HTMLSpanElement>(null);
  const trigger = (
    <TreeTrigger aria-label={isIconOnly ? tooltipLabel : undefined} {...props}>
      <span ref={labelRef} className="sidebar-fade">{children}</span>
    </TreeTrigger>
  );
  // The tooltip wraps the trigger in every mode, so the label keeps its element when the rail folds and can fade out.
  return (
    <Tooltip disabled={!isIconOnly || tooltipLabel === undefined}>
      <TooltipTrigger render={trigger} />
      {tooltipLabel !== undefined && (
        // The trigger's own box is the label, which the rail hides: the tooltip points at the row, whose icon stays.
        <TooltipPopup side={side === 'left' ? 'right' : 'left'} anchor={() => labelRef.current?.closest('.tree-row') ?? null}>
          <TooltipContent>{tooltipLabel}</TooltipContent>
        </TooltipPopup>
      )}
    </Tooltip>
  );
}

type SidebarButtonProps = Omit<ListItemButtonProps, 'children'> & {
  /** The leading icon. It stays visible while the sidebar shows only icons. */
  icon: IconProps['name']
  /** The label of the button. */
  children: React.ReactNode
  /** The label of the tooltip shown while the sidebar shows only icons. Defaults to `children` when it is text. */
  tooltip?: string
};

/**
 * A button that looks like a menu row and sits outside the menu, such as an action in the header or the footer.
 * It is a `ListItemButton` with a leading icon, so `render` makes it the trigger of a menu, a dialog or a link. Its
 * label is hidden while the sidebar shows only icons; there it takes the tooltip as its accessible name.
 */
function SidebarButton({ icon, tooltip, children, className, ...props }: SidebarButtonProps): React.JSX.Element {
  const { mode } = useSidebar();
  const side = React.useContext(SidebarSideContext);
  const tooltipLabel = tooltip ?? (typeof children === 'string' ? children : undefined);
  const isIconOnly = mode === 'icon';
  const button = (
    <ListItemButton
      aria-label={isIconOnly ? tooltipLabel : undefined}
      className={cn('sidebar-row', className)}
      data-slot="sidebar-button"
      {...props}
    >
      <Icon name={icon} aria-hidden />
      <ListItemContent>
        <ListItemTitle className="sidebar-fade">{children}</ListItemTitle>
      </ListItemContent>
    </ListItemButton>
  );
  // The tooltip wraps the button in every mode, so the label keeps its element when the rail folds and can fade out.
  return (
    <Tooltip disabled={!isIconOnly || tooltipLabel === undefined}>
      <TooltipTrigger render={button} />
      {tooltipLabel !== undefined && (
        <TooltipPopup side={side === 'left' ? 'right' : 'left'}>
          <TooltipContent>{tooltipLabel}</TooltipContent>
        </TooltipPopup>
      )}
    </Tooltip>
  );
}

/**
 * A trailing element of a row, such as a badge or a button: a `TreeItemAddon`, hidden while the sidebar shows only
 * icons.
 */
function SidebarMenuAddon({ className, ...props }: TreeItemAddonProps): React.JSX.Element {
  return <TreeItemAddon className={cn('sidebar-fade', className)} {...props} />;
}

/** The chevron at the end of a branch row: a `TreeChevron`, hidden while the sidebar shows only icons. */
function SidebarMenuChevron({ className, ...props }: CollapsibleIconProps): React.ReactNode {
  return <TreeChevron className={cn('sidebar-fade', className)} {...props} />;
}

/**
 * The children of a branch: a `TreeGroup`, folded away while the sidebar shows only icons. An open panel is as tall as
 * `auto`, which cannot animate, so it publishes its content height as `--sidebar-fold-size` for the fold to run on.
 */
function SidebarMenuGroup({ className, ...props }: Omit<TreeGroupProps, 'ref'>): React.JSX.Element {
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
  return <TreeGroup ref={attach} className={cn('sidebar-fold', className)} {...props} />;
}

/** A rule between groups. */
function SidebarSeparator(props: React.ComponentProps<typeof Separator>): React.JSX.Element {
  return <Separator data-slot="sidebar-separator" {...props} />;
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
      data-slot="sidebar-rail"
      data-sidebar-side={side}
      className={cn('sidebar-rail', className)}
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
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarHeaderAction,
  SidebarHeaderContent,
  SidebarHeaderMedia,
  SidebarHeaderTitle,
  SidebarMenu,
  SidebarMenuAddon,
  SidebarMenuBranch,
  SidebarMenuChevron,
  SidebarMenuGroup,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarMenuRow,
  SidebarMenuTrigger,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};
export type {
  SidebarButtonProps,
  SidebarCollapsedMode,
  SidebarGroupProps,
  SidebarMenuTriggerProps,
  SidebarMode,
  SidebarProps,
  SidebarProviderProps,
  SidebarTriggerProps,
};
