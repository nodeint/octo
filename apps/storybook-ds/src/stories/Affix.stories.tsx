import type { Meta, StoryObj } from '@storybook/react-vite';
import { Affix } from '@workspace/ds/affix';
import { Button } from '@workspace/ds/button';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

import { hiddenBoxArgTypes } from '../support/argtypes';
import { browserPointer } from '../support/pointer';

const OFFSETS = ['inset', 'xs', 'sm', 'md', 'lg'] as const satisfies readonly Affix.Offset[];

const meta = {
  title: 'Components/Affix',
  component: Affix,
  tags: ['autodocs'],
  argTypes: {
    ...hiddenBoxArgTypes,
    placement: {
      control: 'inline-radio',
      options: ['top', 'center'],
      description: 'Where the element is kept. `top` pins it to the top edge of the scroll container; `center` keeps it in the middle of the visible part of its parent. Default `top`.',
    },
    offsetTop: {
      control: 'select',
      options: OFFSETS,
      description: 'Distance from the top edge of the container to the pinned element, as a named distance or CSS length. Default `lg`.',
    },
    target: { control: false, description: 'Returns the scroll container that offsets are measured from. Default: the nearest scrolling ancestor.' },
    disabled: { control: 'boolean', description: 'Never pins. Turning it on while pinned unpins the element.' },
    onChange: { control: false, description: 'Called once each time the element is pinned or released, with whether it is pinned.' },
    className: { table: { disable: true } },
    style: { table: { disable: true } },
    render: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component:
          'Keeps an element in view of its scroll container: with `top` it stays in the flow, then pins to the top edge once '
          + 'it would scroll away, with a placeholder that holds its place so nothing around it moves; with `center` it stays '
          + 'in the middle of the visible part of its parent. Use `Dock` for a surface that is always pinned to the viewport, '
          + 'and `Float` to anchor an element to a corner of its container.',
      },
    },
  },
} satisfies Meta<typeof Affix>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The correction runs a frame after focus, and frames are slow while other stories run in parallel. */
const FOCUS_TIMEOUT_MS = 5000;

const ROWS = Array.from({ length: 12 }, (_, index) => `Row ${index + 1}`);

