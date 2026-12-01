import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScrollArea } from '@workspace/ds/components';
import * as React from 'react';
import { expect, waitFor } from 'storybook/test';

import { Captioned } from '../support/matrix';
import { browserPointer } from '../support/pointer';

const MAX_HEIGHTS = ['sm', 'md', 'lg', 'xl'] as const;
const ORIENTATIONS = ['vertical', 'horizontal'] as const;
const SCROLLBARS = ['auto', 'hidden'] as const;
const ANCHORS = ['auto', 'none'] as const;

const SCROLLBAR_SELECTOR = '[data-slot="scroll-area-scrollbar"]';

function Rows({ count = 30 }: { count?: number }): React.JSX.Element {
  return (
    <ul style={{ margin: 0, padding: '0 0.75rem', listStyle: 'none' }}>
      {Array.from({ length: count }, (_, index) => <li key={index} style={{ padding: '0.25rem 0' }}>Row {index + 1}</li>)}
    </ul>
  );
}

function Chips({ count = 16 }: { count?: number }): React.JSX.Element {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem 0.75rem', width: 'max-content' }}>
      {Array.from({ length: count }, (_, index) => <span key={index}>Chip {index + 1}</span>)}
    </div>
  );
}

const meta = {
  title: 'Components/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs'],
  argTypes: {
    viewportRef: { table: { disable: true } },
    children: { table: { disable: true } },
    className: { table: { disable: true } },
    style: { table: { disable: true } },
    render: { table: { disable: true } },
    overflowEdgeThreshold: { table: { disable: true } },
    maxHeight: {
      control: 'inline-radio',
      options: MAX_HEIGHTS,
      description: 'Caps the viewport at a step of the overlay height scale. Unset leaves the height to the parent.',
    },
    orientation: {
      control: 'inline-radio',
      options: ORIENTATIONS,
      description: 'The axis that scrolls.',
      table: { defaultValue: { summary: 'vertical' } },
    },
    scrollbar: {
      control: 'inline-radio',
      options: SCROLLBARS,
      description: 'Whether the scrollbar is drawn. `hidden` keeps the scrolling.',
      table: { defaultValue: { summary: 'auto' } },
    },
    anchor: {
      control: 'inline-radio',
      options: ANCHORS,
      description: 'How the browser reacts when content above the viewport changes size.',
      table: { defaultValue: { summary: 'auto' } },
    },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component: [
          'A scrollable region with an overlay scrollbar that shows on hover or while scrolling.',
          'Use it to cap a list that grows inside a floating panel; use a plain overflow container when no custom',
          'scrollbar is needed. The viewport is keyboard focusable only while its content overflows.',
        ].join(' '),
      },
    },
  },
} satisfies Meta<typeof ScrollArea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: {
    docs: { description: { story: 'A vertical list capped by `maxHeight`; use the controls to change the cap and the axis.' } },
  },
  args: { maxHeight: 'sm', orientation: 'vertical', scrollbar: 'auto', anchor: 'auto' },
  render: (args) => (
    <ScrollArea {...args}>
      {args.orientation === 'horizontal' ? <Chips /> : <Rows />}
    </ScrollArea>
  ),
};

export const Orientations: Story = {
  parameters: {
    docs: { description: { story: 'The vertical area scrolls rows; the horizontal area scrolls a strip of chips.' } },
  },
  render: () => (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <Captioned caption="vertical">
        <ScrollArea maxHeight="sm"><Rows /></ScrollArea>
      </Captioned>
      <Captioned caption="horizontal">
        <ScrollArea orientation="horizontal"><Chips /></ScrollArea>
      </Captioned>
    </div>
  ),
};

export const MaxHeights: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'Each step of the height cap, smallest first.' } },
  },
  render: () => (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
      {MAX_HEIGHTS.map((maxHeight) => (
        <div key={maxHeight} style={{ width: '6rem' }}>
          <Captioned caption={maxHeight}>
            <ScrollArea maxHeight={maxHeight} style={{ width: '100%' }}><Rows count={40} /></ScrollArea>
          </Captioned>
        </div>
      ))}
    </div>
  ),
};

