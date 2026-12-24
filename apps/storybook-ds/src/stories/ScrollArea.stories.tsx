import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { ScrollArea } from '@workspace/ds/scroll-area';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { expect, userEvent, waitFor } from 'storybook/test';

import { Captioned } from '../support/matrix';
import { browserPointer } from '../support/pointer';

const MAX_HEIGHTS = ['sm', 'md', 'lg', 'xl'] as const;
const ORIENTATIONS = ['vertical', 'horizontal'] as const;
const SCROLLBARS = ['auto', 'hidden'] as const;
const ANCHORS = ['auto', 'none'] as const;

const HALF = 2;
const PREPENDED_ROWS = 3;
const STABLE_FRAMES = 2;
const ANCHOR_ROWS = 12;

type AssembledProps = ScrollArea.Root.Props & Pick<ScrollArea.Viewport.Props, 'anchor' | 'maxHeight'> & {
  /** `hidden` renders no `ScrollArea.Scrollbar`, so the area scrolls without one. */
  scrollbar?: 'auto' | 'hidden';
};

/** The usual assembly: viewport around the content, then the scrollbar with its thumb, then the corner. */
function ScrollAreaDemo({
  anchor,
  maxHeight,
  orientation = 'vertical',
  scrollbar = 'auto',
  children,
  ...props
}: AssembledProps): React.JSX.Element {
  return (
    <ScrollArea.Root orientation={orientation} {...props}>
      <ScrollArea.Viewport anchor={anchor} maxHeight={maxHeight} orientation={orientation}>
        {children}
      </ScrollArea.Viewport>
      {scrollbar === 'hidden' ? null : (
        <ScrollArea.Scrollbar orientation={orientation}>
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
      )}
      <ScrollArea.Corner />
    </ScrollArea.Root>
  );
}

const SCROLLBAR_SELECTOR = '[data-scroll-area="scrollbar"]';

const ACTIVITIES = [
  ['Deploy to production', 'Ava Chen, 2 minutes ago'],
  ['Review requested on the billing migration and the follow-up cleanup of unused invoice tables', 'Noah Patel, 14 minutes ago'],
  ['Build passed', 'CI, 31 minutes ago'],
  ['Comment on onboarding checklist', 'Mia Okafor, 1 hour ago'],
  ['Release 2.4.0 drafted', 'Liam Novak, 2 hours ago'],
  ['Invite accepted', 'Sofia Rossi, 3 hours ago'],
  ['Pipeline retried', 'CI, 5 hours ago'],
  ['Issue closed: login redirect', 'Ethan Kim, yesterday'],
  ['Branch merged into next', 'Zoe Martin, yesterday'],
  ['Dashboard filters updated', 'Lucas Silva, 2 days ago'],
] as const;

const TAGS = [
  'All activity', 'Deployments', 'Reviews', 'Comments', 'Releases', 'Invites', 'Pipelines', 'Issues', 'Merges',
  'Mentions', 'Assigned to me',
] as const;

function ActivityList({ count = 24, first = 0 }: { count?: number; first?: number }): React.JSX.Element {
  return (
    <Stack gap="md" p="lg">
      {Array.from({ length: count }, (_, index) => {
        const id = first + index;
        const [title, meta] = ACTIVITIES[((id % ACTIVITIES.length) + ACTIVITIES.length) % ACTIVITIES.length];
        return (
          <Stack key={id} gap="xs">
            <Text variant="label">{title}</Text>
            <Text variant="description">{meta}</Text>
          </Stack>
        );
      })}
    </Stack>
  );
}

function TagStrip({ count = TAGS.length }: { count?: number }): React.JSX.Element {
  return (
    <Stack orientation="horizontal" gap="md" p="md" style={{ width: 'max-content' }}>
      {TAGS.slice(0, count).map((tag) => (
        <Box key={tag} bordered radius="md" px="md" py="sm"><Text variant="label">{tag}</Text></Box>
      ))}
    </Stack>
  );
}

function Frame({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <Box bordered radius="md" style={{ overflow: 'hidden', width: '100%' }}>{children}</Box>;
}

function Grid2({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '1.5rem', alignItems: 'start' }}>{children}</div>;
}

