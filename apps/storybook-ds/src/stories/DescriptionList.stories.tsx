import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@workspace/ds/badge';
import { DescriptionList } from '@workspace/ds/description-list';
import { Dot } from '@workspace/ds/dot';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { Framed } from '../support/matrix';

const SIZES = ['sm', 'md'] as const;

const ORIENTATIONS = ['horizontal', 'vertical'] as const;

const DETAILS = [
  ['Created', 'Dec 20, 2026, 3:51 PM'],
  ['Last active', 'Dec 11, 2026, 6:51 AM'],
] as const;

const items = DETAILS.map(([label, value]) => (
  <DescriptionList.Item key={label}>
    <DescriptionList.Label>{label}</DescriptionList.Label>
    <DescriptionList.Value>{value}</DescriptionList.Value>
  </DescriptionList.Item>
));

const meta = {
  title: 'Components/DescriptionList',
  component: DescriptionList.Root,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: SIZES, description: 'The text size and the space between items.' },
    orientation: {
      control: 'inline-radio',
      options: ORIENTATIONS,
      description: 'Whether each value sits at the end of the label line or under the label.',
    },
    divided: { control: 'boolean', description: 'Draws a line between the items of a one-column list.' },
    columns: { control: 'number', description: 'Lays the items out in equal columns, as `Grid` takes them.' },
    gap: { table: { disable: true } },
    render: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component:
          'Label and value pairs as a `<dl>`, such as the details of a record or the figures of a legend. '
          + 'Use `Item` for a row about one entity with media and actions, and `Table` to compare several records.',
      },
    },
  },
} satisfies Meta<typeof DescriptionList.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { size: 'md', orientation: 'horizontal', divided: false, children: items },
  parameters: { docs: { description: { story: 'Two pairs. Use the controls to change the layout.' } } },
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Both sizes, smallest first.' } } },
  render: () => (
    <Stack gap="lg">
      {SIZES.map((size) => (
        <Framed key={size} caption={size}>
          <DescriptionList.Root size={size}>{items}</DescriptionList.Root>
        </Framed>
      ))}
    </Stack>
  ),
};

export const Orientations: Story = {
  parameters: { docs: { description: { story: 'A value at the end of its line, or under its label.' } } },
  render: () => (
    <Stack gap="lg">
      {ORIENTATIONS.map((orientation) => (
        <Framed key={orientation} caption={orientation}>
          <DescriptionList.Root orientation={orientation}>{items}</DescriptionList.Root>
        </Framed>
      ))}
    </Stack>
  ),
};

export const Dividers: Story = {
  parameters: { docs: { description: { story: 'A divided list draws a line between its items.' } } },
  render: () => (
    <Stack gap="lg">
      {[false, true].map((divided) => (
        <Framed key={String(divided)} caption={divided ? 'divided' : 'not divided'}>
          <DescriptionList.Root divided={divided}>{items}</DescriptionList.Root>
        </Framed>
      ))}
    </Stack>
  ),
};

export const WithMarks: Story = {
  parameters: {
    docs: {
      description: { story: 'A `Dot` in a label and a `Badge` in a value. `emphasis` swaps which side stands out.' },
    },
  },
  render: () => (
    <DescriptionList.Root size="sm">
      <DescriptionList.Item>
        <DescriptionList.Label emphasis="strong"><Dot tone="blue" /> Starter</DescriptionList.Label>
        <DescriptionList.Value emphasis="muted" numeric>16 · $348/mo</DescriptionList.Value>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Label>Status</DescriptionList.Label>
        <DescriptionList.Value><Badge tone="success" emphasis="solid-subtle">Active</Badge></DescriptionList.Value>
      </DescriptionList.Item>
    </DescriptionList.Root>
  ),
};

export const Columns: Story = {
  parameters: { docs: { description: { story: 'Vertical pairs in equal columns, as the key figures of a record.' } } },
  render: () => (
    <DescriptionList.Root orientation="vertical" columns={2}>
      {items}
      <DescriptionList.Item>
        <DescriptionList.Label>Members</DescriptionList.Label>
        <DescriptionList.Value numeric>12</DescriptionList.Value>
      </DescriptionList.Item>
    </DescriptionList.Root>
  ),
};

export const LongContent: Story = {
  parameters: { docs: { description: { story: 'A long label or value wraps; a long label can truncate instead.' } } },
  render: () => (
    <DescriptionList.Root divided>
      <DescriptionList.Item>
        <DescriptionList.Label>
          Previous 30 days, compared with the range that ends on the same weekday
        </DescriptionList.Label>
        <DescriptionList.Value numeric>$1,161.15</DescriptionList.Value>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Label>Owner</DescriptionList.Label>
        <DescriptionList.Value>a.very.long.address.of.an.organization.owner@example.com</DescriptionList.Value>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Label>
          <Text overflow="truncate">Previous 30 days, compared with the range that ends on the same weekday</Text>
        </DescriptionList.Label>
        <DescriptionList.Value numeric>$1,161.15</DescriptionList.Value>
      </DescriptionList.Item>
    </DescriptionList.Root>
  ),
};
