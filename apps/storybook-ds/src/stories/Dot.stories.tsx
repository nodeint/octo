import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dot } from '@workspace/ds/dot';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { Matrix } from '../support/matrix';

const TONES = ['primary', 'base', 'destructive', 'success', 'warning', 'info', 'blue', 'purple'] as const;

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

const meta = {
  title: 'Components/Dot',
  component: Dot,
  tags: ['autodocs'],
  argTypes: {
    tone: { control: 'select', options: TONES, description: 'The solid color of the dot.' },
    size: { control: 'select', options: SIZES, description: 'A quarter of the height of the control of the same size.' },
    render: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A small filled circle, a quarter of the height of a control, that marks a status or an unread state. '
          + 'It is decorative and hidden from assistive technology unless it has an `aria-label`. '
          + 'Use `Badge` when the mark needs text.',
      },
    },
  },
} satisfies Meta<typeof Dot>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { tone: 'primary' },
  parameters: { docs: { description: { story: 'A single dot. Use the controls to change its tone.' } } },
};

export const Tones: Story = {
  parameters: { docs: { description: { story: 'Every tone in the list, each captioned.' } } },
  render: () => <Matrix rows={TONES} columns={['dot']}>{(tone) => <Dot tone={tone} />}</Matrix>,
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Each size is a quarter of the height of the control of the same size.' } } },
  render: () => <Matrix rows={SIZES} columns={['dot']}>{(size) => <Dot size={size} />}</Matrix>,
};

export const WithText: Story = {
  parameters: { docs: { description: { story: 'A dot beside a label states a status in color and in words.' } } },
  render: () => (
    <Stack orientation="horizontal">
      <Stack orientation="horizontal" align="center" gap="xs">
        <Dot tone="success" />
        <Text>Online</Text>
      </Stack>
      <Stack orientation="horizontal" align="center" gap="xs">
        <Dot tone="destructive" />
        <Text>Offline</Text>
      </Stack>
    </Stack>
  ),
};