async function scrollToMiddle(viewport: HTMLElement, axis: 'vertical' | 'horizontal'): Promise<void> {
  const isVertical = axis === 'vertical';
  // A late web font changes the content height, which moves the middle; measure after it has loaded.
  await document.fonts.ready;
  const range = isVertical
    ? viewport.scrollHeight - viewport.clientHeight
    : viewport.scrollWidth - viewport.clientWidth;
  const target = Math.round(range / HALF);
  // Jump without animation and wait for the exact offset, so every capture starts from the same position.
  viewport.scrollTo(isVertical ? { top: target, behavior: 'instant' } : { left: target, behavior: 'instant' });
  await waitFor(() => expect(isVertical ? viewport.scrollTop : viewport.scrollLeft).toBe(target));
}

function viewportOf(root: HTMLElement): HTMLElement {
  const viewport = root.querySelector('[data-scroll-area="viewport"]');
  if (!(viewport instanceof HTMLElement)) throw new Error('The scroll area did not render.');
  return viewport;
}

function scrollbarOf(root: HTMLElement): HTMLElement | null {
  const scrollbar = root.querySelector(SCROLLBAR_SELECTOR);
  return scrollbar instanceof HTMLElement ? scrollbar : null;
}

async function waitForRest(root: HTMLElement, opacity: string): Promise<void> {
  await waitFor(() => {
    const scrollbar = scrollbarOf(root);
    if (!scrollbar) throw new Error('The scrollbar did not render.');
    if (scrollbar.hasAttribute('data-scrolling')) throw new Error('Still scrolling.');
    if (getComputedStyle(scrollbar).opacity !== opacity) throw new Error('Still transitioning.');
  }, { timeout: 3000 });
}

function nextFrame(): Promise<void> {
  return new Promise((done) => { requestAnimationFrame(() => { done(); }); });
}

function thumbBox(root: HTMLElement): string {
  const thumb = root.querySelector('[data-scroll-area="thumb"]');
  if (!(thumb instanceof HTMLElement)) throw new Error('The thumb did not render.');
  const { top, left, width, height } = thumb.getBoundingClientRect();
  return [top, left, width, height].join(',');
}

/**
 * The thumb is sized after layout and scroll events. Wait until its box holds still for two frames.
 * Base UI recomputes the thumb on a scroll or a resize of the viewport, not when the content changes, so call this
 * before changing the content: a `scrollTo` fires its scroll event a frame later, and a late event would size the
 * thumb for the new content in one run and the old content in another.
 */
async function waitForThumbSettled(root: HTMLElement): Promise<void> {
  let previous = '';
  let stable = 0;
  await waitFor(async () => {
    await nextFrame();
    const current = thumbBox(root);
    stable = current === previous ? stable + 1 : 0;
    previous = current;
    if (stable < STABLE_FRAMES) throw new Error('The thumb is still moving.');
  }, { timeout: 3000 });
}

function Anchored({ anchor }: { anchor: 'auto' | 'none' }): React.JSX.Element {
  const [prepended, setPrepended] = React.useState(0);
  return (
    <div data-testid={`anchor-${anchor}`}>
      <button type="button" hidden data-testid={`prepend-${anchor}`} onClick={() => setPrepended(PREPENDED_ROWS)} />
      <Frame>
        <ScrollAreaDemo maxHeight="sm" anchor={anchor} autoHide={false}>
          <ActivityList count={ANCHOR_ROWS + prepended} first={-prepended} />
        </ScrollAreaDemo>
      </Frame>
    </div>
  );
}

const meta = {
  title: 'Components/ScrollArea',
  component: ScrollArea.Root,
  tags: ['autodocs'],
  argTypes: {
    children: { table: { disable: true } },
    className: { table: { disable: true } },
    style: { table: { disable: true } },
    render: { table: { disable: true } },
    overflowEdgeThreshold: { table: { disable: true } },
    orientation: {
      control: 'inline-radio',
      options: ORIENTATIONS,
      description: 'The axis that scrolls.',
      table: { defaultValue: { summary: 'vertical' } },
    },
    autoHide: {
      control: 'boolean',
      description: 'Hides the scrollbar until the user scrolls or points at it. `false` keeps it visible.',
      table: { defaultValue: { summary: 'true' } },
    },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      // Runs each story's `play` on the docs page, so the areas are scrolled to the middle and show their thumbs.
      story: { autoplay: true },
      description: {
        component: [
          'A scrollable region with an overlay scrollbar that shows on hover or while scrolling.',
          'Use it to cap a list that grows inside a floating panel; use a plain overflow container when no custom',
          'scrollbar is needed. The viewport is keyboard focusable only while its content overflows.',
        ].join(' '),
      },
    },
  },
} satisfies Meta<typeof ScrollArea.Root>;

