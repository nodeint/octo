import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@workspace/ds/badge';
import { Box } from '@workspace/ds/box';
import { Float } from '@workspace/ds/float';

import { Matrix } from '../support/matrix';

const PLACEMENTS = [
  'top-start',
  'top-center',
  'top-end',
  'middle-start',
  'middle-center',
  'middle-end',
  'bottom-start',
  'bottom-center',
  'bottom-end',
] as const satisfies readonly Float.Placement[];

const meta = {
  title: 'Components/Float',
  component: Float,
  tags: ['autodocs'],
  argTypes: {
    placement: {
      control: 'select',
      options: PLACEMENTS,
      description: 'Which edge, corner or center of the container the element sits on. Default `top-end`.',
    },
    offsetX: { control: 'text', description: 'Moves the element inward along the inline axis, as a named distance or CSS length. Wins over `offset`.' },
    offsetY: { control: 'text', description: 'Moves the element inward along the block axis, as a named distance or CSS length. Wins over `offset`.' },
    offset: { control: 'text', description: 'Moves the element inward along both axes, as a named distance (`inset`, `xs` to `lg`) or CSS length.' },
    inside: { control: 'boolean', description: 'Puts the element\'s edge, not its center, on the anchor, so it sits inside the container.' },
    className: { table: { disable: true } },
    style: { table: { disable: true } },
    render: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Anchors an element to an edge, corner or center of a positioned container, with its own center on that point: a count on an avatar, a dot on an icon. '
          + 'The container needs `position: relative`. `Float` takes no space in it, and `start` and `end` follow the writing direction.',
      },
    },
  },
} satisfies Meta<typeof Float>;

export default meta;

type Story = StoryObj<typeof meta>;

function Frame({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <Box
      variant="outline"
      width="xs"
      height="xs"
      style={{ position: 'relative' }}
    >
      {children}
    </Box>
  );
}

export const Demo: Story = {
  args: { placement: 'top-end' },
  parameters: { docs: { description: { story: 'The default float. Use the controls to change its placement and offset.' } } },
  render: (args) => (
    <Frame>
      <Float {...args}>
        <Badge tone="destructive" emphasis="control-solid">3</Badge>
      </Float>
    </Frame>
  ),
};

export const Placements: Story = {
  parameters: { docs: { description: { story: 'Every placement: the block position down the rows, the inline position across the columns.' } } },
  render: () => (
    <Matrix rows={['top', 'middle', 'bottom']} columns={['start', 'center', 'end']}>
      {(row, column) => (
        <Frame>
          <Float placement={`${row}-${column}`}>
            <Badge tone="destructive" emphasis="control-solid">3</Badge>
          </Float>
        </Frame>
      )}
    </Matrix>
  ),
};

export const Offsets: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A positive offset moves the element inward, a negative one outward. `offsetX` and `offsetY` win over `offset` on their axis.',
      },
    },
  },
  render: () => (
    <Matrix rows={['offset']} columns={['none', 'offsetX="-8px"', 'offsetY="-8px"', 'offset="8px"']}>
      {(_row, column) => (
        <Frame>
          <Float
            offsetX={column === 'offsetX="-8px"' ? '-8px' : undefined}
            offsetY={column === 'offsetY="-8px"' ? '-8px' : undefined}
            offset={column === 'offset="8px"' ? '8px' : undefined}
          >
            <Badge tone="destructive" emphasis="control-solid">3</Badge>
          </Float>
        </Frame>
      )}
    </Matrix>
  ),
};

export const Inside: Story = {
  parameters: { docs: { description: { story: 'With `inside` the element sits within the container, and the offset is its distance from the edge.' } } },
  render: () => (
    <Matrix rows={['inside']} columns={['false', 'true']}>
      {(_row, column) => (
        <Frame>
          <Float placement="top-end" offset="8px" inside={column === 'true'}>
            <Badge tone="destructive" emphasis="control-solid">3</Badge>
          </Float>
        </Frame>
      )}
    </Matrix>
  ),
};

export const RightToLeft: Story = {
  parameters: { docs: { description: { story: 'In right-to-left text `end` is the left edge.' } } },
  render: () => (
    <Box dir="rtl">
      <Frame>
        <Float placement="top-end">
          <Badge tone="destructive" emphasis="control-solid">3</Badge>
        </Float>
      </Frame>
    </Box>
  ),
};
