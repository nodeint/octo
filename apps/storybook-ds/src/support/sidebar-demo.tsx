import { Avatar } from '@workspace/ds';
import { Badge } from '@workspace/ds/badge';
import { Button } from '@workspace/ds/button';
import { Collapsible } from '@workspace/ds/collapsible';
import { Drawer } from '@workspace/ds/drawer';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { Panel } from '@workspace/ds/panel';
import { ScrollArea } from '@workspace/ds/scroll-area';
import { Sidebar } from '@workspace/ds/sidebar';
import { Stack } from '@workspace/ds/stack';
import { Tooltip } from '@workspace/ds/tooltip';
import { Tree } from '@workspace/ds/tree';
import * as React from 'react';

/** The edge of the sidebar around a row, so its tooltip opens away from it. */
const SideContext = React.createContext<'left' | 'right'>('left');

/** The label of a row: its trigger, and a tooltip that names it while the sidebar shows only icons. */
export function SidebarRowTrigger(
  { iconLabel, children, ...props }: Sidebar.ButtonTrigger.Props,
): React.JSX.Element {
  const { mode } = Sidebar.useSidebar();
  const side = React.useContext(SideContext);
  const label = iconLabel ?? (typeof children === 'string' ? children : undefined);
  const labelRef = React.useRef<HTMLSpanElement>(null);
  // The tooltip wraps the trigger in every mode, so the label keeps its element when the rail folds and can fade out.
  return (
    <List.ItemContent>
      <List.ItemTitle>
        <Tooltip.Root disabled={mode !== 'icon' || label === undefined}>
          <Tooltip.Trigger
            render={(
              <Sidebar.ButtonTrigger iconLabel={label} {...props}>
                <Sidebar.ButtonLabel ref={labelRef}>{children}</Sidebar.ButtonLabel>
              </Sidebar.ButtonTrigger>
            )}
          />
          {label !== undefined && (
            // The rail hides the trigger's own box, the label: the tooltip points at the row, whose icon stays.
            <Tooltip.Portal>
              <Tooltip.Positioner
                side={side === 'left' ? 'right' : 'left'}
                anchor={() => labelRef.current?.closest('[data-sidebar="button"]') ?? null}
              >
                <Tooltip.Popup>
                  <Tooltip.Content>
                    {label}
                    <Tooltip.Arrow />
                  </Tooltip.Content>
                </Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          )}
        </Tooltip.Root>
      </List.ItemTitle>
    </List.ItemContent>
  );
}

/** The scrolling middle of a sidebar, with its viewport and scrollbar. */
export function SidebarScroll({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <Sidebar.Content>
      <ScrollArea.Viewport>
        <Stack gap="md">{children}</Stack>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner />
    </Sidebar.Content>
  );
}

/** The rows under a branch, with its guide line. */
export function SidebarSubmenu({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <Sidebar.MenuGroup>
      <Tree.Guide>
        <Tree.GroupList>{children}</Tree.GroupList>
      </Tree.Guide>
    </Sidebar.MenuGroup>
  );
}

export function SidebarToggle(): React.JSX.Element {
  return (
    <Sidebar.Trigger>
      <Icon name="panel-left" />
    </Sidebar.Trigger>
  );
}

