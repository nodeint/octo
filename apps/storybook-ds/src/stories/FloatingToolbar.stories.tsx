import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { FloatingToolbar } from '@workspace/ds/floating-toolbar';
import { Icon } from '@workspace/ds/icon';
import { Text } from '@workspace/ds/text';
import { Toolbar } from '@workspace/ds/toolbar';

const meta = {
  title: 'Components/FloatingToolbar',
  component: FloatingToolbar.Root,
  tags: ['autodocs'],
  argTypes: {
    open: { control: 'boolean', description: 'Whether the toolbar is shown. It renders nothing while false.' },
    className: { table: { disable: true } },
    render: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A toolbar pinned to the bottom center of the viewport, for actions on a selection. '
          + 'Fill it with `Toolbar` parts. Use `Toolbar` for a strip that sits in the page flow.',
      },
    },
  },
} satisfies Meta<typeof FloatingToolbar.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { open: true, 'aria-label': 'Selected items' },
  parameters: { docs: { description: { story: 'A selection bar with a count, bulk actions and a clear button.' } } },
  render: (args) => (
    <FloatingToolbar.Root {...args}>
      <Box px="md"><Text variant="label">2 selected</Text></Box>
      <Toolbar.Button>Select all</Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Button>Disable</Toolbar.Button>
      <Toolbar.Button variant="destructive"><Icon name="trash-2" /> Delete</Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Button shape="icon" aria-label="Clear selection"><Icon name="x" /></Toolbar.Button>
    </FloatingToolbar.Root>
  ),
};

export const Overflow: Story = {
  args: { open: true, 'aria-label': 'Selected items' },
  parameters: {
    docs: {
      description: {
        story: 'Wrap the secondary actions in `FloatingToolbar.Overflow`. On a viewport narrower than `40rem` '
          + '(`compactQuery`) they fold into a `More actions` menu; the count, Select all and Clear stay in the bar.',
      },
    },
  },
  render: (args) => (
    <FloatingToolbar.Root {...args}>
      <Box px="md"><Text variant="label" overflow="no-wrap">2 selected</Text></Box>
      <Toolbar.Button>Select all</Toolbar.Button>
      <Toolbar.Separator />
      <FloatingToolbar.Overflow>
        <FloatingToolbar.Action>Disable</FloatingToolbar.Action>
        <FloatingToolbar.Action variant="destructive" icon={<Icon name="trash-2" />}>Delete</FloatingToolbar.Action>
      </FloatingToolbar.Overflow>
      <Toolbar.Separator />
      <Toolbar.Button shape="icon" aria-label="Clear selection"><Icon name="x" /></Toolbar.Button>
    </FloatingToolbar.Root>
  ),
};
