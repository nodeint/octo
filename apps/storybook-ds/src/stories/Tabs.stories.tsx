import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardContent, CardDescription, CardHeader, CardHeaderContent, CardTitle } from '@workspace/ds/card';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@workspace/ds/tabs';

/*
 * Deviations from https://ui.shadcn.com/docs/components/base/tabs:
 * - Cards use the library `CardContent` without a muted-text class because stories do not use Tailwind classes.
 * - The Icons story uses the `app-window` and `code-2` catalog icons.
 * - The RTL story uses a `dir="rtl"` wrapper instead of the shadcn translation helper.
 */

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: { storyWidth: 'lg' },
} satisfies Meta<typeof Tabs>;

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
    <Tabs defaultValue="overview" {...args}>
      <TabsList>
        {SECTIONS.map((section) => (
          <TabsTrigger key={section.value} value={section.value}>
            {section.title}
          </TabsTrigger>
        ))}
      </TabsList>
      {SECTIONS.map((section) => (
        <TabsContent key={section.value} value={section.value}>
          <Card>
            <CardHeader>
              <CardHeaderContent>
                <CardTitle>{section.title}</CardTitle>
                <CardDescription>{section.description}</CardDescription>
              </CardHeaderContent>
            </CardHeader>
            <CardContent>{section.content}</CardContent>
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Stack gap="lg">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Tabs key={size} defaultValue="overview" {...args}>
          <TabsList size={size}>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>
        </Tabs>
      ))}
    </Stack>
  ),
};

export const Line: Story = {
  render: (args) => (
    <Stack gap="lg">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Tabs key={size} defaultValue="overview" {...args}>
          <TabsList variant="line" size={size}>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>
        </Tabs>
      ))}
    </Stack>
  ),
};

export const Vertical: Story = {
  render: (args) => (
    <Stack orientation="horizontal" gap="2xl" align="start">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Tabs key={size} defaultValue="account" orientation="vertical" {...args}>
          <TabsList size={size}>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>
        </Tabs>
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
        <Tabs key={`${track}-${lineSide}`} defaultValue="account" orientation="vertical" {...args}>
          <TabsList variant="line" track={track} lineSide={lineSide}>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>
        </Tabs>
      ))}
    </Stack>
  ),
};

export const LineWithoutTrack: Story = {
  render: (args) => (
    <Tabs defaultValue="overview" {...args}>
      <TabsList variant="line" track={false}>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
      </TabsList>
    </Tabs>
  ),
};

export const Filled: Story = {
  parameters: { docs: { description: { story: 'The `filled` variant fills the active tab with a box, with the same corner as `default`, and has no frame around the list.' } } },
  render: (args) => (
    <Stack gap="lg">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Tabs key={size} defaultValue="overview" {...args}>
          <TabsList variant="filled" size={size}>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>
        </Tabs>
      ))}
    </Stack>
  ),
};

export const FullWidth: Story = {
  parameters: { docs: { description: { story: '`fullWidth` stretches the list and shares the width evenly between triggers, for every variant.' } } },
  render: (args) => (
    <Stack gap="lg">
      {(['default', 'line', 'filled'] as const).map((variant) => (
        <Tabs key={variant} defaultValue="overview" {...args}>
          <TabsList variant={variant} fullWidth>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>
        </Tabs>
      ))}
    </Stack>
  ),
};

export const Scrollable: Story = {
  parameters: { docs: { description: { story: '`scrollable` keeps triggers on one row and scrolls the list when they overflow.' } } },
  render: (args) => (
    <Stack gap="lg">
      {(['default', 'line', 'filled'] as const).map((variant) => (
        <div key={variant} style={{ width: 280 }}>
          <Tabs defaultValue="t1" {...args}>
            <TabsList variant={variant} scrollable>
              {Array.from({ length: 8 }, (_, i) => (
                <TabsTrigger key={i} value={`t${i + 1}`}>{`Section ${i + 1}`}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      ))}
    </Stack>
  ),
};

export const ScrollableVertical: Story = {
  parameters: { docs: { description: { story: 'A vertical `scrollable` list scrolls inside a `Tabs` with a fixed height, with arrows at the hidden ends.' } } },
  render: (args) => (
    <Stack orientation="horizontal" gap="2xl" align="start">
      {(['default', 'line', 'filled'] as const).map((variant) => (
        <Tabs key={variant} defaultValue="t1" orientation="vertical" style={{ height: 160 }} {...args}>
          <TabsList variant={variant} scrollable>
            {Array.from({ length: 8 }, (_, i) => (
              <TabsTrigger key={i} value={`t${i + 1}`}>{`Section ${i + 1}`}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      ))}
    </Stack>
  ),
};

export const Disabled: Story = {
  render: (args) => (
    <Stack orientation="horizontal" gap="2xl" align="start">
      {(['default', 'line', 'filled'] as const).map((variant) => (
        <Tabs key={variant} defaultValue="home" {...args}>
          <TabsList variant={variant}>
            <TabsTrigger value="home">Home</TabsTrigger>
            <TabsTrigger value="settings" disabled>
              Disabled
            </TabsTrigger>
          </TabsList>
        </Tabs>
      ))}
    </Stack>
  ),
};

export const Icons: Story = {
  render: (args) => (
    <Stack orientation="horizontal" gap="2xl" align="start">
      {(['default', 'line', 'filled'] as const).map((variant) => (
        <Tabs key={variant} defaultValue="preview" {...args}>
          <TabsList variant={variant}>
            <TabsTrigger value="preview">
              <Icon name="app-window" />
              Preview
            </TabsTrigger>
            <TabsTrigger value="code">
              <Icon name="code-2" />
              Code
            </TabsTrigger>
          </TabsList>
        </Tabs>
      ))}
    </Stack>
  ),
};

export const Rtl: Story = {
  name: 'RTL',
  render: (args) => (
    <div dir="rtl">
      <Tabs defaultValue="overview" {...args}>
        <TabsList>
          <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
          <TabsTrigger value="analytics">التحليلات</TabsTrigger>
          <TabsTrigger value="reports">التقارير</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <Card>
            <CardHeader>
              <CardHeaderContent>
                <CardTitle>نظرة عامة</CardTitle>
                <CardDescription>عرض المقاييس الرئيسية ونشاط المشروع الأخير.</CardDescription>
              </CardHeaderContent>
            </CardHeader>
            <CardContent>لديك 12 مشروعًا نشطًا و3 مهام معلقة.</CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardHeaderContent>
                <CardTitle>التحليلات</CardTitle>
                <CardDescription>تتبع الأداء ومقاييس تفاعل المستخدمين.</CardDescription>
              </CardHeaderContent>
            </CardHeader>
            <CardContent>ارتفعت مشاهدات الصفحة بنسبة 25٪ مقارنة بالشهر الماضي.</CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardHeaderContent>
                <CardTitle>التقارير</CardTitle>
                <CardDescription>أنشئ تقاريرك التفصيلية وقم بتنزيلها.</CardDescription>
              </CardHeaderContent>
            </CardHeader>
            <CardContent>لديك 5 تقارير جاهزة للتصدير.</CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  ),
};