/** The parts of a sidebar in a drawer over the page, from the side the sidebar sits on. */
function SidebarOverlay(
  { side, label, children }: { side: 'left' | 'right', label: string, children: React.ReactNode },
): React.JSX.Element {
  const { mode, setMode } = Sidebar.useSidebar();
  return (
    <Drawer.Root side={side} open={mode === 'expanded'} onOpenChange={(open) => setMode(open ? 'expanded' : 'hidden')}>
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Viewport>
          <Drawer.Popup aria-label={label}>
            <Drawer.Content render={<Panel.Root size="sm" tone="base" emphasis="surface-elevate" shadow="overlay" />}>
              {children}
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

type NavItemProps = {
  href?: string
  icon?: string
  selected?: boolean
  badge?: string
  tooltip?: string
  children: string
};

/** One link row of the demo menus. */
function NavItem({ href, icon, selected, badge, tooltip, children }: NavItemProps): React.JSX.Element {
  return (
    <Sidebar.MenuItem selected={selected}>
      <Sidebar.Button>
        {icon !== undefined && <Sidebar.MenuIcon name={icon} />}
        <SidebarRowTrigger
          iconLabel={tooltip}
          aria-current={selected === true ? 'page' : undefined}
          render={href === undefined ? undefined : <a href={href} />}
        >
          {children}
        </SidebarRowTrigger>
        {badge !== undefined && <Sidebar.ButtonAddon><Badge>{badge}</Badge></Sidebar.ButtonAddon>}
      </Sidebar.Button>
    </Sidebar.MenuItem>
  );
}

type AdminSidebarProps = Sidebar.Root.Props & {
  /** Shows the parts in a drawer over the page instead of beside it. */
  overlay?: boolean
};

/** An admin sidebar: grouped links, a submenu, a badge and the user. The Sidebar and AppShell stories share it. */
export function AdminSidebar(
  { overlay = false, side = 'left', label = 'Main', ...props }: AdminSidebarProps,
): React.JSX.Element {
  const parts = (
    <>
    <Sidebar.Header>
      <Sidebar.HeaderMedia><Icon name="sparkles" tone="primary" /></Sidebar.HeaderMedia>
      <Sidebar.HeaderContent><Sidebar.HeaderTitle>Octo Admin</Sidebar.HeaderTitle></Sidebar.HeaderContent>
    </Sidebar.Header>
    <SidebarScroll>
      <Sidebar.Group aria-labelledby="sidebar-platform">
        <Sidebar.GroupHeader>
          <Sidebar.GroupLabel id="sidebar-platform">Platform</Sidebar.GroupLabel>
        </Sidebar.GroupHeader>
        <Sidebar.Menu aria-label="Platform">
          <NavItem icon="home" selected href="#dashboard">Dashboard</NavItem>
          <NavItem icon="inbox" badge="3" href="#inbox">Inbox</NavItem>
          <Sidebar.MenuSub defaultOpen>
            <Sidebar.Button>
              <Sidebar.MenuIcon name="users" />
              <Collapsible.Trigger render={<SidebarRowTrigger>Team</SidebarRowTrigger>} />
              <Sidebar.ButtonAddon align="end">
                <Sidebar.MenuChevron />
              </Sidebar.ButtonAddon>
            </Sidebar.Button>
            <SidebarSubmenu>
              <NavItem href="#members">Members</NavItem>
              <NavItem href="#roles">Roles</NavItem>
            </SidebarSubmenu>
          </Sidebar.MenuSub>
        </Sidebar.Menu>
      </Sidebar.Group>
      <Sidebar.Group aria-labelledby="sidebar-workspace">
        <Sidebar.GroupHeader justify='space-between'>
          <Sidebar.GroupLabel id="sidebar-workspace">Workspace</Sidebar.GroupLabel>
          <Sidebar.GroupHeaderActions>
            <Button variant="muted" shape='icon' size="sm">
              <Icon name="plus" />
            </Button>
          </Sidebar.GroupHeaderActions>
        </Sidebar.GroupHeader>
        <Sidebar.Menu aria-label="Workspace">
          <NavItem icon="database" href="#data">Data</NavItem>
          <NavItem icon="settings" href="#settings">Settings</NavItem>
        </Sidebar.Menu>
      </Sidebar.Group>
    </SidebarScroll>
    <Sidebar.Footer bordered>
      <Sidebar.Menu aria-label="Account" width="full">
        <Sidebar.Button size="lg">
          <Sidebar.ButtonAddon>
            <Avatar.Root>
              <Avatar.Image src="" alt="" />
              <Avatar.Fallback>AL</Avatar.Fallback>
            </Avatar.Root>
          </Sidebar.ButtonAddon>
          <SidebarRowTrigger iconLabel="Account">
            Ada Lovelace
          </SidebarRowTrigger>
        </Sidebar.Button>
      </Sidebar.Menu>
    </Sidebar.Footer>
    </>
  );
  return (
    <SideContext.Provider value={side}>
      {overlay ? (
        <SidebarOverlay side={side} label={label}>{parts}</SidebarOverlay>
      ) : (
        <Sidebar.Root side={side} label={label} collapsedSize="lg" {...props}>
          {parts}
          <Sidebar.Rail />
        </Sidebar.Root>
      )}
    </SideContext.Provider>
  );
}