export default meta;

type Story = StoryObj<typeof meta>;
type DemoStory = StoryObj<typeof ScrollAreaDemo>;

export const Demo: DemoStory = {
  argTypes: {
      maxHeight: {
        control: 'inline-radio',
        options: MAX_HEIGHTS,
        description: 'Caps the viewport at a step of the overlay height scale. Unset leaves the height to the parent.',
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
    docs: { description: { story: 'A framed activity list capped by `maxHeight`; use the controls to change the cap, the axis and the auto-hide. Its hover check runs only under Vitest.' } },
  },
  args: { maxHeight: 'sm', orientation: 'vertical', scrollbar: 'auto', anchor: 'auto', autoHide: true },
  render: (args) => (
    <Frame>
      <ScrollAreaDemo {...args}>
        {args.orientation === 'horizontal' ? <TagStrip /> : <ActivityList />}
      </ScrollAreaDemo>
    </Frame>
  ),
  play: async ({ canvasElement, args }) => {
    const viewport = viewportOf(canvasElement);
    await scrollToMiddle(viewport, args.orientation === 'horizontal' ? 'horizontal' : 'vertical');
    const pointer = await browserPointer();
    if (!pointer) return;
    await waitFor(() => expect(scrollbarOf(canvasElement)).not.toBeNull());
    const scrollbar = scrollbarOf(canvasElement);
    if (!scrollbar) return;
    await pointer.hover(scrollbar);
    await waitFor(() => expect(getComputedStyle(scrollbar).opacity).toBe('1'));
  },
};

export const Orientations: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'The vertical area scrolls an activity list; the horizontal area scrolls a strip of filter tags.' } },
  },
  render: () => (
    <Grid2>
      <Captioned caption="vertical">
        <Frame><ScrollAreaDemo maxHeight="sm" autoHide={false}><ActivityList /></ScrollAreaDemo></Frame>
      </Captioned>
      <Captioned caption="horizontal">
        <Frame><ScrollAreaDemo orientation="horizontal" autoHide={false}><TagStrip /></ScrollAreaDemo></Frame>
      </Captioned>
    </Grid2>
  ),
  play: async ({ canvasElement }) => {
    const [vertical, horizontal] = Array.from(canvasElement.querySelectorAll<HTMLElement>('[data-scroll-area="viewport"]'));
    await scrollToMiddle(vertical, 'vertical');
    await scrollToMiddle(horizontal, 'horizontal');
  },
};

export const MaxHeights: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'Each step of the height cap, smallest first.' } },
  },
  render: () => (
    <Grid2>
      {MAX_HEIGHTS.map((maxHeight) => (
        <Captioned key={maxHeight} caption={maxHeight}>
          <Frame>
            <ScrollAreaDemo maxHeight={maxHeight} autoHide={false}><ActivityList count={40} /></ScrollAreaDemo>
          </Frame>
        </Captioned>
      ))}
    </Grid2>
  ),
  play: async ({ canvasElement }) => {
    for (const viewport of canvasElement.querySelectorAll<HTMLElement>('[data-scroll-area="viewport"]')) {
      await scrollToMiddle(viewport, 'vertical');
    }
  },
};

export const Scrollbars: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        story: 'The `auto` area draws a scrollbar, revealed here by a pointer that runs only under Vitest; the `hidden` area scrolls without one.',
      },
    },
  },
  render: () => (
    <Grid2>
      {SCROLLBARS.map((scrollbar) => (
        <div key={scrollbar} data-testid={`scrollbar-${scrollbar}`}>
          <Captioned caption={scrollbar}>
            <Frame><ScrollAreaDemo maxHeight="sm" scrollbar={scrollbar}><ActivityList /></ScrollAreaDemo></Frame>
          </Captioned>
        </div>
      ))}
    </Grid2>
  ),
  play: async ({ canvas }) => {
    const hiddenArea = canvas.getByTestId('scrollbar-hidden');
    const autoArea = canvas.getByTestId('scrollbar-auto');
    await scrollToMiddle(viewportOf(hiddenArea), 'vertical');
    await scrollToMiddle(viewportOf(autoArea), 'vertical');
    await expect(hiddenArea.querySelector(SCROLLBAR_SELECTOR)).toBeNull();
    // A real pointer is needed for :hover. Outside Vitest there is none, so the hover check is skipped.
    const pointer = await browserPointer();
    if (!pointer) return;
    await waitFor(() => expect(scrollbarOf(autoArea)).not.toBeNull());
    const scrollbar = scrollbarOf(autoArea);
    if (!scrollbar) throw new Error('The auto scrollbar did not render.');
    // Scrolling reveals the scrollbar too, so wait for it to settle hidden before hovering.
    await waitForRest(autoArea, '0');
    await pointer.hover(viewportOf(autoArea));
    await pointer.hover(scrollbar);
    await waitFor(() => expect(getComputedStyle(scrollbar).opacity).toBe('1'));
  },
};

