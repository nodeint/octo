import type { Meta, StoryObj } from '@storybook/react-vite';
import { Media } from '@workspace/ds';
import { Badge } from '@workspace/ds/badge';
import { Collapsible } from '@workspace/ds/collapsible';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { Sidebar } from '@workspace/ds/sidebar';
import { Text } from '@workspace/ds/text';
import { renderToString } from 'react-dom/server';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { openDialog } from '../support/dialog';
import { DropdownMenuSurface, MenuItemIcon } from '../support/menu';
import { browserPointer } from '../support/pointer';
import {
  AdminSidebar,
  SidebarRowTrigger,
  SidebarScroll,
  SidebarSubmenu,
  SidebarToggle,
} from '../support/sidebar-demo';

const meta = {
  title: 'Components/Sidebar',
  component: Sidebar.Root,
  tags: ['autodocs'],
  argTypes: {
    side: { control: 'inline-radio', options: ['left', 'right'], description: 'The edge the sidebar sits on.' },
    label: { control: 'text', description: 'The accessible name of the sidebar.' },
  },
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        component:
          'A column of navigation or tools beside the main area. It fills the height its parent gives it and sets no '
          + 'position, so it works in any layout; `AppShell` is one such layout. `Sidebar.Provider` holds the state of one '
          + 'sidebar (`mode`: `expanded`, `icon` or `hidden`, and the width). Use `Drawer` for a panel that is never docked.',
      },
    },
  },
} satisfies Meta<typeof Sidebar.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A fixed-height frame: the sidebar fills the height of its parent. */
function Frame({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <Flex style={{ height: '26rem' }} bordered radius="md" overflow="hidden">{children}</Flex>;
}

function Page({ children = 'Main area' }: { children?: React.ReactNode }): React.JSX.Element {
  return (
    <Flex direction="column" gap="sm" p="lg" flex="1">
      <SidebarToggle />
      <Text>{children}</Text>
    </Flex>
  );
}

export const Demo: Story = {
  args: { side: 'left' },
  parameters: { docs: { description: { story: 'An admin sidebar: groups, a submenu, a badge, a folding group and a footer. Use the controls to move it.' } } },
  render: (args) => (
    <Sidebar.Provider>
      <Frame>
        {args.side === 'right' && <Page />}
        <AdminSidebar {...args} />
        {args.side !== 'right' && <Page />}
      </Frame>
    </Sidebar.Provider>
  ),
};

export const Sides: Story = {
  parameters: { docs: { description: { story: 'A right sidebar takes its border and its resize strip on the other edge.' } } },
  render: () => (
    <Sidebar.Provider>
      <Frame>
        <Page />
        <AdminSidebar side="right" />
      </Frame>
    </Sidebar.Provider>
  ),
};

export const Layouts: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A `floating` sidebar is a card inset from every edge of its frame, with its radius and shadow. A `docked` one '
          + 'fills its edge and draws a rule on the side of the main area.',
      },
    },
  },
  render: () => (
    <Sidebar.Provider>
      <Frame>
        <AdminSidebar layout="floating" />
        <Page />
      </Frame>
    </Sidebar.Provider>
  ),
};

export const IconOnly: Story = {
  parameters: { docs: { description: { story: 'In `icon` mode only the icons stay, each named by a tooltip and an `aria-label`.' } } },
  render: () => (
    <Sidebar.Provider defaultMode="icon">
      <Frame>
        <AdminSidebar />
        <Page />
      </Frame>
    </Sidebar.Provider>
  ),
};

export const Hidden: Story = {
  parameters: { docs: { description: { story: 'In `hidden` mode the sidebar takes no space; the trigger brings it back.' } } },
  render: () => (
    <Sidebar.Provider defaultMode="hidden">
      <Frame>
        <AdminSidebar />
        <Page />
      </Frame>
    </Sidebar.Provider>
  ),
};

