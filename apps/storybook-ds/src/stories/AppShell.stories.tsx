import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppShell } from '@workspace/ds/app-shell';
import { Card } from '@workspace/ds/card';
import { Grid } from '@workspace/ds/grid';
import { ScrollArea } from '@workspace/ds/scroll-area';
import { Sidebar } from '@workspace/ds/sidebar';
import { Text } from '@workspace/ds/text';
import { expect, waitFor } from 'storybook/test';

import { AdminSidebar, SidebarToggle } from '../support/sidebar-demo';

const meta = {
  title: 'Components/AppShell',
  component: AppShell.Root,
  tags: ['autodocs'],
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        component:
          'A page frame: a header above a body that holds sidebars and the main area. It places nothing itself, so '
          + 'any `Sidebar` works in it, on either side. Use `Sidebar` alone for a layout this frame does not fit.',
      },
    },
  },
} satisfies Meta<typeof AppShell.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

function Content(): React.JSX.Element {
  return (
    <Grid columns={{ base: 1, md: 2 }} p="lg">
      {['Revenue', 'Users', 'Orders', 'Errors'].map((title) => (
        <Card.Root key={title}><Text variant="label">{title}</Text></Card.Root>
      ))}
    </Grid>
  );
}

/** The main area with its viewport and scrollbar. */
function Main({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <AppShell.Main>
      <ScrollArea.Viewport>{children}</ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner />
    </AppShell.Main>
  );
}

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A basic admin layout: a sidebar on the left, a header with its trigger, and a main area that scrolls on its own.' } } },
  render: (args) => (
    <Sidebar.Provider>
      <div style={{ height: '34rem' }}>
        <AppShell.Root {...args}>
          <AppShell.Header>
            <SidebarToggle />
            <Text variant="label">Dashboard</Text>
          </AppShell.Header>
          <AppShell.Body>
            <AdminSidebar />
            <Main><Content /></Main>
          </AppShell.Body>
        </AppShell.Root>
      </div>
    </Sidebar.Provider>
  ),
};

export const TwoSidebars: Story = {
  parameters: { docs: { description: { story: 'A left and a right sidebar, each under its own provider, so each keeps its own state.' } } },
  render: () => (
    <Sidebar.Provider>
      <div style={{ height: '34rem' }}>
        <AppShell.Root>
          <AppShell.Header>
            <SidebarToggle />
            <Text variant="label">Dashboard</Text>
          </AppShell.Header>
          <AppShell.Body>
            <AdminSidebar />
            <Main><Content /></Main>
            <Sidebar.Provider defaultMode="icon">
              <AdminSidebar side="right" label="Details" />
            </Sidebar.Provider>
          </AppShell.Body>
        </AppShell.Root>
      </div>
    </Sidebar.Provider>
  ),
};

export const ScrollingMain: Story = {
  parameters: { docs: { description: { story: 'Content taller than the frame scrolls inside the main area, and the header stays put.' } } },
  render: (args) => (
    <div style={{ height: '24rem' }}>
      <AppShell.Root {...args}>
        <AppShell.Header>
          <Text variant="label">Dashboard</Text>
        </AppShell.Header>
        <AppShell.Body>
          <Main>
            {Array.from({ length: 6 }, (_, index) => <Content key={index} />)}
          </Main>
        </AppShell.Body>
      </AppShell.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector<HTMLElement>("main [data-scroll-area='viewport']");
    if (!viewport) throw new Error('The main area did not render its viewport.');
    await expect(viewport.scrollTop).toBe(0);
    viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'instant' });
    await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0));
  },
};
