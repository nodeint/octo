import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppShell } from '@workspace/ds/app-shell';
import { Card } from '@workspace/ds/card';
import { Flex } from '@workspace/ds/flex';
import { Grid } from '@workspace/ds/grid';
import { Sidebar } from '@workspace/ds/sidebar';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { expect, waitFor } from 'storybook/test';

import { AdminSidebar, SidebarToggle } from '../support/sidebar-demo';

const meta = {
  title: 'Components/AppShell',
  component: AppShell.Root,
  tags: ['autodocs'],
  argTypes: {
    fit: {
      control: 'inline-radio',
      options: ['viewport', 'parent'],
      description: 'What the frame fills: the viewport (default), or the height its parent gives it.',
    },
  },
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        component:
          'A page frame that fills the viewport. Every part is optional: a header, a body with sidebars and the main '
          + 'area, or the main area alone for a page such as sign-in. The main area brings its own scrolling and can '
          + 'center its content. It places nothing itself, so any `Sidebar` works in it, on either side. Use '
          + '`Sidebar` alone for a layout this frame does not fit.',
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

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A basic admin layout: a sidebar on the left, a header with its trigger, and a main area that scrolls on its own.' } } },
  render: (args) => (
    <Sidebar.Provider>
      <div style={{ height: '34rem' }}>
        <AppShell.Root {...args} fit="parent">
          <AppShell.Header>
            <SidebarToggle />
            <Text variant="label">Dashboard</Text>
          </AppShell.Header>
          <AppShell.Body>
            <AdminSidebar />
            <AppShell.Main><Content /></AppShell.Main>
          </AppShell.Body>
        </AppShell.Root>
      </div>
    </Sidebar.Provider>
  ),
};

export const HeaderBesideSidebar: Story = {
  parameters: { docs: { description: { story: 'An `AppShell.Page` holds the header and the main area beside the sidebar, so the sidebar runs the full height of the frame.' } } },
  render: (args) => (
    <Sidebar.Provider>
      <div style={{ height: '34rem' }}>
        <AppShell.Root {...args} fit="parent">
          <AppShell.Body>
            <AdminSidebar />
            <AppShell.Page>
              <AppShell.Header>
                <SidebarToggle />
                <Text variant="label">Dashboard</Text>
              </AppShell.Header>
              <AppShell.Main><Content /></AppShell.Main>
            </AppShell.Page>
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
        <AppShell.Root fit="parent">
          <AppShell.Header>
            <SidebarToggle />
            <Text variant="label">Dashboard</Text>
          </AppShell.Header>
          <AppShell.Body>
            <AdminSidebar />
            <AppShell.Main><Content /></AppShell.Main>
            <Sidebar.Provider defaultMode="icon">
              <AdminSidebar side="right" label="Details" />
            </Sidebar.Provider>
          </AppShell.Body>
        </AppShell.Root>
      </div>
    </Sidebar.Provider>
  ),
};

export const Centered: Story = {
  parameters: { docs: { description: { story: 'With no header or sidebar, `align="center"` puts one block in the middle of the area, as a sign-in page does.' } } },
  render: (args) => (
    <div style={{ height: '24rem' }}>
      <AppShell.Root {...args} fit="parent" emphasis="surface-secondary">
        <AppShell.Main align="center" padding="lg" gap="xl">
          <Text variant="title-sm">Acme Inc.</Text>
          <Card.Root><Text variant="label">Sign in</Text></Card.Root>
        </AppShell.Main>
      </AppShell.Root>
    </div>
  ),
};

export const ConstrainedContent: Story = {
  parameters: { docs: { description: { story: '`maxWidth` caps the content and centers it in a wide area, with `padding` around it.' } } },
  render: (args) => (
    <div style={{ height: '24rem' }}>
      <AppShell.Root {...args} fit="parent">
        <AppShell.Header>
          <Text variant="label">Settings</Text>
        </AppShell.Header>
        <AppShell.Main maxWidth="xl" padding="lg" gap="md">
          <Stack gap="md">
            {['Profile', 'Security', 'Billing'].map((title) => (
              <Card.Root key={title}><Text variant="label">{title}</Text></Card.Root>
            ))}
          </Stack>
        </AppShell.Main>
      </AppShell.Root>
    </div>
  ),
};

