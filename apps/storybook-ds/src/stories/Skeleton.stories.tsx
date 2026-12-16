import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '@workspace/ds/card';
import { Skeleton } from '@workspace/ds/skeleton';
import { Stack } from '@workspace/ds/stack';
import { Text as TextRun } from '@workspace/ds/text';
import { expect } from 'storybook/test';

import { Captioned } from '../support/matrix';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const satisfies readonly Skeleton.Size[];

const SHAPES = ['rect', 'text', 'circle'] as const satisfies readonly Skeleton.Shape[];

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: SIZES,
      description: 'A full-width block as tall as a control of this size. Omitted, the block takes the height its parent gives it.',
    },
    shape: {
      control: 'inline-radio',
      options: SHAPES,
      description: 'The silhouette: a `rect` block, a `text` line as tall as the font, or a `circle`.',
    },
    chars: {
      control: 'number',
      description: 'With `shape="text"`: stands in for about this many characters inside a `Text`, on its line height and baseline.',
    },
    variant: { table: { disable: true } },
    tone: { table: { disable: true } },
    emphasis: { table: { disable: true } },
    className: { table: { disable: true } },
    style: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component:
          'A pulsing placeholder that holds the place of content while it loads. '
          + 'Pick a `shape`, give it a height with `size`, or a width and height with `style`. '
          + 'It is hidden from assistive technology, so mark the loading region with `aria-busy`. '
          + 'Use `Spinner` for a wait with no known shape.',
      },
    },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

function Lines(): React.JSX.Element {
  return (
    <Stack gap="md">
      <Skeleton shape="text" style={{ width: '15rem' }} />
      <Skeleton shape="text" style={{ width: '12rem' }} />
    </Stack>
  );
}

export const Demo: Story = {
  args: { size: 'md' },
  parameters: { docs: { description: { story: 'A full-width placeholder bar. Use the controls to change its size.' } } },
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first, each as tall as a control of that size.' } } },
  render: () => (
    <Stack gap="md">
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Skeleton size={size} style={{ width: '16rem' }} />
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Shapes: Story = {
  parameters: { docs: { description: { story: 'A block, a text line that follows its font size, and a circle sized by `size`.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="xl" align="end">
      {SHAPES.map((shape) => (
        <Captioned key={shape} caption={shape}>
          <Skeleton shape={shape} size={shape === 'text' ? undefined : 'lg'} style={{ width: shape === 'circle' ? undefined : '6rem' }} />
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Avatar: Story = {
  parameters: { docs: { description: { story: 'A round block beside two text lines stands in for an avatar and a name.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="lg">
      <Skeleton shape="circle" size="md" />
      <Stack gap="md">
        <Skeleton shape="text" style={{ width: '9.5rem' }} />
        <Skeleton shape="text" style={{ width: '6.5rem' }} />
      </Stack>
    </Stack>
  ),
};

const LAST_LINE_WIDTH = '75%';

/** A paragraph of `text` skeleton lines; the last is shorter unless there is only one. */
function Paragraph({ lines = 3 }: { lines?: number }): React.JSX.Element {
  return (
    <Stack gap="sm" style={{ width: '16rem' }}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          shape="text"
          style={index === lines - 1 && lines > 1 ? { width: LAST_LINE_WIDTH } : undefined}
        />
      ))}
    </Stack>
  );
}

export const Text: Story = {
  parameters: { docs: { description: { story: 'A paragraph is a `Stack` of `text` skeletons; make the last one shorter.' } } },
  render: () => (
    <Stack gap="2xl">
      <Captioned caption="lines 1"><Paragraph lines={1} /></Captioned>
      <Captioned caption="lines 3 (default)"><Paragraph /></Captioned>
      <Captioned caption="lines 5"><Paragraph lines={5} /></Captioned>
    </Stack>
  ),
};

const INLINE_ROLES = ['title-lg', 'title-md', 'body'] as const satisfies readonly TextRun.Role[];

export const InlineText: Story = {
  parameters: {
    docs: {
      description: {
        story: 'With `chars`, a skeleton replaces a value inside a `Text` without changing its line height; the check runs only under Vitest.',
      },
    },
  },
  render: () => (
    <Stack gap="lg">
      {INLINE_ROLES.map((role) => (
        <Captioned key={role} caption={role}>
          <Stack orientation="horizontal" gap="xl">
            <Stack data-testid={`${role}-loaded`}>
              <TextRun variant={role} numeric>128</TextRun>
            </Stack>
            <Stack data-testid={`${role}-loading`}>
              <TextRun variant={role} numeric><Skeleton shape="text" chars={3} /></TextRun>
            </Stack>
          </Stack>
        </Captioned>
      ))}
    </Stack>
  ),
  play: async ({ canvas }) => {
    for (const role of INLINE_ROLES) {
      const loaded = canvas.getByTestId(`${role}-loaded`).getBoundingClientRect();
      const loading = canvas.getByTestId(`${role}-loading`).getBoundingClientRect();
      await expect(loading.height).toBeCloseTo(loaded.height, 1);
    }
  },
};

export const CardPlaceholder: Story = {
  parameters: { docs: { description: { story: 'Placeholders inside a card for its title lines and a 16:9 media block.' } } },
  render: () => (
    <Card.Root>
      <Card.Header>
        <Card.HeaderContent>
          <Skeleton shape="text" style={{ width: '66%' }} />
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content>
        <Skeleton style={{ aspectRatio: '16 / 9', width: '100%' }} />
      </Card.Content>
    </Card.Root>
  ),
};

export const FormPlaceholder: Story = {
  parameters: { docs: { description: { story: 'Label lines over `md` bars stand in for form fields and a button.' } } },
  render: () => (
    <Stack gap="2xl">
      <Stack gap="lg">
        <Skeleton shape="text" style={{ width: '5rem' }} />
        <Skeleton size="md" />
      </Stack>
      <Stack gap="lg">
        <Skeleton shape="text" style={{ width: '6rem' }} />
        <Skeleton size="md" />
      </Stack>
      <Skeleton size="md" style={{ width: '6rem' }} />
    </Stack>
  ),
};

export const TablePlaceholder: Story = {
  parameters: { docs: { description: { story: 'Rows of one flexible and two fixed-width blocks stand in for table cells.' } } },
  render: () => (
    <Stack gap="md">
      {Array.from({ length: 5 }, (_, row) => (
        <Stack orientation="horizontal" key={row} gap="lg">
          <Skeleton shape="text" style={{ flex: 1 }} />
          <Skeleton shape="text" style={{ width: '6rem' }} />
          <Skeleton shape="text" style={{ width: '5rem' }} />
        </Stack>
      ))}
    </Stack>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'Inside a `dir="rtl"` wrapper the avatar block sits on the right.' } } },
  render: () => (
    <div dir="rtl">
      <Stack orientation="horizontal" gap="lg">
        <Skeleton shape="circle" size="lg" />
        <Lines />
      </Stack>
    </div>
  ),
};
