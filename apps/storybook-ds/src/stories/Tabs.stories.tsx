import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Card } from '@workspace/ds/card';
import { Icon } from '@workspace/ds/icon';
import { Scrollable as ScrollableFrame } from '@workspace/ds/scrollable';
import { Stack } from '@workspace/ds/stack';
import { Tabs } from '@workspace/ds/tabs';

/*
 * Deviations from https://ui.shadcn.com/docs/components/base/tabs:
 * - Cards use the library `Card.Content` without a muted-text class because stories do not use Tailwind classes.
 * - The Icons story uses the `app-window` and `code-2` catalog icons.
 * - The RTL story uses a `dir="rtl"` wrapper instead of the shadcn translation helper.
 */

const meta = {
  title: 'Components/Tabs',
  component: Tabs.Root,
  tags: ['autodocs'],
  parameters: { storyWidth: 'lg' },
} satisfies Meta<typeof Tabs.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

const SECTIONS = [
  {
    value: 'overview',
    title: 'Overview',
    description:
      'View your key metrics and recent project activity. Track progress across all your active projects.',
    content: 'You have 12 active projects and 3 pending tasks.',
  },
  {
    value: 'analytics',
    title: 'Analytics',
    description:
      'Track performance and user engagement metrics. Monitor trends and identify growth opportunities.',
    content: 'Page views are up 25% compared to last month.',
  },
  {
    value: 'reports',
    title: 'Reports',
    description:
      'Generate and download your detailed reports. Export data in multiple formats for analysis.',
    content: 'You have 5 reports ready and available to export.',
  },
  {
    value: 'settings',
    title: 'Settings',
    description:
      'Manage your account preferences and options. Customize your experience to fit your needs.',
    content: 'Configure notifications, security, and themes.',
  },
] as const;

