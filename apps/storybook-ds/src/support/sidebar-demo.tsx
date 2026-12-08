import { Badge } from '@workspace/ds/badge';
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
  SidebarItem,
  SidebarMenu,
  SidebarRail,
  SidebarSub,
} from '@workspace/ds/sidebar';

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
          <SidebarMenu>
            <SidebarItem icon="home" active render={<a href="#dashboard" />}>Dashboard</SidebarItem>
            <SidebarItem icon="inbox" badge={<Badge>3</Badge>} render={<a href="#inbox" />}>Inbox</SidebarItem>
            <SidebarSub icon="users" label="Team" defaultOpen>
              <SidebarItem render={<a href="#members" />}>Members</SidebarItem>
              <SidebarItem render={<a href="#roles" />}>Roles</SidebarItem>
            </SidebarSub>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup label="Workspace" collapsible>
          <SidebarMenu>
            <SidebarItem icon="database" render={<a href="#data" />}>Data</SidebarItem>
            <SidebarItem icon="settings" render={<a href="#settings" />}>Settings</SidebarItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarItem icon="user" tooltip="Account">Ada Lovelace</SidebarItem>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
