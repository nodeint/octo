import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@workspace/ds/badge';
import { Button } from '@workspace/ds/button';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarMenu,
  SidebarProvider,
  SidebarRail,
  SidebarSub,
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
  return <Flex style={{ height: '26rem' }} bordered radius="md" overflow="hidden">{children}</Flex>;
}

function Page({ children = 'Main area' }: { children?: React.ReactNode }): React.JSX.Element {
  return (
    <Flex direction="column" gap="sm" p="lg" flex="1">
      <SidebarTrigger />
      <Text>{children}</Text>
    </Flex>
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
            <Input placeholder="Search" aria-label="Search conversations" />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup label="Today">
              <SidebarMenu>
                <SidebarItem active actions={<Button variant="plain" size="sm" shape="icon" aria-label="More"><Icon name="more-horizontal" /></Button>}>
                  Planning the launch
                </SidebarItem>
                <SidebarItem>Pricing page copy</SidebarItem>
              </SidebarMenu>
            </SidebarGroup>
            <SidebarGroup label="Yesterday">
              <SidebarMenu>
                <SidebarItem>Weekly report</SidebarItem>
                <SidebarItem>A conversation with a very long title that has to be cut off</SidebarItem>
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

export const FileTree: Story = {
  parameters: { docs: { description: { story: 'An IDE: nested folders to any depth, and a rail that resizes the sidebar by drag or arrow keys.' } } },
  render: () => (
    <SidebarProvider defaultWidth={224}>
      <Frame>
        <Sidebar label="Files">
          <SidebarContent>
            <SidebarMenu>
              <SidebarSub icon="folder" label="src" defaultOpen>
                <SidebarSub icon="folder" label="components" defaultOpen>
                  <SidebarItem icon="file">Button.tsx</SidebarItem>
                  <SidebarItem icon="file" active>Sidebar.tsx</SidebarItem>
                </SidebarSub>
                <SidebarItem icon="file" badge={<Badge>M</Badge>}>index.ts</SidebarItem>
              </SidebarSub>
              <SidebarItem icon="file">package.json</SidebarItem>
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
