import type { Meta, StoryObj } from '@storybook/react-vite';
import { Media } from '@workspace/ds';
import { Badge } from '@workspace/ds/badge';
import { CollapsibleTrigger } from '@workspace/ds/collapsible';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuItemIcon,
  DropdownMenuPopup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@workspace/ds/dropdown-menu';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import {
  Sidebar,
  SidebarButton,
  SidebarButtonAddon,
  SidebarButtonTrigger,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupHeader,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuChevron,
  SidebarMenuGroup,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from '@workspace/ds/sidebar';
import { Text } from '@workspace/ds/text';
import { expect, userEvent, within } from 'storybook/test';

import { openDialog } from '../support/dialog';
import { browserPointer } from '../support/pointer';
import { AdminSidebar } from '../support/sidebar-demo';

const meta = {
  title: 'Components/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  argTypes: {
    side: { control: 'inline-radio', options: ['left', 'right'], description: 'The edge the sidebar sits on.' },
    overlay: { control: 'boolean', description: 'Shows the sidebar in a drawer over the page instead of beside it.' },
    label: { control: 'text', description: 'The accessible name of the sidebar.' },
  },
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        component:
          'A column of navigation or tools beside the main area. It fills the height its parent gives it and sets no '
          + 'position, so it works in any layout; `AppShell` is one such layout. `SidebarProvider` holds the state of one '
          + 'sidebar (`mode`: `expanded`, `icon` or `hidden`, and the width). Use `Drawer` for a panel that is never docked.',
      },
    },
  },
} satisfies Meta<typeof Sidebar>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A fixed-height frame: the sidebar fills the height of its parent. */
function Frame({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <Flex.Root style={{ height: '26rem' }} bordered radius="md" overflow="hidden">{children}</Flex.Root>;
}

function Page({ children = 'Main area' }: { children?: React.ReactNode }): React.JSX.Element {
  return (
    <Flex.Root direction="column" gap="sm" p="lg" flex="1">
      <SidebarTrigger />
      <Text>{children}</Text>
    </Flex.Root>
  );
}

export const Demo: Story = {
  args: { side: 'left', overlay: false },
  parameters: { docs: { description: { story: 'An admin sidebar: groups, a submenu, a badge, a folding group and a footer. Use the controls to move it.' } } },
  render: (args) => (
    <SidebarProvider>
      <Frame>
        {args.side === 'right' && <Page />}
        <AdminSidebar {...args} />
        {args.side !== 'right' && <Page />}
      </Frame>
    </SidebarProvider>
  ),
};

export const Sides: Story = {
  parameters: { docs: { description: { story: 'A right sidebar takes its border and its resize strip on the other edge.' } } },
  render: () => (
    <SidebarProvider>
      <Frame>
        <Page />
        <AdminSidebar side="right" />
      </Frame>
    </SidebarProvider>
  ),
};

export const IconOnly: Story = {
  parameters: { docs: { description: { story: 'In `icon` mode only the icons stay, each named by a tooltip and an `aria-label`.' } } },
  render: () => (
    <SidebarProvider defaultMode="icon">
      <Frame>
        <AdminSidebar />
        <Page />
      </Frame>
    </SidebarProvider>
  ),
};

export const Hidden: Story = {
  parameters: { docs: { description: { story: 'In `hidden` mode the sidebar takes no space; the trigger brings it back.' } } },
  render: () => (
    <SidebarProvider defaultMode="hidden">
      <Frame>
        <AdminSidebar />
        <Page />
      </Frame>
    </SidebarProvider>
  ),
};

export const Overlay: Story = {
  tags: ['!autodocs'],
  parameters: {
    screenshot: 'page',
    docs: { description: { story: 'With `overlay` the sidebar opens in a drawer from its side, opened here.' } },
  },
  render: () => (
    <SidebarProvider defaultMode="hidden">
      <SidebarTrigger />
      <AdminSidebar overlay />
    </SidebarProvider>
  ),
  play: async ({ canvasElement }) => {
    await openDialog(canvasElement, 'Toggle sidebar');
  },
};

export const RowActions: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A chat app: a search field in the header, conversations grouped by day, and `actions` that show over '
          + 'the end of a hovered row. The hover runs only under Vitest.',
      },
    },
  },
  play: async ({ canvas }) => {
    const pointer = await browserPointer();
    if (pointer === undefined) return;
    await pointer.hover(canvas.getByRole('button', { name: 'Planning the launch' }));
  },
  render: () => (
    <SidebarProvider>
      <Frame>
        <Sidebar label="Conversations">
          <SidebarHeader>
            <Media></Media>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup aria-labelledby="sidebar-today">
              <SidebarGroupHeader>
                <SidebarGroupLabel id="sidebar-today">Today</SidebarGroupLabel>
              </SidebarGroupHeader>
              <SidebarMenu aria-label="Today">
                <SidebarMenuItem selected>
                  <SidebarButton>
                    <SidebarButtonTrigger>Planning the launch</SidebarButtonTrigger>
                    <SidebarButtonAddon>
                      <DropdownMenu>
                        <DropdownMenuTrigger variant="ghost" size="sm" shape="icon" aria-label="More">
                          <Icon name="more-horizontal" />
                        </DropdownMenuTrigger>
                        <DropdownMenuPopup><DropdownMenuContent>
                          <DropdownMenuItem><DropdownMenuItemIcon name="pencil" />Rename</DropdownMenuItem>
                          <DropdownMenuItem><DropdownMenuItemIcon name="file-archive" />Archive</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem variant="destructive"><DropdownMenuItemIcon name="trash" />Delete</DropdownMenuItem>
                        </DropdownMenuContent></DropdownMenuPopup>
                      </DropdownMenu>
                    </SidebarButtonAddon>
                  </SidebarButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarButton>
                    <SidebarButtonTrigger>Pricing page copy</SidebarButtonTrigger>
                  </SidebarButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
            <SidebarGroup aria-labelledby="sidebar-yesterday">
              <SidebarGroupHeader>
                <SidebarGroupLabel id="sidebar-yesterday">Yesterday</SidebarGroupLabel>
              </SidebarGroupHeader>
              <SidebarMenu aria-label="Yesterday">
                <SidebarMenuItem>
                  <SidebarButton>
                    <SidebarButtonTrigger>Weekly report</SidebarButtonTrigger>
                  </SidebarButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarButton>
                    <SidebarButtonTrigger>
                      A conversation with a very long title that has to be cut off
                    </SidebarButtonTrigger>
                  </SidebarButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          <SidebarRail />
        </Sidebar>
        <Page />
      </Frame>
    </SidebarProvider>
  ),
};