export const Overlay: Story = {
  tags: ['!autodocs'],
  parameters: {
    screenshot: 'page',
    docs: { description: { story: 'The same parts in a `Drawer` open from the side of the sidebar, opened here.' } },
  },
  render: () => (
    <Sidebar.Provider defaultMode="hidden">
      <SidebarToggle />
      <AdminSidebar overlay />
    </Sidebar.Provider>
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
          + 'the end of a hovered row. A title longer than its row ends in an ellipsis. The hover runs only under Vitest.',
      },
    },
  },
  play: async ({ canvas }) => {
    const pointer = await browserPointer();
    if (pointer === undefined) return;
    await pointer.hover(canvas.getByRole('button', { name: 'Planning the launch' }));
  },
  render: () => (
    <Sidebar.Provider>
      <Frame>
        <Sidebar.Root label="Conversations">
          <Sidebar.Header>
            <Media></Media>
          </Sidebar.Header>
          <SidebarScroll>
            <Sidebar.Group aria-labelledby="sidebar-today">
              <Sidebar.GroupHeader>
                <Sidebar.GroupLabel id="sidebar-today">Today</Sidebar.GroupLabel>
              </Sidebar.GroupHeader>
              <Sidebar.Menu aria-label="Today">
                <Sidebar.MenuItem selected>
                  <Sidebar.Button>
                    <SidebarRowTrigger>Planning the launch</SidebarRowTrigger>
                    <Sidebar.ButtonAddon>
                      <DropdownMenu.Root>
                        <DropdownMenu.Trigger variant="ghost" size="sm" shape="icon" aria-label="More">
                          <Icon name="more-horizontal" />
                        </DropdownMenu.Trigger>
                        <DropdownMenuSurface>
                          <DropdownMenu.Item><MenuItemIcon name="pencil" />Rename</DropdownMenu.Item>
                          <DropdownMenu.Item><MenuItemIcon name="file-archive" />Archive</DropdownMenu.Item>
                          <DropdownMenu.Separator />
                          <DropdownMenu.Item variant="destructive"><MenuItemIcon name="trash" />Delete</DropdownMenu.Item>
                        </DropdownMenuSurface>
                      </DropdownMenu.Root>
                    </Sidebar.ButtonAddon>
                  </Sidebar.Button>
                </Sidebar.MenuItem>
                <Sidebar.MenuItem>
                  <Sidebar.Button>
                    <SidebarRowTrigger>Pricing page copy</SidebarRowTrigger>
                  </Sidebar.Button>
                </Sidebar.MenuItem>
              </Sidebar.Menu>
            </Sidebar.Group>
            <Sidebar.Group aria-labelledby="sidebar-yesterday">
              <Sidebar.GroupHeader>
                <Sidebar.GroupLabel id="sidebar-yesterday">Yesterday</Sidebar.GroupLabel>
              </Sidebar.GroupHeader>
              <Sidebar.Menu aria-label="Yesterday">
                <Sidebar.MenuItem>
                  <Sidebar.Button>
                    <SidebarRowTrigger>Weekly report</SidebarRowTrigger>
                  </Sidebar.Button>
                </Sidebar.MenuItem>
                <Sidebar.MenuItem>
                  <Sidebar.Button>
                    <SidebarRowTrigger>
                      A conversation with a very long title that has to be cut off
                    </SidebarRowTrigger>
                  </Sidebar.Button>
                </Sidebar.MenuItem>
              </Sidebar.Menu>
            </Sidebar.Group>
          </SidebarScroll>
          <Sidebar.Rail />
        </Sidebar.Root>
        <Page />
      </Frame>
    </Sidebar.Provider>
  ),
};

export const Buttons: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A `Sidebar.Button` is a button in the look of a menu row, outside the menu. Pass `render` to make it the trigger '
          + 'of a `DropdownMenu`; in `icon` mode its label folds away and a tooltip names it.',
      },
    },
  },
  render: () => (
    <Sidebar.Provider>
      <Frame>
        <Sidebar.Root label="Workspace" collapsedSize="lg">
          <Sidebar.Header>
            <Sidebar.Button size="lg">
              <Sidebar.MenuIcon name="building" tone="primary" />
              <SidebarRowTrigger>App name</SidebarRowTrigger>
              <Icon data-sidebar-collapse="fade" name="chevron-right" />
            </Sidebar.Button>
          </Sidebar.Header>
          <SidebarScroll>
            <Sidebar.Button onClick={() => undefined}>
              <Sidebar.MenuIcon name="plus" />
              <SidebarRowTrigger>New chat</SidebarRowTrigger>
            </Sidebar.Button>
          </SidebarScroll>
          <Sidebar.Footer bordered>
            <DropdownMenu.Root>
              <DropdownMenu.Trigger render={(
                <Sidebar.Button>
                  <Sidebar.MenuIcon name="settings2" />
                  <SidebarRowTrigger>Settings</SidebarRowTrigger>
                </Sidebar.Button>
              )} />
              <DropdownMenuSurface side='top' width="anchor">
                  <DropdownMenu.Item><MenuItemIcon name="user" />Profile</DropdownMenu.Item>
                  <DropdownMenu.Item><MenuItemIcon name="settings" />Preferences</DropdownMenu.Item>
                  <DropdownMenu.Separator />
                  <DropdownMenu.Item variant="destructive"><MenuItemIcon name="log-out" />Log out</DropdownMenu.Item>
                </DropdownMenuSurface>
            </DropdownMenu.Root>
          </Sidebar.Footer>
          <Sidebar.Rail />
        </Sidebar.Root>
        <Page />
      </Frame>
    </Sidebar.Provider>
  ),
};

type FolderProps = { name: string, children: React.ReactNode };

function Folder({ name, children }: FolderProps): React.JSX.Element {
  return (
    <Sidebar.MenuSub defaultOpen>
      <Sidebar.Button>
        <Sidebar.MenuIcon name="folder" />
        <Collapsible.Trigger render={<SidebarRowTrigger>{name}</SidebarRowTrigger>} />
        <Sidebar.MenuChevron />
      </Sidebar.Button>
      <SidebarSubmenu>{children}</SidebarSubmenu>
    </Sidebar.MenuSub>
  );
}

type FileProps = { name: string, selected?: boolean, badge?: string };

