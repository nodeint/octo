import { Badge } from '@workspace/ds/badge';
import { CollapsibleTrigger } from '@workspace/ds/collapsible';
import { Icon } from '@workspace/ds/icon';
import type { SidebarProps } from '@workspace/ds/sidebar';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarHeaderContent,
  SidebarHeaderMedia,
  SidebarHeaderTitle,
  SidebarMenu,
  SidebarMenuChevron,
  SidebarMenuGroup,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarMenuItemButton,
  SidebarMenuItemButtonAddon,
  SidebarMenuItemTrigger,
  SidebarMenuSub,
  SidebarRail,
} from '@workspace/ds/sidebar';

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
    <SidebarMenuItem selected={selected}>
      <SidebarMenuItemButton>
        {icon !== undefined && <SidebarMenuIcon name={icon} />}
        <SidebarMenuItemTrigger
          tooltip={tooltip}
          aria-current={selected === true ? 'page' : undefined}
          render={href === undefined ? undefined : <a href={href} />}
        >
          {children}
        </SidebarMenuItemTrigger>
        {badge !== undefined && <SidebarMenuItemButtonAddon><Badge>{badge}</Badge></SidebarMenuItemButtonAddon>}
      </SidebarMenuItemButton>
    </SidebarMenuItem>
  );
}

/** An admin sidebar: grouped links, a submenu, a badge and the user. The Sidebar and AppShell stories share it. */
export function AdminSidebar(props: SidebarProps): React.JSX.Element {
  return (
    <Sidebar label="Main" {...props}>
      <SidebarHeader>
        <SidebarHeaderMedia><Icon name="sparkles" /></SidebarHeaderMedia>
        <SidebarHeaderContent><SidebarHeaderTitle>Octo Admin</SidebarHeaderTitle></SidebarHeaderContent>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup label="Platform">
          <SidebarMenu aria-label="Platform">
            <NavItem icon="home" selected href="#dashboard">Dashboard</NavItem>
            <NavItem icon="inbox" badge="3" href="#inbox">Inbox</NavItem>
            <SidebarMenuSub defaultOpen>
              <SidebarMenuItemButton>
                <SidebarMenuIcon name="users" />
                <CollapsibleTrigger render={<SidebarMenuItemTrigger>Team</SidebarMenuItemTrigger>} />
                <SidebarMenuChevron />
              </SidebarMenuItemButton>
              <SidebarMenuGroup>
                <NavItem href="#members">Members</NavItem>
                <NavItem href="#roles">Roles</NavItem>
              </SidebarMenuGroup>
            </SidebarMenuSub>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup label="Workspace" collapsible>
          <SidebarMenu aria-label="Workspace">
            <NavItem icon="database" href="#data">Data</NavItem>
            <NavItem icon="settings" href="#settings">Settings</NavItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter bordered>
        <SidebarMenu aria-label="Account" width="full">
          <NavItem icon="user" tooltip="Account">Ada Lovelace</NavItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
