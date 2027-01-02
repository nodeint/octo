'use client';

import * as React from 'react';

import { withDefaultVariant } from '../../lib/control';
import { useControllableState } from '../../lib/controllable-state';
import { clampWidth } from '../../lib/resize-width';
import { type Breakpoint, useResponsive, widerBreakpoint } from '../../lib/responsive';
import { Button as ButtonBase } from '../button';
import type { Control } from '../control';
import { Drawer } from '../drawer';
import { List } from '../list';
import { Panel } from '../panel';
import { Resizer } from '../resizer';
import { Separator as SeparatorBase } from '../separator';
import { Tree } from '../tree';

/**
 * How much of the sidebar shows. `expanded` shows everything, `icon` keeps a narrow rail of icons, and `hidden`
 * takes no space. On a narrow viewport the sidebar is a drawer instead and ignores the mode: see `isOpen`.
 */
type Mode = 'expanded' | 'icon' | 'hidden'

/** The mode a toggle collapses to. */
type CollapsedMode = Exclude<Mode, 'expanded'>

const DEFAULT_WIDTH = 256;
const DEFAULT_MIN_WIDTH = 200;
const DEFAULT_MAX_WIDTH = 480;

type SidebarSide = 'left' | 'right'

type ContextValue = {
  /** The mode the parts render in. It is always `expanded` while `isMobile`, since the drawer shows everything. */
  mode: Mode
  /** Whether the viewport is narrow, so the sidebar is a drawer. */
  isMobile: boolean
  /** Whether the sidebar shows its labels: `expanded` on a wide viewport, the drawer being open on a narrow one. */
  isOpen: boolean
  setOpen: (isOpen: boolean) => void
  setMode: (mode: Mode) => void
  /**
   * On a wide viewport collapses an expanded sidebar to `collapsedMode` and expands any other. On a narrow one opens
   * or closes the drawer.
   */
  toggle: () => void
  width: number
  setWidth: (width: number) => void
  minWidth: number
  maxWidth: number
  isResizing: boolean
  setResizing: (isResizing: boolean) => void
}

const SidebarContext = React.createContext<ContextValue | null>(null);

const SidebarSideContext = React.createContext<SidebarSide>('left');

/**
 * The breakpoint below which CSS hides the sidebar while hydrating, when `isMobile` is not known yet. `undefined` once
 * the viewport is known.
 */
const SidebarHydratingContext = React.createContext<Breakpoint | undefined>(undefined);

/** The state of the sidebar it is inside. It throws outside a `Sidebar.Provider`, which owns that state. */
function useSidebar(): ContextValue {
  const context = React.useContext(SidebarContext);
  if (context === null) {
    throw new Error('useSidebar must be used inside a Sidebar.Provider.');
  }
  return context;
}

/**
 * The state of one sidebar. It renders no element, so it places nothing: a layout puts the `Sidebar.Root` where it
 * wants. Use one provider per sidebar; a left and a right sidebar are two providers. The app stores the state:
 * this provider only reports changes through `onModeChange` and `onWidthChange`.
 */