export const ScrollingMain: Story = {
  parameters: { docs: { description: { story: 'Content taller than the frame scrolls inside the main area, and the header stays put.' } } },
  render: (args) => (
    <div style={{ height: '24rem' }}>
      <AppShell.Root {...args} fit="parent">
        <AppShell.Header>
          <Text variant="label">Dashboard</Text>
        </AppShell.Header>
        <AppShell.Body>
          <AppShell.Main>
            {Array.from({ length: 6 }, (_, index) => <Content key={index} />)}
          </AppShell.Main>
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

export const FixedMain: Story = {
  parameters: { docs: { description: { story: '`scroll="none"` keeps the main area from scrolling: content taller than the frame is clipped to the frame, for a page that scrolls a part of itself.' } } },
  render: (args) => (
    <div style={{ height: '24rem' }}>
      <AppShell.Root {...args} fit="parent">
        <AppShell.Header>
          <Text variant="label">Dashboard</Text>
        </AppShell.Header>
        <AppShell.Body>
          <AppShell.Main scroll="none">
            {Array.from({ length: 6 }, (_, index) => <Content key={index} />)}
          </AppShell.Main>
        </AppShell.Body>
      </AppShell.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector<HTMLElement>("main [data-app-shell='viewport']");
    const content = canvasElement.querySelector<HTMLElement>("main [data-app-shell='content']");
    if (!viewport || !content) throw new Error('The main area did not render.');
    await expect(getComputedStyle(viewport).overflowY).toBe('hidden');
    await expect(Math.round(content.getBoundingClientRect().height)).toBe(viewport.clientHeight);
  },
};

function NestedFrame(): React.JSX.Element {
  return (
    <Sidebar.Provider defaultMode="icon">
      <div style={{ height: '34rem' }}>
        <AppShell.Root fit="parent">
          <AppShell.Header>
            <SidebarToggle />
            <Text variant="label">Assistant</Text>
          </AppShell.Header>
          <AppShell.Body>
            <AdminSidebar />
            <AppShell.Main scroll="none">
              <Sidebar.Provider defaultWidth={176}>
                <AppShell.Root fit="parent">
                  <AppShell.Body>
                    <AdminSidebar label="Conversations" />
                    <Flex direction="column" flex="1" minWidth="0">
                      <AppShell.Main padding="lg" aria-label="Conversation" render={<div role="region" />}>
                        <Stack gap="md">
                          {Array.from({ length: 12 }, (_, index) => (
                            <Card.Root key={index}><Text variant="label">Message {index + 1}</Text></Card.Root>
                          ))}
                        </Stack>
                      </AppShell.Main>
                      <Flex p="lg" bordered="top"><Text variant="label">Composer</Text></Flex>
                    </Flex>
                  </AppShell.Body>
                </AppShell.Root>
              </Sidebar.Provider>
            </AppShell.Main>
          </AppShell.Body>
        </AppShell.Root>
      </div>
    </Sidebar.Provider>
  );
}

export const NestedFrames: Story = {
  parameters: { docs: { description: { story: 'A page that holds a frame of its own: the outer main area is `scroll="none"`, so the inner frame fills it and only the conversation scrolls, with its sidebar and composer in place. The inner main area is not a second `main` landmark.' } } },
  render: () => <NestedFrame />,
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('main')).toHaveLength(1);
    const outer = canvasElement.querySelector<HTMLElement>("main [data-app-shell='viewport']");
    const inner = canvasElement.querySelector<HTMLElement>("[role='region'] [data-app-shell='viewport']");
    if (!outer || !inner) throw new Error('The main areas did not render.');
    inner.scrollTo({ top: inner.scrollHeight, behavior: 'instant' });
    await waitFor(() => expect(inner.scrollTop).toBeGreaterThan(0));
    await expect(outer.scrollTop).toBe(0);
  },
};

export const FillsViewport: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Without `fit`, the frame is as tall as the viewport, with no parent height needed.' } } },
  render: (args) => (
    <AppShell.Root {...args}>
      <AppShell.Main align="center">
        <Text variant="label">Centered in the viewport</Text>
      </AppShell.Main>
    </AppShell.Root>
  ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>("[data-app-shell='root']");
    if (!root) throw new Error('The frame did not render.');
    await expect(Math.round(root.getBoundingClientRect().height)).toBe(window.innerHeight);
  },
};
