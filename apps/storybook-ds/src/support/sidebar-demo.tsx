import { Avatar, AvatarFallback, AvatarImage } from '@workspace/ds';
import { Badge } from '@workspace/ds/badge';
import { Button } from '@workspace/ds/button';
import { CollapsibleTrigger } from '@workspace/ds/collapsible';
import { Icon } from '@workspace/ds/icon';
import type { SidebarProps } from '@workspace/ds/sidebar';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupHeader,
  SidebarGroupHeaderActions,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarHeaderContent,
  SidebarHeaderMedia,
  SidebarHeaderTitle,
  SidebarMenu,
  SidebarMenuChevron,
  SidebarMenuGroup,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarButton,
  SidebarButtonAddon,
  SidebarButtonTrigger,
  SidebarMenuSub,
  SidebarRail,
  SidebarTrigger,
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
      <SidebarButton>
        {icon !== undefined && <SidebarMenuIcon name={icon} />}
        <SidebarButtonTrigger
          tooltip={tooltip}
          aria-current={selected === true ? 'page' : undefined}
          render={href === undefined ? undefined : <a href={href} />}
        >
          {children}
        </SidebarButtonTrigger>
        {badge !== undefined && <SidebarButtonAddon><Badge>{badge}</Badge></SidebarButtonAddon>}
      </SidebarButton>
    </SidebarMenuItem>
  );
}

/** An admin sidebar: grouped links, a submenu, a badge and the user. The Sidebar and AppShell stories share it. */
export function AdminSidebar(props: SidebarProps): React.JSX.Element {
  return (
    <Sidebar label="Main" collapsedSize="lg" {...props}>
      <SidebarHeader>
        <SidebarHeaderMedia><Icon name="sparkles" tone="primary" /></SidebarHeaderMedia>
        <SidebarHeaderContent><SidebarHeaderTitle>Octo Admin</SidebarHeaderTitle></SidebarHeaderContent>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup aria-labelledby="sidebar-platform">
          <SidebarGroupHeader>
            <SidebarGroupLabel id="sidebar-platform">Platform</SidebarGroupLabel>
          </SidebarGroupHeader>
          <SidebarMenu aria-label="Platform">
            <NavItem icon="home" selected href="#dashboard">Dashboard</NavItem>
            <NavItem icon="inbox" badge="3" href="#inbox">Inbox</NavItem>
            <SidebarMenuSub defaultOpen>
              <SidebarButton>
                <SidebarMenuIcon name="users" />
                <CollapsibleTrigger render={<SidebarButtonTrigger>Team</SidebarButtonTrigger>} />
                <SidebarButtonAddon position="end">
                  <SidebarMenuChevron />
                </SidebarButtonAddon>
              </SidebarButton>
              <SidebarMenuGroup>
                <NavItem href="#members">Members</NavItem>
                <NavItem href="#roles">Roles</NavItem>
              </SidebarMenuGroup>
            </SidebarMenuSub>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup aria-labelledby="sidebar-workspace">
          <SidebarGroupHeader justify='space-between'>
            <SidebarGroupLabel id="sidebar-workspace">Workspace</SidebarGroupLabel>
            <SidebarGroupHeaderActions>
              <Button variant="muted" shape='icon' size="sm">
                <Icon name="plus" />
              </Button>
            </SidebarGroupHeaderActions>
          </SidebarGroupHeader>
          <SidebarMenu aria-label="Workspace">
            <NavItem icon="database" href="#data">Data</NavItem>
            <NavItem icon="settings" href="#settings">Settings</NavItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter bordered>
        <SidebarMenu aria-label="Account" width="full">
          <SidebarButton size="lg">
            <SidebarButtonAddon>
              <Avatar>
                <AvatarImage src="" alt="" />
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
            </SidebarButtonAddon>
            <SidebarButtonTrigger tooltip="Account">
              Ada Lovelace
            </SidebarButtonTrigger>
          </SidebarButton>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