function Provider({
  mode: modeProp,
  defaultMode = 'expanded',
  onModeChange,
  collapsedMode = 'icon',
  width: widthProp,
  defaultWidth = DEFAULT_WIDTH,
  onWidthChange,
  minWidth = DEFAULT_MIN_WIDTH,
  maxWidth = DEFAULT_MAX_WIDTH,
  mobileBelow = 'sm',
  children,
}: Provider.Props): React.JSX.Element {
  const [desktopMode, setMode] = useControllableState(modeProp, defaultMode, onModeChange);
  // Unknown while hydrating. The parts render their desktop form then, and `Root` leaves the choice to CSS.
  const resolvedMobile = useResponsive<boolean>({ base: true, [mobileBelow]: false });
  const isMobile = resolvedMobile === true;
  const hydratingBelow = resolvedMobile === undefined ? mobileBelow : undefined;
  // The drawer starts closed and is not the app's to store: a stored `expanded` means the desktop sidebar is open.
  const [isDrawerOpen, setDrawerOpen] = React.useState(false);
  const mode: Mode = isMobile ? 'expanded' : desktopMode;
  const isOpen = isMobile ? isDrawerOpen : desktopMode === 'expanded';
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (isMobile) setDrawerOpen(next);
      else setMode(next ? 'expanded' : collapsedMode);
    },
    [isMobile, setMode, collapsedMode]
  );
  const [width, setStoredWidth] = useControllableState(widthProp, defaultWidth, onWidthChange);
  const [isResizing, setResizing] = React.useState(false);

  const setWidth = React.useCallback(
    (next: number) => setStoredWidth(clampWidth(next, { min: minWidth, max: maxWidth })),
    [setStoredWidth, minWidth, maxWidth]
  );
  const toggle = React.useCallback(() => setOpen(!isOpen), [setOpen, isOpen]);

  const value = React.useMemo<ContextValue>(
    () => ({
      mode,
      isMobile,
      isOpen,
      setOpen,
      setMode,
      toggle,
      width: clampWidth(width, { min: minWidth, max: maxWidth }),
      setWidth,
      minWidth,
      maxWidth,
      isResizing,
      setResizing,
    }),
    [mode, isMobile, isOpen, setOpen, setMode, toggle, width, setWidth, minWidth, maxWidth, isResizing]
  );

  return (
    <SidebarContext.Provider value={value}>
      <SidebarHydratingContext.Provider value={hydratingBelow}>{children}</SidebarHydratingContext.Provider>
    </SidebarContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.Provider.Props`
namespace Provider {
  export type Props = {
    /** The mode, when the parent controls it. */
    mode?: Mode;
    defaultMode?: Mode;
    onModeChange?: (mode: Mode) => void;
    /** What the toggle collapses to. Defaults to `icon`. */
    collapsedMode?: CollapsedMode;
    /** The width in pixels, when the parent controls it. */
    width?: number;
    defaultWidth?: number;
    onWidthChange?: (width: number) => void;
    /** The narrowest width the rail allows. */
    minWidth?: number;
    /** The widest width the rail allows. */
    maxWidth?: number;
    /** The breakpoint below which the sidebar is a drawer. Defaults to `sm`, a viewport narrower than `40rem`. */
    mobileBelow?: Breakpoint;
    children?: React.ReactNode;
  };
}

/**
 * The panel props that give a sidebar its shape. `docked` fills its edge and draws a rule on the side of the main area.
 * `floating` is a card inset from every edge: it keeps its radius and the card surface, and the flex row stretches it
 * to the body's height between the margins.
 */
function shapeProps(
  layout: Root.Props['layout'],
  side: SidebarSide,
  size: Panel.Root.Props['size'],
): Pick<Panel.Root.Props, 'radius' | 'height' | 'bordered' | 'emphasis' | 'm'> {
  if (layout === 'floating') {
    return { radius: size, bordered: false, emphasis: 'surface-card', m: 'sm' };
  }
  return { radius: '0', height: 'full', bordered: side === 'left' ? 'end' : 'start' };
}

/**
 * A column of navigation or tools beside the main area: a `Panel.Root` rendered as `aside`. It fills the height its
 * parent gives it and sets no position, so any layout can hold it. Inside it use `Sidebar.Header`, `Sidebar.Content`
 * and `Sidebar.Footer`. On a narrow viewport (see `Sidebar.Provider`'s `mobileBelow`) it leaves the layout and its
 * parts open in a `Drawer` over the page from `side`, closed until `Sidebar.Trigger`; choosing a link closes it.
 */
function Root({
  side = 'left',
  size = 'sm',
  layout = 'docked',
  collapsedSize = 'md',
  label = 'Sidebar',
  render,
  style,
  children,
  ...props
}: Root.Props): React.JSX.Element {
  const { mode, width, isResizing, isMobile, isOpen, setOpen } = useSidebar();
  const hydratingBelow = React.useContext(SidebarHydratingContext);

  if (isMobile) {
    return (
      <SidebarSideContext.Provider value={side}>
        <Drawer.Root side={side} open={isOpen} onOpenChange={setOpen}>
          <Drawer.Portal>
            <Drawer.Backdrop />
            <Drawer.Viewport>
              <Drawer.Popup aria-label={label}>
                <Drawer.Content
                  size={size}
                  data-sidebar="drawer"
                  data-sidebar-mode={mode}
                  data-sidebar-collapsed-size={collapsedSize}
                  onClick={(event) => {
                    if (event.target instanceof Element && event.target.closest('a[href]') !== null) setOpen(false);
                  }}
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
        size={size}
        position="relative"
        {...shapeProps(layout, side, size)}
        aria-label={label}
        render={render ?? <aside />}
        data-sidebar-side={side}
        data-sidebar-mode={mode}
        data-sidebar-collapsed-size={collapsedSize}
        data-sidebar-resizing={isResizing ? '' : undefined}
        data-sidebar-hydrating={hydratingBelow === undefined ? undefined : ''}
        data-sidebar="root"
        style={{ '--sidebar-width': `${width}px`, ...style } as React.CSSProperties}
        {...props}
        hideBelow={hydratingBelow === undefined ? props.hideBelow : widerBreakpoint(hydratingBelow, props.hideBelow)}
      >
        {children}
      </Panel.Root>
    </SidebarSideContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.Root.Props`
namespace Root {
  export type Props = Panel.Root.Props & {
    /**
     * The panel size: its padding, radius and type step. Default `sm`, the size of a sidebar.
     */
    size?: Panel.Root.Props['size'];
    /**
     * `docked` fills its edge and draws a rule on the side facing the main area. `floating` is a card inset from every
     * edge with its radius and shadow; its margin is the `m` prop, and a margin prop given here overrides it. The
     * width does not include the margin. Default `docked`.
     */
    layout?: 'docked' | 'floating';
    /**
     * The control size the icon rail is one control wide for. A menu row of this size or smaller stays centered in
     * the rail while the sidebar is collapsed to `icon`; a row sets its own `size`. Default `md`.
     */
    collapsedSize?: Control.Size;
    /** The edge the sidebar sits on. It sets the border edge and the rail edge. */
    side?: SidebarSide;
    /** The accessible name of the sidebar. */
    label?: string;
  };
}

/** The pinned top of the sidebar, such as a logo, a workspace switcher or a search field. */
function Header(props: Header.Props): React.JSX.Element {
  return <Panel.Header data-sidebar="header" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.Header.Props`
namespace Header {
  export type Props = Panel.Header.Props;
}

/** The leading media of a header. It stays centered while the sidebar shows only icons. */
function HeaderMedia(props: HeaderMedia.Props): React.JSX.Element {
  return <Panel.HeaderMedia data-sidebar="header-media" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.HeaderMedia.Props`
namespace HeaderMedia {
  export type Props = Panel.HeaderMedia.Props;
}

/** The text column of a header. It is hidden while the sidebar shows only icons. */
function HeaderContent(props: HeaderContent.Props): React.JSX.Element {
  return <Panel.HeaderContent data-sidebar="header-content" data-sidebar-collapse="fade" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.HeaderContent.Props`
namespace HeaderContent {
  export type Props = Panel.HeaderContent.Props;
}

/** The title of a header. */
function HeaderTitle(props: HeaderTitle.Props): React.JSX.Element {
  return <Panel.HeaderTitle data-sidebar="header-title" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.HeaderTitle.Props`
namespace HeaderTitle {
  export type Props = Panel.HeaderTitle.Props;
}

/** The trailing controls of a header. They are hidden while the sidebar shows only icons. */
function HeaderAction(props: HeaderAction.Props): React.JSX.Element {
  return <Panel.HeaderAction data-sidebar="header-action" data-sidebar-collapse="fade" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.HeaderAction.Props`
namespace HeaderAction {
  export type Props = Panel.HeaderAction.Props;
}

/**
 * The part that scrolls: the header and footer stay put. A `Panel.ScrollArea`: it brings its own viewport,
 * scrollbar and corner, so pass the content as `children`.
 */
function Content(props: Content.Props): React.JSX.Element {
  return <Panel.ScrollArea data-sidebar="content" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.Content.Props`
namespace Content {
  export type Props = Panel.ScrollArea.Props;
}

/** The pinned bottom of the sidebar, such as the signed-in user. It has no rule or fill unless asked. */
function Footer({ bordered = false, filled = false, ...props }: Footer.Props): React.JSX.Element {
  return <Panel.Footer bordered={bordered} filled={filled} data-sidebar="footer" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.Footer.Props`
namespace Footer {
  export type Props = Panel.Footer.Props;
}

/** A set of rows. Put a `Sidebar.GroupHeader` first and name the group with `aria-labelledby` pointing at its `id`. */
function Group(props: Group.Props): React.JSX.Element {
  return <List.Group data-sidebar="group" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.Group.Props`
namespace Group {
  export type Props = List.Group.Props;
}

/** The row above a group's rows. It folds away while the sidebar shows only icons. */
function GroupHeader(props: GroupHeader.Props): React.JSX.Element {
  return <List.GroupHeader data-sidebar="group-header" data-sidebar-collapse="fold" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.GroupHeader.Props`
namespace GroupHeader {
  export type Props = List.GroupHeader.Props;
}

/** A trailing slot of a `Sidebar.GroupHeader` for a button or an icon. */
function GroupHeaderActions(props: GroupHeaderActions.Props): React.JSX.Element {
  return <List.GroupHeaderActions data-sidebar="group-header-actions" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.GroupHeaderActions.Props`
namespace GroupHeaderActions {
  export type Props = List.GroupHeaderActions.Props;
}

/** The title of a `Sidebar.Group`. Give it an `id` and point the group's `aria-labelledby` at it. */
function GroupLabel(props: GroupLabel.Props): React.JSX.Element {
  return <List.GroupLabel data-sidebar="group-label" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.GroupLabel.Props`
namespace GroupLabel {
  export type Props = List.GroupLabel.Props;
}

/**
 * The menu of a sidebar: a `Tree.Root`, with its keyboard and `role="tree"`. Name it with `aria-label` or
 * `aria-labelledby`.
 */
function Menu(props: Menu.Props): React.JSX.Element {
  return <Tree.Root data-sidebar="menu" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.Menu.Props`
namespace Menu {
  export type Props = Tree.Root.Props;
}

/** A leaf of the menu: a `Tree.Item`. */
function MenuItem(props: MenuItem.Props): React.JSX.Element {
  return <Tree.Item data-sidebar="menu-item" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.MenuItem.Props`
namespace MenuItem {
  export type Props = Tree.Item.Props;
}

/** An item that opens onto a `Sidebar.MenuGroup`: a `Tree.Branch`. */
function MenuSub(props: MenuSub.Props): React.JSX.Element {
  return <Tree.Branch data-sidebar="menu-sub" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.MenuSub.Props`
namespace MenuSub {
  export type Props = Tree.Branch.Props;
}

/** The row of an item: a `Tree.Button`. */
function Button(props: Button.Props): React.JSX.Element {
  return <Tree.Button data-sidebar="button" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.Button.Props`
namespace Button {
  export type Props = Tree.Button.Props;
}

/** The leading icon of a row: a `Tree.ItemIcon`. It stays visible while the sidebar shows only icons. */
function MenuIcon(props: MenuIcon.Props): React.JSX.Element {
  return <Tree.ItemIcon data-sidebar="menu-icon" emphasis="subtle" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.MenuIcon.Props`
namespace MenuIcon {
  export type Props = Tree.ItemIcon.Props;
}

/**
 * The primary action of a row: a `Tree.Trigger`. Put a `Sidebar.ButtonLabel` in it, which hides while the sidebar
 * shows only icons; there `iconLabel` names the trigger.
 */
function ButtonTrigger({ iconLabel, ...props }: ButtonTrigger.Props): React.JSX.Element {
  const { mode } = useSidebar();
  return (
    <Tree.Trigger
      data-sidebar="button-trigger"
      aria-label={mode === 'icon' ? iconLabel : undefined}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.ButtonTrigger.Props`
namespace ButtonTrigger {
  export type Props = Tree.Trigger.Props & {
    /** The accessible name while the sidebar shows only icons. */
    iconLabel?: string;
  };
}

/** The text of a `Sidebar.ButtonTrigger`. It fades out while the sidebar shows only icons. */
function ButtonLabel(props: ButtonLabel.Props): React.JSX.Element {
  return <span data-sidebar="button-label" data-sidebar-collapse="fade" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.ButtonLabel.Props`
namespace ButtonLabel {
  export type Props = React.ComponentProps<'span'>;
}

/** A trailing element of a row, such as a badge or a button: a `Tree.ButtonAddon`. */
function ButtonAddon(props: ButtonAddon.Props): React.JSX.Element {
  return <Tree.ButtonAddon data-sidebar="button-addon" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.ButtonAddon.Props`
namespace ButtonAddon {
  export type Props = Tree.ButtonAddon.Props;
}

/** The chevron at the end of a branch row: a `Tree.Chevron`, hidden while the sidebar shows only icons. */
function MenuChevron(props: MenuChevron.Props): React.ReactNode {
  return <Tree.Chevron data-sidebar="menu-chevron" data-sidebar-collapse="fade" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.MenuChevron.Props`
namespace MenuChevron {
  export type Props = Tree.Chevron.Props;
}

/**
 * The children of a branch: a `Tree.Group`, folded away while the sidebar shows only icons. Put a `Tree.Guide` with a
 * `Tree.GroupList` in it. An open panel is as tall as `auto`, which cannot animate, so it publishes its content
 * height as `--sidebar-fold-size` for the fold to run on.
 */
function MenuGroup(props: MenuGroup.Props): React.JSX.Element {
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
  return <Tree.Group ref={attach} data-sidebar="menu-group" data-sidebar-collapse="fold" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.MenuGroup.Props`
namespace MenuGroup {
  export type Props = Omit<Tree.Group.Props, 'ref'>;
}

/** A rule between groups. */
function Separator(props: Separator.Props): React.JSX.Element {
  return <SeparatorBase data-sidebar="separator" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.Separator.Props`
namespace Separator {
  export type Props = SeparatorBase.Props;
}

/**
 * A button that collapses an expanded sidebar and expands any other; on a narrow viewport it opens and closes the
 * drawer. It holds the glyph you pass, such as `<Icon name="panel-left" />`, and is named `Toggle sidebar`. Place it
 * anywhere under the provider.
 */
function Trigger({ onClick, ...props }: Trigger.Props): React.JSX.Element {
  const { toggle, isOpen } = useSidebar();
  return (
    <ButtonBase
      data-sidebar="trigger"
      shape="icon"
      aria-label="Toggle sidebar"
      aria-expanded={isOpen}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) toggle();
      }}
      {...withDefaultVariant(props, 'ghost')}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.Trigger.Props`
namespace Trigger {
  export type Props = ButtonBase.Props;
}

/**
 * The strip on the edge that faces the main area. Dragging it, or pressing the arrow keys, Home or End while it has
 * focus, resizes the sidebar. It shows only while the sidebar is expanded.
 */
function Rail(props: Rail.Props): React.JSX.Element {
  const { width, setWidth, minWidth, maxWidth, setResizing, mode, isMobile } = useSidebar();
  const side = React.useContext(SidebarSideContext);

  if (isMobile || mode !== 'expanded') return <></>;

  return (
    <Resizer
      aria-label="Resize sidebar"
      data-sidebar="rail"
      data-sidebar-side={side}
      edge={side === 'left' ? 'end' : 'start'}
      value={width}
      min={minWidth}
      max={maxWidth}
      onValueChange={setWidth}
      onResizingChange={setResizing}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Sidebar.Rail.Props`
namespace Rail {
  export type Props = React.ComponentProps<'div'>;
}

export {
  Button,
  ButtonAddon,
  ButtonLabel,
  ButtonTrigger,
  Content,
  Footer,
  Group,
  GroupHeader,
  GroupHeaderActions,
  GroupLabel,
  Header,
  HeaderAction,
  HeaderContent,
  HeaderMedia,
  HeaderTitle,
  Menu,
  MenuChevron,
  MenuGroup,
  MenuIcon,
  MenuItem,
  MenuSub,
  Provider,
  Rail,
  Root,
  Separator,
  Trigger,
  useSidebar,
};
export type { CollapsedMode, Mode };