export const Buttons: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A `SidebarButton` is a button in the look of a menu row, outside the menu. Pass `render` to make it the trigger '
          + 'of a `DropdownMenu`; in `icon` mode its label folds away and a tooltip names it.',
      },
    },
  },
  render: () => (
    <SidebarProvider>
      <Frame>
        <Sidebar label="Workspace" collapsedSize="lg">
          <SidebarHeader>
            <SidebarButton size="lg">
              <SidebarMenuIcon name="building" tone="primary" />
              <SidebarButtonTrigger>App name</SidebarButtonTrigger>
              <Icon data-sidebar-collapse="fade" name="chevron-right" />
            </SidebarButton>
          </SidebarHeader>
          <SidebarContent>
            <SidebarButton onClick={() => undefined}>
              <SidebarMenuIcon name="plus" />
              <SidebarButtonTrigger>New chat</SidebarButtonTrigger>
            </SidebarButton>
          </SidebarContent>
          <SidebarFooter bordered>
            <DropdownMenu>
              <DropdownMenuTrigger render={(
                <SidebarButton>
                  <SidebarMenuIcon name="settings2" />
                  <SidebarButtonTrigger>Settings</SidebarButtonTrigger>
                </SidebarButton>
              )} />
              <DropdownMenuPopup side='top'>
                <DropdownMenuContent width="anchor">
                  <DropdownMenuItem><DropdownMenuItemIcon name="user" />Profile</DropdownMenuItem>
                  <DropdownMenuItem><DropdownMenuItemIcon name="settings" />Preferences</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive"><DropdownMenuItemIcon name="log-out" />Log out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenuPopup>
            </DropdownMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <Page />
      </Frame>
    </SidebarProvider>
  ),
};

type FolderProps = { name: string, children: React.ReactNode };

function Folder({ name, children }: FolderProps): React.JSX.Element {
  return (
    <SidebarMenuSub defaultOpen>
      <SidebarButton>
        <SidebarMenuIcon name="folder" />
        <CollapsibleTrigger render={<SidebarButtonTrigger>{name}</SidebarButtonTrigger>} />
        <SidebarMenuChevron />
      </SidebarButton>
      <SidebarMenuGroup>{children}</SidebarMenuGroup>
    </SidebarMenuSub>
  );
}

type FileProps = { name: string, selected?: boolean, badge?: string };

function File({ name, selected, badge }: FileProps): React.JSX.Element {
  return (
    <SidebarMenuItem selected={selected}>
      <SidebarButton>
        <SidebarMenuIcon name="file" />
        <SidebarButtonTrigger>{name}</SidebarButtonTrigger>
        {badge !== undefined && (
          <SidebarButtonAddon><Badge>{badge}</Badge></SidebarButtonAddon>
        )}
      </SidebarButton>
    </SidebarMenuItem>
  );
}

export const FileTree: Story = {
  parameters: { docs: { description: { story: 'An IDE: nested folders to any depth, and a rail that resizes the sidebar by drag or arrow keys.' } } },
  render: () => (
    <SidebarProvider defaultWidth={224}>
      <Frame>
        <Sidebar label="Files">
          <SidebarContent>
            <SidebarMenu aria-label="Files">
              <Folder name="src">
                <Folder name="components">
                  <File name="Button.tsx" />
                  <File name="Sidebar.tsx" selected />
                </Folder>
                <File name="index.ts" badge="M" />
              </Folder>
              <File name="package.json" />
            </SidebarMenu>
          </SidebarContent>
          <SidebarRail />
        </Sidebar>
        <Page>Editor</Page>
      </Frame>
    </SidebarProvider>
  ),
};

export const ToggleCollapsesToIcons: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The trigger collapses an expanded sidebar to icons, and each link keeps its name.' } } },
  render: () => (
    <SidebarProvider>
      <Frame>
        <AdminSidebar />
        <Page />
      </Frame>
    </SidebarProvider>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Toggle sidebar' }));
    await expect(canvas.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'page');
    await expect(canvas.getByRole('complementary', { name: 'Main' })).toHaveAttribute('data-sidebar-mode', 'icon');
  },
};

export const RailResizesByKeyboard: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'With focus on the rail, the arrow keys resize the sidebar and Home and End jump to the limits.' } } },
  render: () => (
    <SidebarProvider>
      <Frame>
        <AdminSidebar />
        <Page />
      </Frame>
    </SidebarProvider>
  ),
  play: async ({ canvasElement }) => {
    const rail = within(canvasElement).getByRole('separator', { name: 'Resize sidebar' });
    rail.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(rail).toHaveAttribute('aria-valuenow', '272');
    await userEvent.keyboard('{End}');
    await expect(rail).toHaveAttribute('aria-valuenow', '480');
  },
};
