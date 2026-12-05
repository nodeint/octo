import type { Meta, StoryObj } from '@storybook/react-vite';
import { Scrollable } from '@workspace/ds/scrollable';
import { expect, waitFor } from 'storybook/test';

import { Captioned } from '../support/matrix';

const ORIENTATIONS = ['horizontal', 'vertical'] as const;

type Orientation = (typeof ORIENTATIONS)[number];
const ITEM_COUNT = 10;
const SCROLL_OFFSET_PX = 120;
const FRAME_HEIGHT = '10rem';
const FRAME_WIDTH = '18rem';

const ITEMS = Array.from({ length: ITEM_COUNT }, (_, index) => `Item ${index + 1}`);

function Items(): React.JSX.Element {
  return (
    <>
      {ITEMS.map((item) => (
        <div
          key={item}
          style={{ flexShrink: 0, padding: '0.5rem 0.75rem', whiteSpace: 'nowrap' }}
        >
          {item}
        </div>
      ))}
    </>
  );
}

const meta = {
  title: 'Components/Scrollable',
  component: Scrollable,
  tags: ['autodocs'],
  args: {
    // A placeholder the stories replace; the real content depends on the axis.
    children: () => null,
  },
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: ORIENTATIONS,
      description: 'The axis that scrolls.',
    },
    viewportRef: { table: { disable: true } },
    revealAttribute: {
      control: 'text',
      description: 'An attribute that marks the current item; when it changes, that item is scrolled into view.',
    },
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
} satisfies Meta<typeof Scrollable>;

export default meta;

type Story = StoryObj<typeof meta>;

function Content({ orientation }: { orientation: Orientation }): React.JSX.Element {
  const isVertical = orientation === 'vertical';
  return (
    <Scrollable
      orientation={orientation}
      style={isVertical ? { height: FRAME_HEIGHT } : { width: FRAME_WIDTH }}
    >
      {(viewport) => (
        <div
          {...viewport}
          style={{ display: 'flex', flexDirection: isVertical ? 'column' : 'row', gap: '0.5rem', padding: '0.25rem' }}
        >
          <Items />
        </div>
      )}
    </Scrollable>
  );
}

export const Demo: Story = {
  args: { orientation: 'horizontal' },
  parameters: { docs: { description: { story: 'A strip that overflows its width. Use the controls to change the axis.' } } },
  render: (args) => <Content orientation={args.orientation ?? 'horizontal'} />,
};

export const Orientations: Story = {
  parameters: { docs: { description: { story: 'Both axes. Each fades and shows an arrow only at the end that hides items.' } } },
  render: () => (
    <div style={{ display: 'flex', gap: '3rem', alignItems: 'flex-start' }}>
      {ORIENTATIONS.map((orientation) => (
        <Captioned key={orientation} caption={orientation}><Content orientation={orientation} /></Captioned>
      ))}
    </div>
  ),
};

export const ArrowsFollowTheEnds: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'An arrow shows only at an end that still hides items.' } } },
  render: () => <Content orientation="horizontal" />,
  play: async ({ canvasElement }) => {
    const start = canvasElement.querySelector<HTMLElement>('[data-edge="start"]');
    const end = canvasElement.querySelector<HTMLElement>('[data-edge="end"]');
    const viewport = canvasElement.querySelector<HTMLElement>('.scroll-fade');
    if (!start || !end || !viewport) {
      throw new Error('Scrollable did not render its arrows and viewport');
    }

    await waitFor(() => expect(end).not.toHaveAttribute('data-hidden'));
    await expect(start).toHaveAttribute('data-hidden');

    viewport.scrollLeft = SCROLL_OFFSET_PX;
    await waitFor(() => expect(start).not.toHaveAttribute('data-hidden'));

    viewport.scrollLeft = viewport.scrollWidth;
    await waitFor(() => expect(end).toHaveAttribute('data-hidden'));
  },
};