export const Demo: Story = {
  render: (args) => (
    <Tabs.Root defaultValue="overview" {...args}>
      <Tabs.List>
        <Tabs.Indicator />
        {SECTIONS.map((section) => (
          <Tabs.Tab key={section.value} value={section.value}>
            {section.title}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {SECTIONS.map((section) => (
        <Tabs.Panel key={section.value} value={section.value}>
          <Card.Root>
            <Card.Header>
              <Card.HeaderContent>
                <Card.Title>{section.title}</Card.Title>
                <Card.Description>{section.description}</Card.Description>
              </Card.HeaderContent>
            </Card.Header>
            <Card.Content>{section.content}</Card.Content>
          </Card.Root>
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Stack gap="lg">
      {(['sm', 'md'] as const).map((size) => (
        <Tabs.Root key={size} defaultValue="overview" {...args}>
          <Tabs.List size={size}>
            <Tabs.Indicator />
            <Tabs.Tab value="overview">Overview</Tabs.Tab>
            <Tabs.Tab value="analytics">Analytics</Tabs.Tab>
            <Tabs.Tab value="reports">Reports</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      ))}
    </Stack>
  ),
};

export const Line: Story = {
  render: (args) => (
    <Stack gap="lg">
      {(['sm', 'md'] as const).map((size) => (
        <Tabs.Root key={size} defaultValue="overview" {...args}>
          <Tabs.List variant="line" size={size}>
            <Tabs.Indicator />
            <Tabs.Tab value="overview">Overview</Tabs.Tab>
            <Tabs.Tab value="analytics">Analytics</Tabs.Tab>
            <Tabs.Tab value="reports">Reports</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      ))}
    </Stack>
  ),
};

export const Vertical: Story = {
  render: (args) => (
    <Stack orientation="horizontal" gap="2xl" align="start">
      {(['sm', 'md'] as const).map((size) => (
        <Tabs.Root key={size} defaultValue="account" orientation="vertical" {...args}>
          <Tabs.List size={size}>
            <Tabs.Indicator />
            <Tabs.Tab value="account">Account</Tabs.Tab>
            <Tabs.Tab value="password">Password</Tabs.Tab>
            <Tabs.Tab value="notifications">Notifications</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      ))}
    </Stack>
  ),
};

export const LineVertical: Story = {
  render: (args) => (
    <Stack orientation="horizontal" gap="2xl" align="start">
      {([
        { track: true, lineSide: 'end' },
        { track: true, lineSide: 'start' },
        { track: false, lineSide: 'end' },
        { track: false, lineSide: 'start' },
      ] as const).map(({ track, lineSide }) => (
        <Tabs.Root key={`${track}-${lineSide}`} defaultValue="account" orientation="vertical" {...args}>
          <Tabs.List variant="line" track={track} lineSide={lineSide}>
            <Tabs.Indicator />
            <Tabs.Tab value="account">Account</Tabs.Tab>
            <Tabs.Tab value="password">Password</Tabs.Tab>
            <Tabs.Tab value="notifications">Notifications</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      ))}
    </Stack>
  ),
};

export const LineWithoutTrack: Story = {
  render: (args) => (
    <Tabs.Root defaultValue="overview" {...args}>
      <Tabs.List variant="line" track={false}>
        <Tabs.Indicator />
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="analytics">Analytics</Tabs.Tab>
        <Tabs.Tab value="reports">Reports</Tabs.Tab>
      </Tabs.List>
    </Tabs.Root>
  ),
};

export const Filled: Story = {
  parameters: { docs: { description: { story: 'The `filled` variant fills the active tab with a box, with the same corner as `default`, and has no frame around the list.' } } },
  render: (args) => (
    <Stack gap="lg">
      {(['sm', 'md'] as const).map((size) => (
        <Tabs.Root key={size} defaultValue="overview" {...args}>
          <Tabs.List variant="filled" size={size}>
            <Tabs.Indicator />
            <Tabs.Tab value="overview">Overview</Tabs.Tab>
            <Tabs.Tab value="analytics">Analytics</Tabs.Tab>
            <Tabs.Tab value="reports">Reports</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      ))}
    </Stack>
  ),
};

export const FullWidth: Story = {
  parameters: { docs: { description: { story: '`fullWidth` stretches the list and shares the width evenly between triggers, for every variant.' } } },
  render: (args) => (
    <Stack gap="lg">
      {(['default', 'line', 'filled'] as const).map((variant) => (
        <Tabs.Root key={variant} defaultValue="overview" {...args}>
          <Tabs.List variant={variant} fullWidth>
            <Tabs.Indicator />
            <Tabs.Tab value="overview">Overview</Tabs.Tab>
            <Tabs.Tab value="analytics">Analytics</Tabs.Tab>
            <Tabs.Tab value="reports">Reports</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      ))}
    </Stack>
  ),
};

export const Scrollable: Story = {
  parameters: { docs: { description: { story: '`scrollable` keeps triggers on one row and scrolls the list when they overflow.' } } },
  render: (args) => (
    <Stack gap="lg">
      {(['default', 'line', 'filled'] as const).map((variant) => (
        <Box key={variant} style={{ width: 280 }}>
          <Tabs.Root defaultValue="t1" {...args}>
            <Tabs.ListFrame variant={variant}>
              <ScrollableFrame.Arrow edge="start"><Icon name="chevron-left" size="sm" /></ScrollableFrame.Arrow>
              <ScrollableFrame.Viewport
                render={(
                  <Tabs.List variant={variant}>
                    <Tabs.Indicator />
                    {Array.from({ length: 8 }, (_, i) => (
                      <Tabs.Tab key={i} value={`t${i + 1}`}>{`Section ${i + 1}`}</Tabs.Tab>
                    ))}
                  </Tabs.List>
                )}
              />
              <ScrollableFrame.Arrow edge="end"><Icon name="chevron-right" size="sm" /></ScrollableFrame.Arrow>
            </Tabs.ListFrame>
          </Tabs.Root>
        </Box>
      ))}
    </Stack>
  ),
};

export const ScrollableVertical: Story = {
  parameters: { docs: { description: { story: 'A vertical `scrollable` list scrolls inside a `Tabs` with a fixed height, with arrows at the hidden ends.' } } },
  render: (args) => (
    <Stack orientation="horizontal" gap="2xl" align="start">
      {(['default', 'line', 'filled'] as const).map((variant) => (
        <Tabs.Root key={variant} defaultValue="t1" orientation="vertical" style={{ height: 160 }} {...args}>
          <Tabs.ListFrame variant={variant}>
            <ScrollableFrame.Arrow edge="start"><Icon name="chevron-up" size="sm" /></ScrollableFrame.Arrow>
            <ScrollableFrame.Viewport
              render={(
                <Tabs.List variant={variant}>
                  <Tabs.Indicator />
                  {Array.from({ length: 8 }, (_, i) => (
                    <Tabs.Tab key={i} value={`t${i + 1}`}>{`Section ${i + 1}`}</Tabs.Tab>
                  ))}
                </Tabs.List>
              )}
            />
            <ScrollableFrame.Arrow edge="end"><Icon name="chevron-down" size="sm" /></ScrollableFrame.Arrow>
          </Tabs.ListFrame>
        </Tabs.Root>
      ))}
    </Stack>
  ),
};

export const Disabled: Story = {
  render: (args) => (
    <Stack orientation="horizontal" gap="2xl" align="start">
      {(['default', 'line', 'filled'] as const).map((variant) => (
        <Tabs.Root key={variant} defaultValue="home" {...args}>
          <Tabs.List variant={variant}>
            <Tabs.Indicator />
            <Tabs.Tab value="home">Home</Tabs.Tab>
            <Tabs.Tab value="settings" disabled>
              Disabled
            </Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      ))}
    </Stack>
  ),
};

export const Icons: Story = {
  render: (args) => (
    <Stack orientation="horizontal" gap="2xl" align="start">
      {(['default', 'line', 'filled'] as const).map((variant) => (
        <Tabs.Root key={variant} defaultValue="preview" {...args}>
          <Tabs.List variant={variant}>
            <Tabs.Indicator />
            <Tabs.Tab value="preview">
              <Icon name="app-window" />
              Preview
            </Tabs.Tab>
            <Tabs.Tab value="code">
              <Icon name="code-2" />
              Code
            </Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      ))}
    </Stack>
  ),
};

export const Rtl: Story = {
  name: 'RTL',
  render: (args) => (
    <Box dir="rtl">
      <Tabs.Root defaultValue="overview" {...args}>
        <Tabs.List>
          <Tabs.Indicator />
          <Tabs.Tab value="overview">نظرة عامة</Tabs.Tab>
          <Tabs.Tab value="analytics">التحليلات</Tabs.Tab>
          <Tabs.Tab value="reports">التقارير</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="overview">
          <Card.Root>
            <Card.Header>
              <Card.HeaderContent>
                <Card.Title>نظرة عامة</Card.Title>
                <Card.Description>عرض المقاييس الرئيسية ونشاط المشروع الأخير.</Card.Description>
              </Card.HeaderContent>
            </Card.Header>
            <Card.Content>لديك 12 مشروعًا نشطًا و3 مهام معلقة.</Card.Content>
          </Card.Root>
        </Tabs.Panel>
        <Tabs.Panel value="analytics">
          <Card.Root>
            <Card.Header>
              <Card.HeaderContent>
                <Card.Title>التحليلات</Card.Title>
                <Card.Description>تتبع الأداء ومقاييس تفاعل المستخدمين.</Card.Description>
              </Card.HeaderContent>
            </Card.Header>
            <Card.Content>ارتفعت مشاهدات الصفحة بنسبة 25٪ مقارنة بالشهر الماضي.</Card.Content>
          </Card.Root>
        </Tabs.Panel>
        <Tabs.Panel value="reports">
          <Card.Root>
            <Card.Header>
              <Card.HeaderContent>
                <Card.Title>التقارير</Card.Title>
                <Card.Description>أنشئ تقاريرك التفصيلية وقم بتنزيلها.</Card.Description>
              </Card.HeaderContent>
            </Card.Header>
            <Card.Content>لديك 5 تقارير جاهزة للتصدير.</Card.Content>
          </Card.Root>
        </Tabs.Panel>
      </Tabs.Root>
    </Box>
  ),
};