/** A fixed-height scroll container with a title row, the affixed action and focusable rows below it. */
function Scroller({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <div
      role="region"
      aria-label="Scrolling frame"
      tabIndex={0}
      style={{ height: '14rem', overflow: 'auto', border: '1px solid var(--base-border)', padding: '1rem' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <Text>Users</Text>
        {children}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
        {ROWS.map((row) => <Button key={row} variant="outline">{row}</Button>)}
      </div>
    </div>
  );
}

function scrollerOf(canvasElement: HTMLElement): HTMLElement {
  const scroller = canvasElement.querySelector<HTMLElement>('[aria-label="Scrolling frame"]');
  if (!scroller) throw new Error('The scrolling frame is missing');
  return scroller;
}

export const Demo: Story = {
  args: { placement: 'top', offsetTop: 'lg', disabled: false },
  parameters: { docs: { description: { story: 'The action in the title row. Scroll the frame and it pins to the top edge; scroll back and it returns to its place. With `placement` set to `center` it stays in the middle of the visible part of a tall parent.' } } },
  render: (args) => (args.placement === 'center'
    ? <TallFrame><Affix {...args}><Button>Add user</Button></Affix></TallFrame>
    : <Scroller><Affix {...args}><Button>Add user</Button></Affix></Scroller>),
};

export const Pinned: Story = {
  parameters: { docs: { description: { story: 'The frame is scrolled, so the action is pinned at the offset below the top edge and casts a shadow.' } } },
  render: () => (
    <Scroller>
      <Affix><Button>Add user</Button></Affix>
    </Scroller>
  ),
  play: async ({ canvasElement }) => {
    scrollerOf(canvasElement).scrollTo({ top: 150 });
    await waitFor(() => expect(canvasElement.querySelector('[data-affixed]')).not.toBeNull());
  },
};

export const Disabled: Story = {
  parameters: { docs: { description: { story: 'A disabled affix never pins, however far the frame scrolls.' } } },
  render: () => (
    <Scroller>
      <Affix disabled><Button>Add user</Button></Affix>
    </Scroller>
  ),
  play: async ({ canvasElement }) => {
    scrollerOf(canvasElement).scrollTo({ top: 150 });
    await new Promise((resolve) => { requestAnimationFrame(() => { requestAnimationFrame(resolve); }); });
    await expect(canvasElement.querySelector('[data-affixed]')).toBeNull();
  },
};

const CENTER_TOLERANCE_PX = 2;
const CENTER_HALF = 2;
const SLIVER_PX = 10;
const EDGE_TOLERANCE_PX = 0.5;
const PARENT_PADDING = '20rem';

/** A scroll container with room around one tall, positioned parent that holds the centered element. */
function TallFrame({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <div
      role="region"
      aria-label="Scrolling frame"
      tabIndex={0}
      style={{ height: '14rem', overflow: 'auto', border: '1px solid var(--base-border)' }}
    >
      <div style={{ height: PARENT_PADDING }} />
      <div
        data-testid="parent"
        style={{ position: 'relative', height: '40rem', border: '12px dashed var(--base-border)' }}
      >
        <Text>The rows of a long table</Text>
        {children}
      </div>
      <div style={{ height: PARENT_PADDING }} />
    </div>
  );
}

export const Center: Story = {
  args: { placement: 'center' },
  parameters: {
    docs: {
      description: {
        story: '`center` keeps the element in the middle of the part of its parent that shows in the frame, and never moves it out of the parent. Scroll the frame to see it follow.',
      },
    },
  },
  render: (args) => (
    <TallFrame>
      <Affix {...args}><Button>In view</Button></Affix>
    </TallFrame>
  ),
  play: async ({ canvasElement, canvas }) => {
    const scroller = scrollerOf(canvasElement);
    const parent = canvas.getByTestId('parent');
    const content = pinnedOf(canvasElement);
    const frame = (): DOMRect => scroller.getBoundingClientRect();
    const rect = (): DOMRect => parent.getBoundingClientRect();
    const middle = (box: DOMRect): number => box.top + box.height / CENTER_HALF;

    // The parent starts out of view, so the element is at the middle of the parent.
    await expect(content).not.toHaveAttribute('data-affixed');
    scroller.scrollBy({ top: middle(rect()) - middle(frame()) });
    await waitFor(() => expect(content).toHaveAttribute('data-affixed'));
    await expect(Math.abs(middle(content.getBoundingClientRect()) - middle(frame()))).toBeLessThan(CENTER_TOLERANCE_PX);

    // A sliver of the parent at the bottom edge of the frame: the element stays in the parent, and the frame clips it.
    scroller.scrollBy({ top: rect().top - (frame().bottom - SLIVER_PX) });
    await waitFor(() => expect(content).toHaveAttribute('data-affix-local'));
    await expect(content).not.toHaveAttribute('data-affixed');
    await waitFor(async () => {
      await expect(content.getBoundingClientRect().top).toBeGreaterThanOrEqual(rect().top - EDGE_TOLERANCE_PX);
      await expect(content.getBoundingClientRect().top).toBeLessThan(frame().bottom);
    });

    // A sliver at the top edge.
    scroller.scrollBy({ top: rect().bottom - (frame().top + SLIVER_PX) });
    await waitFor(() => expect(content).toHaveAttribute('data-affix-local'));
    await waitFor(async () => {
      await expect(content.getBoundingClientRect().bottom).toBeLessThanOrEqual(rect().bottom + EDGE_TOLERANCE_PX);
      await expect(content.getBoundingClientRect().bottom).toBeGreaterThan(frame().top);
    });

    // Back in the middle of the frame, the state a reader sees in the screenshot.
    scroller.scrollBy({ top: middle(rect()) - middle(frame()) });
    await waitFor(() => expect(content).toHaveAttribute('data-affixed'));
  },
};

export const ReportsChanges: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: '`onChange` runs once each time the action is pinned or released, with whether it is pinned.' } } },
  args: { onChange: fn() },
  render: (args) => (
    <Scroller>
      <Affix onChange={args.onChange}><Button>Add user</Button></Affix>
    </Scroller>
  ),
  play: async ({ canvasElement, args }) => {
    const scroller = scrollerOf(canvasElement);
    scroller.scrollTo({ top: 150 });
    await waitFor(() => expect(args.onChange).toHaveBeenLastCalledWith(true));
    scroller.scrollTo({ top: 0 });
    await waitFor(() => expect(args.onChange).toHaveBeenLastCalledWith(false));
    // eslint-disable-next-line no-magic-numbers -- once to pin, once to release
    await expect(args.onChange).toHaveBeenCalledTimes(2);
  },
};