export const Scrollbars: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        story: 'The `auto` area draws a scrollbar, shown here under a pointer that runs only under Vitest; the `hidden` area scrolls without one.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
      {SCROLLBARS.map((scrollbar) => (
        <div key={scrollbar} style={{ width: '9rem' }} data-testid={`scrollbar-${scrollbar}`}>
          <Captioned caption={scrollbar}>
            <ScrollArea maxHeight="sm" scrollbar={scrollbar} style={{ width: '100%' }}><Rows /></ScrollArea>
          </Captioned>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const hiddenArea = canvas.getByTestId('scrollbar-hidden');
    await expect(hiddenArea.querySelector(SCROLLBAR_SELECTOR)).toBeNull();
    // A real pointer is needed for :hover. Outside Vitest there is none, so the hover check is skipped.
    const pointer = await browserPointer();
    if (!pointer) return;
    const autoArea = canvas.getByTestId('scrollbar-auto');
    await waitFor(() => expect(autoArea.querySelector(SCROLLBAR_SELECTOR)).not.toBeNull());
    const scrollbar = autoArea.querySelector(SCROLLBAR_SELECTOR);
    if (!(scrollbar instanceof HTMLElement)) throw new Error('The auto scrollbar did not render.');
    await pointer.hover(scrollbar);
    await waitFor(() => expect(getComputedStyle(scrollbar).opacity).toBe('1'));
  },
};

export const Anchors: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Both areas look the same at rest; `anchor` only changes how the offset behaves when content above the viewport resizes.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      {ANCHORS.map((anchor) => (
        <Captioned key={anchor} caption={anchor}>
          <ScrollArea maxHeight="sm" anchor={anchor}><Rows count={12} /></ScrollArea>
        </Captioned>
      ))}
    </div>
  ),
};

export const ScrollbarHover: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Pointing at the scrollbar reveals it, and scrolling reveals it the same way; the hover check runs only under Vitest because it needs a real browser pointer.',
      },
    },
  },
  render: () => <ScrollArea maxHeight="sm"><Rows /></ScrollArea>,
  play: async ({ canvasElement }) => {
    const pointer = await browserPointer();
    if (!pointer) return;
    await waitFor(() => expect(canvasElement.querySelector(SCROLLBAR_SELECTOR)).not.toBeNull());
    const viewport = canvasElement.querySelector('[data-slot="scroll-area-viewport"]');
    const scrollbar = canvasElement.querySelector(SCROLLBAR_SELECTOR);
    if (!(viewport instanceof HTMLElement) || !(scrollbar instanceof HTMLElement)) {
      throw new Error('The scroll area did not render.');
    }
    await pointer.hover(viewport);
    await pointer.hover(scrollbar);
    await waitFor(() => expect(getComputedStyle(scrollbar).opacity).toBe('1'));
  },
};

export const FocusVisible: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Keyboard focus on an overflowing viewport draws an inset halo, and the check runs only under Vitest because it needs a real Tab.',
      },
    },
  },
  render: () => <ScrollArea maxHeight="sm"><Rows /></ScrollArea>,
  play: async ({ canvasElement }) => {
    const pointer = await browserPointer();
    if (!pointer) return;
    const viewport = canvasElement.querySelector('[data-slot="scroll-area-viewport"]');
    if (!(viewport instanceof HTMLElement)) throw new Error('The scroll area did not render.');
    await waitFor(() => expect(viewport.tabIndex).toBe(0));
    await pointer.tab();
    await expect(viewport).toHaveFocus();
    await waitFor(() => expect(viewport.matches(':focus-visible')).toBe(true));
    // box-shadow transitions in, so wait for the halo to appear.
    await waitFor(() => expect(getComputedStyle(viewport).boxShadow).not.toBe('none'));
  },
};

export const ShortContent: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Content shorter than the cap does not scroll, draws no scrollbar, and its viewport is skipped by Tab; the Tab check runs only under Vitest because it needs a real browser pointer.',
      },
    },
  },
  render: () => <ScrollArea maxHeight="lg"><Rows count={3} /></ScrollArea>,
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector('[data-slot="scroll-area-viewport"]');
    if (!(viewport instanceof HTMLElement)) throw new Error('The scroll area did not render.');
    await expect(viewport.tabIndex).toBeLessThan(0);
    const pointer = await browserPointer();
    if (!pointer) return;
    await pointer.tab();
    await expect(viewport).not.toHaveFocus();
  },
};
