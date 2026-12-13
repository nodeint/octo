import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Resizer } from '@workspace/ds/resizer';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

/* eslint-disable no-magic-numbers -- story data: widths are the content */
const EDGES = ['start', 'end'] as const;
const DEFAULT_WIDTH = 240;

/** A box that keeps the width its handle reports. */
function ResizableBox({ value, onValueChange, ...props }: Resizer.Props): React.JSX.Element {
  const [width, setWidth] = React.useState(value);
  return (
    <Box position="relative" bordered radius="md" p="md" style={{ width }}>
      <Text>{`${width}px`}</Text>
      <Resizer
        {...props}
        value={width}
        onValueChange={(next) => {
          setWidth(next);
          onValueChange(next);
        }}
      />
    </Box>
  );
}

const meta = {
  title: 'Components/Resizer',
  component: Resizer,
  tags: ['autodocs'],
  argTypes: {
    edge: {
      control: 'inline-radio',
      options: EDGES,
      description: 'The edge of the resized element the handle sits on, in the writing direction. Default `end`.',
    },
    value: { control: false, description: 'The width in pixels now.' },
    min: { control: 'number', description: 'The narrowest width. Default 0.' },
    max: { control: 'number', description: 'The widest width. Without one, End does nothing.' },
    step: { control: 'number', description: 'How far one arrow key press moves the handle, in pixels. Default 16.' },
    onValueChange: { description: 'Called with the next width while the handle is dragged or moved by a key.' },
    onResizingChange: { description: 'Called when a drag starts and ends.' },
    className: { table: { disable: true } },
  },
  args: { edge: 'end', value: DEFAULT_WIDTH, min: 160, max: 400, step: 16, 'aria-label': 'Resize box', onValueChange: fn() },
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        component:
          'The handle inside an edge of a resizable element, dragged or moved with the arrow keys, Home and End. It holds '
          + 'no width: the parent keeps it. Place it in a positioned parent, which '
          + 'draws any resting divider: the handle shows its line only on hover, focus and drag. `Sidebar.Rail` and the columns of `DataTable` already use it.',
      },
    },
  },
} satisfies Meta<typeof Resizer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'Drag the edge of the box, or focus the handle and press the arrow keys.' } } },
  render: (args) => <ResizableBox key={args.value} {...args} />,
};

export const Edges: Story = {
  parameters: { docs: { description: { story: 'The handle on each edge; dragging away from the box widens it.' } } },
  render: (args) => (
    <Box style={{ display: 'grid', gap: '1rem' }}>
      {EDGES.map((edge) => <ResizableBox key={edge} {...args} edge={edge} aria-label={`Resize from ${edge}`} />)}
    </Box>
  ),
};

export const KeysStayInsideLimits: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Arrow keys step the width, and Home and End jump to the limits.' } } },
  render: (args) => <ResizableBox {...args} />,
  play: async ({ canvas, args }) => {
    canvas.getByRole('separator', { name: 'Resize box' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(256);
    await userEvent.keyboard('{End}{ArrowRight}');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(400);
    await userEvent.keyboard('{Home}');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(160);
  },
};

export const UnmountEndsTheDrag: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A handle removed while it is dragged reports that resizing ended.' } } },
  args: { onResizingChange: fn() },
  render: function Render(args) {
    const [isShown, setShown] = React.useState(true);
    return (
      <Box position="relative" bordered radius="md" p="md" style={{ width: DEFAULT_WIDTH }}>
        <Text>{isShown ? 'Press the handle' : 'Handle removed'}</Text>
        {isShown && (
          <Resizer
            {...args}
            onResizingChange={(isResizing) => {
              args.onResizingChange?.(isResizing);
              if (isResizing) setShown(false);
            }}
          />
        )}
      </Box>
    );
  },
  play: async ({ canvas, args }) => {
    await userEvent.pointer({ keys: '[MouseLeft>]', target: canvas.getByRole('separator', { name: 'Resize box' }) });
    await waitFor(() => expect(args.onResizingChange).toHaveBeenLastCalledWith(false));
  },
};