const PIN_SCROLL = 150;
const COVER_MARGIN_PX = 4;
const CLICK_INSET_PX = 2;
const HALF = 2;

function pinnedOf(canvasElement: HTMLElement): HTMLElement {
  const pinned = canvasElement.querySelector<HTMLElement>('[data-affix="content"]');
  if (!pinned) throw new Error('The affix content is missing');
  return pinned;
}

function placeholderOf(canvasElement: HTMLElement): HTMLElement {
  const placeholder = canvasElement.querySelector<HTMLElement>('[data-affix="root"]');
  if (!placeholder) throw new Error('The affix placeholder is missing');
  return placeholder;
}

async function pin(canvasElement: HTMLElement): Promise<HTMLElement> {
  const scroller = scrollerOf(canvasElement);
  scroller.scrollTo({ top: PIN_SCROLL });
  await waitFor(() => expect(pinnedOf(canvasElement)).toHaveAttribute('data-affixed'));
  return scroller;
}

/** A row that starts above the bottom edge of the pinned action and ends below it, so it is partly covered. */
function partlyCoveredRow(canvasElement: HTMLElement): HTMLElement {
  const {bottom} = pinnedOf(canvasElement).getBoundingClientRect();
  const row = [...scrollerOf(canvasElement).querySelectorAll<HTMLElement>('button')].find((button) => {
    const rect = button.getBoundingClientRect();
    return !pinnedOf(canvasElement).contains(button) && rect.top < bottom && rect.bottom > bottom + COVER_MARGIN_PX;
  });
  if (!row) throw new Error('No row is partly under the pinned action');
  return row;
}

async function frames(): Promise<void> {
  const nextFrame = async (): Promise<void> => new Promise((resolve) => {
    requestAnimationFrame(() => { resolve(); });
  });
  await nextFrame();
  await nextFrame();
  await nextFrame();
}

export const KeepsPlaceAndAlignment: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Pinning leaves the layout where it was, and a resize keeps the pinned action over its place.' } } },
  render: () => (
    <Scroller>
      <Affix><Button>Add user</Button></Affix>
    </Scroller>
  ),
  play: async ({ canvasElement }) => {
    const scroller = scrollerOf(canvasElement);
    const rowTop = (): number => {
      const row = scroller.querySelector('button:not([data-affix="content"] button)');
      if (!row) throw new Error('The first row is missing');
      return row.getBoundingClientRect().top + scroller.scrollTop;
    };
    const placeholderBefore = placeholderOf(canvasElement).getBoundingClientRect();
    const rowBefore = rowTop();
    await pin(canvasElement);
    const placeholderAfter = placeholderOf(canvasElement).getBoundingClientRect();
    await expect(placeholderAfter.height).toBe(placeholderBefore.height);
    await expect(placeholderAfter.width).toBe(placeholderBefore.width);
    await expect(rowTop()).toBe(rowBefore);

    scroller.style.width = '16rem';
    await waitFor(async () => {
      const placeholder = placeholderOf(canvasElement).getBoundingClientRect();
      const content = pinnedOf(canvasElement).getBoundingClientRect();
      await expect(Math.abs(content.left - placeholder.left)).toBeLessThan(1);
    });
    scroller.scrollTo({ top: 0 });
    await waitFor(() => expect(pinnedOf(canvasElement)).not.toHaveAttribute('data-affixed'));
    await expect(placeholderOf(canvasElement).getBoundingClientRect().top).toBe(placeholderBefore.top);
  },
};

