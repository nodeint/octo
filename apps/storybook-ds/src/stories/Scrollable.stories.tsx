import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { Scrollable } from '@workspace/ds/scrollable';
import { Stack } from '@workspace/ds/stack';
import * as React from 'react';
import { expect, userEvent, waitFor } from 'storybook/test';

import { Framed } from '../support/matrix';

const ORIENTATIONS = ['horizontal', 'vertical'] as const;
const POSITIONS = ['none', 'start', 'middle', 'end'] as const;

type Position = (typeof POSITIONS)[number];

const ITEM_COUNT = 12;
const FEW_ITEM_COUNT = 3;
const SCROLL_OFFSET_PX = 120;
const FRAME_HEIGHT = '10rem';
const FRAME_WIDTH = '18rem';
const REVEAL_TARGET = 10;
const MIDDLE_RATIO = 0.5;
const CURRENT_WEIGHT = 600;
const NORMAL_WEIGHT = 400;
const LONG_LABEL = 'A long label that never wraps and so makes the strip wider than its frame';

function labels(count: number): string[] {
  return Array.from({ length: count }, (_, index) => `Item ${index + 1}`);
}

function getEdge(root: HTMLElement, edge: string): HTMLElement {
  const node = root.querySelector<HTMLElement>(`[data-edge="${edge}"]`);
  if (!node) {
    throw new Error(`Scrollable did not render its ${edge} arrow`);
  }
  return node;
}

function getViewport(root: HTMLElement): HTMLElement {
  const node = root.querySelector<HTMLElement>("[data-scroll='fade']");
  if (!node) {
    throw new Error('Scrollable did not render its viewport');
  }
  return node;
}

/** One scrollable entry; it keeps its size so the strip overflows instead of squeezing it. */
function Item({ current, children }: { current?: boolean, children: React.ReactNode }): React.JSX.Element {
  return (
    <Box
      px="md"
      py="sm"
      aria-current={current ? 'true' : undefined}
      style={{ flexShrink: 0, whiteSpace: 'nowrap', fontWeight: current ? CURRENT_WEIGHT : NORMAL_WEIGHT }}
    >
      {children}
    </Box>
  );
}

const ARROW_ICONS = {
  horizontal: { start: 'chevron-left', end: 'chevron-right' },
  vertical: { start: 'chevron-up', end: 'chevron-down' },
} as const;

/** An arrow with its glyph: the chevron that points toward the end it sits at. */
function ArrowGlyph({ edge, orientation }: {
  edge: Scrollable.Arrow.Props['edge'];
  orientation: 'horizontal' | 'vertical';
}): React.JSX.Element {
  return (
    <Scrollable.Arrow edge={edge}>
      <Icon name={ARROW_ICONS[orientation][edge]} size="sm" />
    </Scrollable.Arrow>
  );
}

/** One frame with a row or column of items. `position` scrolls it once it has mounted; `none` has nothing to scroll. */
function Frame({
  orientation = 'horizontal',
  position = 'start',
  items = labels(ITEM_COUNT),
  ...props
}: Omit<Scrollable.Root.Props, 'children'> & {
  position?: Position;
  items?: string[];
}): React.JSX.Element {
  const isVertical = orientation === 'vertical';
  const place = React.useCallback((node: HTMLElement | null) => {
    if (!node || position === 'start' || position === 'none') {
      return;
    }
    const max = isVertical ? node.scrollHeight - node.clientHeight : node.scrollWidth - node.clientWidth;
    const offset = position === 'end' ? max : max * MIDDLE_RATIO;
    node.scrollTo(isVertical ? { top: offset } : { left: offset });
  }, [isVertical, position]);

  return (
    <Scrollable.Root
      orientation={orientation}
      style={isVertical ? { height: FRAME_HEIGHT } : { width: FRAME_WIDTH }}
      {...props}
    >
      <ArrowGlyph edge="start" orientation={orientation} />
      <Scrollable.Viewport ref={place}>
        <Stack orientation={isVertical ? 'vertical' : 'horizontal'} gap="sm" p="sm">
          {items.map((item) => <Item key={item}>{item}</Item>)}
        </Stack>
      </Scrollable.Viewport>
      <ArrowGlyph edge="end" orientation={orientation} />
    </Scrollable.Root>
  );
}

/** Marks one item current with `aria-current`, which `revealAttribute` watches. */
function RevealStrip(): React.JSX.Element {
  const items = labels(ITEM_COUNT);
  const [current, setCurrent] = React.useState(1);

  return (
    <Stack gap="lg" align="start">
      <Button variant="secondary" size="sm" onClick={() => setCurrent(REVEAL_TARGET)}>{`Select Item ${REVEAL_TARGET}`}</Button>
      <Scrollable.Root revealAttribute="aria-current" style={{ width: FRAME_WIDTH }}>
        <ArrowGlyph edge="start" orientation="horizontal" />
        <Scrollable.Viewport>
          <Stack orientation="horizontal" gap="sm" p="sm">
            {items.map((item, index) => <Item key={item} current={index + 1 === current}>{item}</Item>)}
          </Stack>
        </Scrollable.Viewport>
        <ArrowGlyph edge="end" orientation="horizontal" />
      </Scrollable.Root>
    </Stack>
  );
}