export const AutoHide: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'With `autoHide` the scrollbar is hidden at rest; with `autoHide={false}` it stays visible.' } },
  },
  render: () => (
    <Grid2>
      {[true, false].map((autoHide) => (
        <div key={String(autoHide)} data-testid={`auto-hide-${autoHide}`}>
          <Captioned caption={`autoHide={${autoHide}}`}>
            <Frame><ScrollAreaDemo maxHeight="sm" autoHide={autoHide}><ActivityList /></ScrollAreaDemo></Frame>
          </Captioned>
        </div>
      ))}
    </Grid2>
  ),
  play: async ({ canvas }) => {
    const shown = canvas.getByTestId('auto-hide-true');
    const kept = canvas.getByTestId('auto-hide-false');
    await scrollToMiddle(viewportOf(shown), 'vertical');
    await scrollToMiddle(viewportOf(kept), 'vertical');
    await waitForRest(shown, '0');
    await waitForRest(kept, '1');
  },
};

export const Anchors: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        story: '`anchor="auto"` shifts the offset when rows are prepended above the viewport, and `anchor="none"` keeps it.',
      },
    },
  },
  render: () => (
    <Grid2>
      {ANCHORS.map((anchor) => (
        <Captioned key={anchor} caption={anchor}><Anchored anchor={anchor} /></Captioned>
      ))}
    </Grid2>
  ),
  play: async ({ canvas }) => {
    const auto = canvas.getByTestId('anchor-auto');
    const none = canvas.getByTestId('anchor-none');
    const autoViewport = viewportOf(auto);
    const noneViewport = viewportOf(none);
    await scrollToMiddle(autoViewport, 'vertical');
    await scrollToMiddle(noneViewport, 'vertical');
    const autoBefore = autoViewport.scrollTop;
    const noneBefore = noneViewport.scrollTop;
    // Let the scroll events of `scrollToMiddle` land before the rows change, so the thumb is sized once, from the
    // content the middle offset was measured on.
    await waitForThumbSettled(auto);
    await waitForThumbSettled(none);
    await userEvent.click(canvas.getByTestId('prepend-auto'));
    await userEvent.click(canvas.getByTestId('prepend-none'));
    await waitFor(() => expect(autoViewport.scrollTop).toBeGreaterThan(autoBefore));
    await expect(noneViewport.scrollTop).toBe(noneBefore);
    await waitForThumbSettled(auto);
    await waitForThumbSettled(none);
    // The offset must still hold after the thumb settles, or the capture would see a late shift.
    await expect(noneViewport.scrollTop).toBe(noneBefore);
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
  render: () => <Frame><ScrollAreaDemo maxHeight="sm" autoHide={false}><ActivityList /></ScrollAreaDemo></Frame>,
  play: async ({ canvasElement }) => {
    const pointer = await browserPointer();
    if (!pointer) return;
    const viewport = viewportOf(canvasElement);
    await waitFor(() => expect(viewport.tabIndex).toBe(0));
    await pointer.tab();
    await expect(viewport).toHaveFocus();
    await waitFor(() => expect(viewport.matches(':focus-visible')).toBe(true));
    // box-shadow transitions in, so wait for the halo to appear.
    await waitFor(() => expect(getComputedStyle(viewport).boxShadow).not.toBe('none'));
    await expect(getComputedStyle(viewport).outlineStyle).toBe('solid');
    await expect(getComputedStyle(viewport).outlineWidth).toBe('1px');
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
  render: () => <Frame><ScrollAreaDemo maxHeight="lg"><ActivityList count={3} /></ScrollAreaDemo></Frame>,
  play: async ({ canvasElement }) => {
    const viewport = viewportOf(canvasElement);
    await expect(viewport.tabIndex).toBeLessThan(0);
    const pointer = await browserPointer();
    if (!pointer) return;
    await pointer.tab();
    await expect(viewport).not.toHaveFocus();
  },
};