export const ClearsCoveredControl: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'A control that is already in view under the pinned action scrolls clear of it on keyboard focus. The check runs only under Vitest.',
      },
    },
  },
  render: () => (
    <Scroller>
      <Affix><Button>Add user</Button></Affix>
    </Scroller>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await browserPointer();
    if (!pointer) return;
    const scroller = await pin(canvasElement);
    await pointer.keyboard('{Shift}');
    const row = partlyCoveredRow(canvasElement);
    const before = scroller.scrollTop;
    row.focus({ preventScroll: true });
    await waitFor(async () => {
      const { bottom } = pinnedOf(canvasElement).getBoundingClientRect();
      await expect(row.getBoundingClientRect().top).toBeGreaterThanOrEqual(bottom - 1);
    }, { timeout: FOCUS_TIMEOUT_MS });
    await expect(scroller.scrollTop).toBeLessThan(before);
    await expect(pinnedOf(canvasElement)).toHaveAttribute('data-affixed');
  },
};

export const IgnoresPointerFocus: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A pointer click on a partly covered control does not scroll. The check runs only under Vitest.' } } },
  render: () => (
    <Scroller>
      <Affix><Button>Add user</Button></Affix>
    </Scroller>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await browserPointer();
    if (!pointer) return;
    const scroller = await pin(canvasElement);
    const row = partlyCoveredRow(canvasElement);
    const rect = row.getBoundingClientRect();
    const before = scroller.scrollTop;
    await pointer.click(row, { position: { x: rect.width / HALF, y: rect.height - CLICK_INSET_PX } });
    await frames();
    await expect(document.activeElement).toBe(row);
    await expect(scroller.scrollTop).toBe(before);
  },
};

/** The action follows a new offset and a new target while pinned. */
function Changing({ onChange }: { onChange: (isAffixed: boolean) => void }): React.JSX.Element {
  const outerRef = React.useRef<HTMLDivElement>(null);
  const [offsetTop, setOffsetTop] = React.useState<Affix.Offset>('lg');
  const [isOuter, setIsOuter] = React.useState(false);
  const target = React.useMemo(() => (isOuter ? () => outerRef.current : undefined), [isOuter]);
  return (
    <div>
      <Button onClick={() => { setOffsetTop('xs'); }}>Small offset</Button>
      <Button onClick={() => { setIsOuter(true); }}>Outer target</Button>
      <div
        ref={outerRef}
        data-testid="outer"
        style={{ height: '20rem', overflow: 'auto', border: '1px solid var(--base-border)' }}
      >
        <Scroller>
          <Affix offsetTop={offsetTop} target={target} onChange={onChange}><Button>Add user</Button></Affix>
        </Scroller>
      </div>
    </div>
  );
}

export const FollowsOffsetAndTarget: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A new `offsetTop` or `target` re-measures a pinned action without a scroll.' } } },
  args: { onChange: fn() },
  render: (args) => <Changing onChange={args.onChange ?? fn()} />,
  play: async ({ canvasElement, canvas }) => {
    const inner = canvasElement.querySelector<HTMLElement>('[aria-label="Scrolling frame"]');
    const outer = canvas.getByTestId('outer');
    if (!inner) throw new Error('The scrolling frame is missing');
    const inset = (element: HTMLElement): string => element.style.getPropertyValue('--affix-inset-block-start');
    await pin(canvasElement);
    const lgTop = pinnedOf(canvasElement).getBoundingClientRect().top;
    const lgInset = inset(inner);
    await expect(lgInset).not.toBe('');

    await userEvent.click(canvas.getByRole('button', { name: 'Small offset' }));
    await waitFor(() => expect(pinnedOf(canvasElement).getBoundingClientRect().top).toBeLessThan(lgTop));
    await expect(parseFloat(inset(inner))).toBeLessThan(parseFloat(lgInset));

    await userEvent.click(canvas.getByRole('button', { name: 'Outer target' }));
    await waitFor(() => expect(inset(outer)).not.toBe(''));
    await expect(inset(inner)).toBe('');
  },
};