const meta = {
  title: 'Components/Scrollable',
  component: Scrollable.Root,
  tags: ['autodocs'],
  args: {
    // A placeholder the stories replace; the real content depends on the axis.
    children: null,
  },
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: ORIENTATIONS,
      description: 'The axis that scrolls.',
    },
    revealAttribute: {
      control: 'text',
      description: 'An attribute that marks the current item; when it changes, that item is scrolled into view.',
    },
    className: { control: false, description: 'Merged onto the frame, next to its own classes.' },
    style: { control: false, description: 'Applied to the frame. Set the frame size, or the `--scroll-button-*` tokens.' },
    children: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component: 'A frame around one scrolling element that fades each end still hiding content and puts an arrow '
          + 'over it. Use it for a strip or a list that overflows a fixed size; use `ScrollArea` for a draggable '
          + 'scrollbar instead. The consumer renders the scrolling element and spreads the props it is given.',
      },
    },
  },
} satisfies Meta<typeof Scrollable.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { orientation: 'horizontal' },
  parameters: { docs: { description: { story: 'A strip that overflows its width. Use the controls to change the axis.' } } },
  render: (args) => <Frame orientation={args.orientation} revealAttribute={args.revealAttribute} />,
};

export const Orientations: Story = {
  parameters: { docs: { description: { story: 'Both axes, each scrolled to its start so only the far end fades.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="3xl" align="start">
      {ORIENTATIONS.map((orientation) => (
        <Framed key={orientation} caption={orientation}><Frame orientation={orientation} /></Framed>
      ))}
    </Stack>
  ),
};

function PositionsStory({ orientation }: { orientation: (typeof ORIENTATIONS)[number] }): React.JSX.Element {
  return (
    <Stack orientation="horizontal" gap="2xl" align="start" wrap>
      {POSITIONS.map((position) => (
        <Framed key={position} caption={position === 'none' ? 'fits' : position}>
          <Frame
            orientation={orientation}
            position={position}
            items={labels(position === 'none' ? FEW_ITEM_COUNT : ITEM_COUNT)}
          />
        </Framed>
      ))}
    </Stack>
  );
}

export const HorizontalOverflowPositions: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A horizontal strip scrolled to each position: no fade when the content fits, otherwise the ends '
          + 'that still hide items.',
      },
    },
  },
  render: () => <PositionsStory orientation="horizontal" />,
};

export const VerticalOverflowPositions: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A vertical list scrolled to each position: no fade when the content fits, otherwise the ends '
          + 'that still hide items.',
      },
    },
  },
  render: () => <PositionsStory orientation="vertical" />,
};

export const CurrentItemRevealed: Story = {
  parameters: {
    docs: {
      description: {
        story: 'With `revealAttribute="aria-current"`, selecting an item that is out of view scrolls it into view.',
      },
    },
  },
  render: () => <RevealStrip />,
};

export const RightToLeft: Story = {
  parameters: {
    docs: {
      description: {
        story: 'In a right-to-left container the start end is on the right, and the arrows follow it.',
      },
    },
  },
  render: () => (
    <Box dir="rtl">
      <Frame position="middle" />
    </Box>
  ),
};

export const LongContent: Story = {
  parameters: { docs: { description: { story: 'One item wider than the frame overflows it, so the end fades.' } } },
  render: () => <Frame items={[LONG_LABEL]} />,
};

export const ArrowsFollowTheEnds: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'An arrow shows only at an end that still hides items.' } } },
  render: () => <Frame />,
  play: async ({ canvasElement }) => {
    const start = getEdge(canvasElement, 'start');
    const end = getEdge(canvasElement, 'end');
    const viewport = getViewport(canvasElement);

    await waitFor(() => expect(end).not.toHaveAttribute('data-hidden'));
    await expect(start).toHaveAttribute('data-hidden');

    viewport.scrollLeft = SCROLL_OFFSET_PX;
    await waitFor(() => expect(start).not.toHaveAttribute('data-hidden'));

    viewport.scrollLeft = viewport.scrollWidth;
    await waitFor(() => expect(end).toHaveAttribute('data-hidden'));
  },
};

export const NoArrowsWhenContentFits: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Content that fits leaves both arrows hidden.' } } },
  render: () => <Frame position="none" items={labels(FEW_ITEM_COUNT)} />,
  play: async ({ canvasElement }) => {
    await expect(getEdge(canvasElement, 'start')).toHaveAttribute('data-hidden');
    await expect(getEdge(canvasElement, 'end')).toHaveAttribute('data-hidden');
  },
};

export const ArrowScrollsTowardItsEnd: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Pressing the end arrow scrolls the viewport toward that end.' } } },
  render: () => <Frame />,
  play: async ({ canvasElement }) => {
    const viewport = getViewport(canvasElement);
    await waitFor(() => expect(getEdge(canvasElement, 'end')).not.toHaveAttribute('data-hidden'));

    await userEvent.click(getEdge(canvasElement, 'end'));
    await waitFor(() => expect(viewport.scrollLeft).toBeGreaterThan(0));
  },
};

export const RevealsCurrentItem: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Selecting an item beyond the visible area scrolls it into view.' } } },
  render: () => <RevealStrip />,
  play: async ({ canvas, canvasElement }) => {
    const viewport = getViewport(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: `Select Item ${REVEAL_TARGET}` }));

    await waitFor(async () => {
      const target = canvas.getByText(`Item ${REVEAL_TARGET}`).getBoundingClientRect();
      const frame = viewport.getBoundingClientRect();
      await expect(target.right).toBeLessThanOrEqual(frame.right + 1);
    });
  },
};