function File({ name, selected, badge }: FileProps): React.JSX.Element {
  return (
    <Sidebar.MenuItem selected={selected}>
      <Sidebar.Button>
        <Sidebar.MenuIcon name="file" />
        <SidebarRowTrigger>{name}</SidebarRowTrigger>
        {badge !== undefined && (
          <Sidebar.ButtonAddon><Badge>{badge}</Badge></Sidebar.ButtonAddon>
        )}
      </Sidebar.Button>
    </Sidebar.MenuItem>
  );
}

export const FileTree: Story = {
  parameters: { docs: { description: { story: 'An IDE: nested folders to any depth, and a rail that resizes the sidebar by drag or arrow keys.' } } },
  render: () => (
    <Sidebar.Provider defaultWidth={224}>
      <Frame>
        <Sidebar.Root label="Files">
          <SidebarScroll>
            <Sidebar.Menu aria-label="Files">
              <Folder name="src">
                <Folder name="components">
                  <File name="Button.tsx" />
                  <File name="Sidebar.tsx" selected />
                </Folder>
                <File name="index.ts" badge="M" />
              </Folder>
              <File name="package.json" />
            </Sidebar.Menu>
          </SidebarScroll>
          <Sidebar.Rail />
        </Sidebar.Root>
        <Page>Editor</Page>
      </Frame>
    </Sidebar.Provider>
  ),
};

export const ToggleCollapsesToIcons: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The trigger collapses an expanded sidebar to icons, and each link keeps its name.' } } },
  render: () => (
    <Sidebar.Provider>
      <Frame>
        <AdminSidebar />
        <Page />
      </Frame>
    </Sidebar.Provider>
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
    <Sidebar.Provider>
      <Frame>
        <AdminSidebar />
        <Page />
      </Frame>
    </Sidebar.Provider>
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

const LG_MIN_WIDTH = 1024;
/** Wider than the default `mobileBelow` and narrower than `lg`. */
const BETWEEN_SM_AND_LG = 800;

/** Server markup is what the browser paints before hydration: it has to honor `hideBelow` and `mobileBelow` at once. */
async function expectServerMarkupHiddenBelowLg(
  document: Document,
  resize: (width: number) => Promise<void>,
  restoredWidth: number
): Promise<void> {
  const server = document.createElement('div');
  server.innerHTML = renderToString(
    <Sidebar.Provider>
      <Sidebar.Root label="Server" hideBelow="lg"><Sidebar.Rail /></Sidebar.Root>
    </Sidebar.Provider>
  );
  document.body.append(server);
  try {
    for (const [viewportWidth, display] of [[BETWEEN_SM_AND_LG, 'none'], [LG_MIN_WIDTH - 1, 'none'], [LG_MIN_WIDTH, 'flex']] as const) {
      await resize(viewportWidth);
      const aside = server.querySelector('aside[data-sidebar-hydrating]');
      await waitFor(() => expect(aside && getComputedStyle(aside).display).toBe(display));
    }
  } finally {
    server.remove();
    await resize(restoredWidth);
  }
}

export const MobileBelow: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'With `mobileBelow="lg"` the sidebar is a column from 64rem up and a drawer below it. The check also covers a `hideBelow` wider than `mobileBelow` in server-rendered markup. It resizes the viewport, so it runs only under Vitest.' } } },
  render: () => (
    <Sidebar.Provider mobileBelow="lg">
      <Frame>
        <AdminSidebar />
        <Page />
      </Frame>
    </Sidebar.Provider>
  ),
  play: async ({ canvasElement }) => {
    // `vitest/browser` throws outside Vitest.
    if (import.meta.env.MODE !== 'test') return;
    const { page } = await import('vitest/browser');
    const body = within(canvasElement.ownerDocument.body);
    const trigger = within(canvasElement).getByRole('button', { name: 'Toggle sidebar' });
    const { innerWidth, innerHeight } = window;
    await expectServerMarkupHiddenBelowLg(
      canvasElement.ownerDocument,
      (width) => page.viewport(width, innerHeight),
      innerWidth
    );
    try {
      await page.viewport(LG_MIN_WIDTH, innerHeight);
      await waitFor(() => expect(canvasElement.querySelector('aside[data-sidebar="root"]')).toBeVisible());
      // Wider than the default breakpoint, so only `mobileBelow` can make it a drawer here.
      await page.viewport(LG_MIN_WIDTH - 1, innerHeight);
      await waitFor(() => expect(canvasElement.querySelector('aside[data-sidebar="root"]')).toBeNull());
      await userEvent.click(trigger);
      const drawer = await body.findByRole('dialog');
      await expect(drawer.querySelector('[data-sidebar="drawer"]') ?? drawer.closest('[data-sidebar="drawer"]')).not.toBeNull();
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
      await page.viewport(LG_MIN_WIDTH, innerHeight);
      await waitFor(() => expect(canvasElement.querySelector('aside[data-sidebar="root"]')).toBeVisible());
    } finally {
      await page.viewport(innerWidth, innerHeight);
    }
    await waitFor(() => expect(canvasElement.querySelector('aside[data-sidebar="root"]') !== null).toBe(innerWidth >= LG_MIN_WIDTH));
  },
};
