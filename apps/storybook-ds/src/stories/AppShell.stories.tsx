import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppShell, AppShellBody, AppShellHeader, AppShellMain } from '@workspace/ds/app-shell';
import { Card } from '@workspace/ds/card';
import { Grid } from '@workspace/ds/grid';
import { SidebarProvider, SidebarTrigger } from '@workspace/ds/sidebar';
import { Text } from '@workspace/ds/text';

import { AdminSidebar } from '../support/sidebar-demo';

const meta = {
  title: 'Components/AppShell',
  component: AppShell,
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
} satisfies Meta<typeof AppShell>;

export default meta;

type Story = StoryObj<typeof meta>;

function Content(): React.JSX.Element {
  return (
    <Grid columns={{ base: 1, md: 2 }} p="lg">
      {['Revenue', 'Users', 'Orders', 'Errors'].map((title) => (
        <Card key={title}><Text variant="label">{title}</Text></Card>
      ))}
    </Grid>
  );
}

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A basic admin layout: a sidebar on the left, a header with its trigger, and a main area that scrolls on its own.' } } },
  render: (args) => (
    <SidebarProvider>
      <div style={{ height: '34rem' }}>
        <AppShell {...args}>
          <AppShellHeader>
            <SidebarTrigger />
            <Text variant="label">Dashboard</Text>
          </AppShellHeader>
          <AppShellBody>
            <AdminSidebar />
            <AppShellMain><Content /></AppShellMain>
          </AppShellBody>
        </AppShell>
      </div>
    </SidebarProvider>
  ),
};

export const TwoSidebars: Story = {
  parameters: { docs: { description: { story: 'A left and a right sidebar, each under its own provider, so each keeps its own state.' } } },
  render: () => (
    <SidebarProvider>
      <div style={{ height: '34rem' }}>
        <AppShell>
          <AppShellHeader>
            <SidebarTrigger />
            <Text variant="label">Dashboard</Text>
          </AppShellHeader>
          <AppShellBody>
            <AdminSidebar />
            <AppShellMain><Content /></AppShellMain>
            <SidebarProvider defaultMode="icon">
              <AdminSidebar side="right" label="Details" />
            </SidebarProvider>
          </AppShellBody>
        </AppShell>
      </div>
    </SidebarProvider>
  ),
};
