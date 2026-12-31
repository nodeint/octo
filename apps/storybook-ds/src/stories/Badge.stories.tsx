import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@workspace/ds/badge';
import { Icon } from '@workspace/ds/icon';
import { Spinner } from '@workspace/ds/spinner';
import { Stack } from '@workspace/ds/stack';

import { Matrix } from '../support/matrix';

const VARIANTS = ['primary', 'secondary', 'destructive', 'outline', 'success', 'warning', 'info'] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const TONES = ['blue', 'jade', 'cyan', 'purple', 'ruby'] as const;

const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS, description: 'The paint of the badge.' },
    size: { control: 'inline-radio', options: SIZES, description: 'The control-height step of the badge.' },
    bordered: { control: 'boolean', description: 'Draws the paint\'s border. Unset follows the paint.' },
    tone: { table: { disable: true } },
    emphasis: { table: { disable: true } },
    render: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A pill-shaped chip for a status, a count or a label. Render it as a link with `render` to make it navigable. '
          + 'Use `Button` for an action and `Kbd` for a key.',
      },
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { variant: 'primary', size: 'xs', children: 'Badge' },
  parameters: { docs: { description: { story: 'A single badge. Use the controls to change its variant and size.' } } },
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Every variant, each captioned.' } } },
  render: () => (
    <Matrix rows={VARIANTS} columns={['badge']}>{(variant) => <Badge variant={variant}>Badge</Badge>}</Matrix>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first.' } } },
  render: () => (
    <Matrix rows={SIZES} columns={['badge']}>{(size) => <Badge size={size}>Badge</Badge>}</Matrix>
  ),
};

export const Tones: Story = {
  parameters: { docs: { description: { story: 'A `tone` with `emphasis="control-soft"` paints any swatch and draws no border.' } } },
  render: () => (
    <Matrix rows={TONES} columns={['badge']}>
      {(tone) => <Badge tone={tone} emphasis="control-soft">{tone}</Badge>}
    </Matrix>
  ),
};

export const Bordered: Story = {
  parameters: { docs: { description: { story: '`bordered` turns the border on or off; unset follows the paint, so only `variant="outline"` draws one.' } } },
  render: () => (
    <Matrix rows={['outline', 'tone']} columns={['unset', 'true', 'false']}>
      {(row, column) => {
        const bordered = column === 'unset' ? undefined : column === 'true';
        return row === 'outline'
          ? <Badge variant="outline" bordered={bordered}>Badge</Badge>
          : <Badge tone="blue" emphasis="control-soft" bordered={bordered}>Badge</Badge>;
      }}
    </Matrix>
  ),
};

export const WithIcon: Story = {
  parameters: { docs: { description: { story: 'An icon sits before or after the label and takes the badge size.' } } },
  render: () => (
    <Stack orientation="horizontal">
      <Badge variant="secondary">
        <Icon name="shield-check" />
        Verified
      </Badge>
      <Badge variant="outline">
        Bookmark
        <Icon name="star" />
      </Badge>
    </Stack>
  ),
};

export const WithSpinner: Story = {
  parameters: { docs: { description: { story: 'A `Spinner` marks a badge whose status is still running.' } } },
  render: () => (
    <Stack orientation="horizontal">
      <Badge variant="destructive">
        <Spinner />
        Deleting
      </Badge>
      <Badge variant="secondary">
        Generating
        <Spinner />
      </Badge>
    </Stack>
  ),
};

export const AsLink: Story = {
  parameters: { docs: { description: { story: '`render` swaps the span for an anchor. The badge keeps its paint and gains no hover or focus paint.' } } },
  render: () => (
    <Badge render={<a href="#link" />}>
      Open Link
      <Icon name="external-link" />
    </Badge>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left context the icon moves to the other side of the label.' } } },
  render: () => (
    <Stack orientation="horizontal" dir="rtl">
      <Badge>شارة</Badge>
      <Badge variant="secondary">
        <Icon name="shield-check" />
        متحقق
      </Badge>
      <Badge variant="outline">
        إشارة مرجعية
        <Icon name="star" />
      </Badge>
    </Stack>
  ),
};
