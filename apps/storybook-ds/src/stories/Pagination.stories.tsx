import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Pagination } from '@workspace/ds/pagination';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { useState } from 'react';
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test';

import { Host, hostOf, nextFrames, requireElement, resizeOnce } from '../support/overflow';

/* eslint-disable no-magic-numbers -- story data: page numbers, sizes and counts are the content */
const WIDE_WIDTH = 580;
const MEDIUM_WIDTH = 420;
const NARROW_WIDTH = 320;
const CONTROLS_ONLY_WIDTH = 250;

const WIDE_ROW = ['Showing 11-20 of 42', 'separator', 'page-size', 'controls'];
const MEDIUM_ROW = ['Showing 11-20 of 42', 'controls'];
const NARROW_ROW = ['11-20 of 42', 'controls'];
const CONTROLS_ONLY_ROW = ['controls'];

/** A bar on page 2, so every page control is enabled, in a host whose width the `play` functions set. */
function Bar({ width, info }: { width: number, info?: React.ReactNode }): React.JSX.Element {
  const [page, setPage] = useState(2);
  const [perPage, setPerPage] = useState(10);
  return (
    <Host width={width}>
      <Pagination.Root page={page} setPage={setPage} perPage={perPage} totalCount={42}>
        {info ?? <Pagination.Info />}
        <Pagination.Separator />
        <Pagination.PageSize value={perPage} onChange={setPerPage} />
        <Pagination.Controls />
      </Pagination.Root>
    </Host>
  );
}

/** The bar as the users cards view composes it, inside a page with the padding of the admin shell. */
function CardsViewPage(): React.JSX.Element {
  const [page, setPage] = useState(2);
  const [perPage, setPerPage] = useState(10);
  return (
    <Host width={WIDE_WIDTH}>
      <Box data-testid="page" p="lg">
        <Stack gap="md">
          <Box bordered p="md"><Text>User cards</Text></Box>
          <Pagination.Root page={page} setPage={setPage} perPage={perPage} totalCount={42}>
            <Pagination.Info />
            <Pagination.Separator />
            <Pagination.PageSize value={perPage} options={[10, 20, 50]} onChange={setPerPage} />
            <Pagination.Controls />
          </Pagination.Root>
        </Stack>
      </Box>
    </Host>
  );
}

/** The parts in the row, in order: the text of `Info`, and the name of every other part. */
function rowOf(canvasElement: HTMLElement): string[] {
  return [...canvasElement.querySelectorAll<HTMLElement>('[data-pagination="root"] > :not([data-collapsed])')]
    .map((part) => (part.dataset.pagination === 'info' ? part.textContent : part.dataset.pagination ?? ''));
}

async function untilRow(canvasElement: HTMLElement, row: readonly string[]): Promise<void> {
  await waitFor(() => expect(rowOf(canvasElement)).toEqual(row));
}

/** `Controls` ends where the row ends, and the row does not overflow. */
async function expectControlsAtEnd(canvasElement: HTMLElement): Promise<void> {
  const row = requireElement(canvasElement, '[data-pagination="root"]').getBoundingClientRect();
  const controls = requireElement(canvasElement, '[data-pagination="controls"]').getBoundingClientRect();
  await expect(controls.right).toBeCloseTo(row.right, 0);
  await expect(controls.left).toBeGreaterThanOrEqual(row.left);
}

async function expectRowAt(canvasElement: HTMLElement, width: number, row: readonly string[]): Promise<void> {
  await resizeOnce(canvasElement, width);
  await untilRow(canvasElement, row);
  await expectControlsAtEnd(canvasElement);
}

/** What is in the row at each width, visited in order, each in the first frame that can see it. */
async function rowsAtWidths(canvasElement: HTMLElement, widths: readonly number[]): Promise<Record<number, string>> {
  const rows: Record<number, string> = {};
  for (const width of widths) {
    await resizeOnce(canvasElement, width);
    rows[width] = rowOf(canvasElement).join(' | ');
  }
  return rows;
}

async function expectRestoreAtTheSameWidths(canvasElement: HTMLElement): Promise<void> {
  await untilRow(canvasElement, WIDE_ROW);
  const widening = [250, 270, 280, 300, 320, 340, 360, 380, 420, 460, 500, 510, 530, 560, 580];
  const left = await rowsAtWidths(canvasElement, [...widening].reverse());
  await expect(left).toMatchObject({
    [WIDE_WIDTH]: WIDE_ROW.join(' | '),
    [MEDIUM_WIDTH]: MEDIUM_ROW.join(' | '),
    [NARROW_WIDTH]: NARROW_ROW.join(' | '),
    [CONTROLS_ONLY_WIDTH]: CONTROLS_ONLY_ROW.join(' | '),
  });
  await expect(await rowsAtWidths(canvasElement, widening)).toEqual(left);
}

/**
 * The cards view at the three widths of the bar, then on a 360 px phone page, where the padding of the page leaves the
 * bar less than the 360 px.
 */
async function expectCardsViewRows(canvasElement: HTMLElement): Promise<void> {
  const style = getComputedStyle(requireElement(canvasElement, '[data-testid="page"]'));
  const inset = Number.parseFloat(style.paddingLeft) + Number.parseFloat(style.paddingRight);
  await expect(inset).toBeGreaterThan(0);
  await expectRowAt(canvasElement, WIDE_WIDTH + inset, WIDE_ROW);
  await expectRowAt(canvasElement, MEDIUM_WIDTH + inset, MEDIUM_ROW);
  await expectRowAt(canvasElement, NARROW_WIDTH + inset, NARROW_ROW);
  await expectRowAt(canvasElement, 360, NARROW_ROW);
  const host = hostOf(canvasElement);
  await expect(host.scrollWidth).toBe(host.clientWidth);
}

function pageSizeTrigger(canvasElement: HTMLElement): HTMLElement {
  return requireElement(canvasElement, '[data-pagination="page-size"] button');
}

function firstPageButton(canvasElement: HTMLElement): HTMLElement {
  return requireElement(canvasElement, '[aria-label="First page"]');
}

async function openPageSize(canvasElement: HTMLElement): Promise<void> {
  await untilRow(canvasElement, WIDE_ROW);
  await userEvent.click(pageSizeTrigger(canvasElement));
  const listbox = await screen.findByRole('listbox');
  await waitFor(() => expect(listbox.contains(document.activeElement)).toBe(true));
}

/** After a close the user started: the part is still in the row, and focus is back on its trigger and stays there. */
async function expectFocusBackOnPageSize(canvasElement: HTMLElement): Promise<void> {
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
  await waitFor(() => expect(document.activeElement).toBe(pageSizeTrigger(canvasElement)));
  await nextFrames(5);
  await expect(document.activeElement).toBe(pageSizeTrigger(canvasElement));
  await expect(rowOf(canvasElement)).toEqual(WIDE_ROW);
}

const meta = {
  title: 'Components/Pagination',
  component: Pagination.Root,
  tags: ['autodocs'],
  args: { setPage: fn() },
  argTypes: {
    page: { control: 'number', description: 'The current page, starting at 1.' },
    setPage: { table: { disable: true } },
    perPage: { control: 'number', description: 'Items per page.' },
    totalCount: { control: 'number', description: 'Items across all pages.' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A bar for paging through a list: the range on screen, a page size choice, and first, previous, next and last page controls. Compose `Pagination.Info`, `Pagination.Separator`, `Pagination.PageSize` and `Pagination.Controls` inside `Pagination.Root`, in a host whose width does not depend on its content. When the bar is too narrow, the page size leaves first, then the range shortens, then it leaves. Use `Table` for the rows themselves.',
      },
    },
  },
} satisfies Meta<typeof Pagination.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { page: 1, perPage: 10, totalCount: 42 },
  parameters: { storyWidth: 'lg', docs: { description: { story: 'The default bar. The page and the page size are held by the caller.' } } },
  render: function Render(args) {
    const [page, setPage] = useState(args.page);
    const [perPage, setPerPage] = useState(args.perPage);
    return (
      <Pagination.Root {...args} page={page} setPage={setPage} perPage={perPage}>
        <Pagination.Info />
        <Pagination.Separator />
        <Pagination.PageSize
          value={perPage}
          onChange={(size) => {
            setPerPage(size);
            setPage(1);
          }}
        />
        <Pagination.Controls />
      </Pagination.Root>
    );
  },
};

export const CustomPageSizeOptions: Story = {
  args: { page: 1, perPage: 10, totalCount: 42 },
  parameters: { storyWidth: 'lg', docs: { description: { story: '`options` sets the sizes the select offers.' } } },
  render: function Render(args) {
    const [page, setPage] = useState(args.page);
    const [perPage, setPerPage] = useState(args.perPage);
    return (
      <Pagination.Root {...args} page={page} setPage={setPage} perPage={perPage}>
        <Pagination.Info />
        <Pagination.Separator />
        <Pagination.PageSize
          value={perPage}
          onChange={(size) => {
            setPerPage(size);
            setPage(1);
          }}
          options={[10, 20, 50]}
        />
        <Pagination.Controls />
      </Pagination.Root>
    );
  },
};

export const MiddlePage: Story = {
  args: { page: 5, perPage: 10, totalCount: 200 },
  parameters: { storyWidth: 'lg', docs: { description: { story: 'On a middle page every control is enabled.' } } },
  render: Demo.render,
};

export const LastPage: Story = {
  args: { page: 20, perPage: 10, totalCount: 195 },
  parameters: { storyWidth: 'lg', docs: { description: { story: 'On the last page, next and last are disabled and the range ends at the total.' } } },
  render: Demo.render,
};

export const Empty: Story = {
  args: { page: 1, perPage: 10, totalCount: 0 },
  parameters: { storyWidth: 'lg', docs: { description: { story: 'With no items the range reads 0 and every page control is disabled.' } } },
  render: Demo.render,
};

export const NextPageMovesRange: Story = {
  tags: ['!autodocs'],
  args: { page: 1, perPage: 10, totalCount: 200 },
  parameters: { storyWidth: 'lg', docs: { description: { story: 'Pressing next moves to page 2 and updates the range.' } } },
  render: Demo.render,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    await userEvent.click(canvas.getByRole('button', { name: 'Next page' }));
    await expect(canvas.getByText('Showing 11-20 of 200')).toBeVisible();
  },
};

export const TypingAPageJumps: Story = {
  tags: ['!autodocs'],
  args: { page: 1, perPage: 10, totalCount: 200 },
  parameters: { storyWidth: 'lg', docs: { description: { story: 'Typing a page number in the input and pressing Enter goes to that page, clamped to the last page.' } } },
  render: Demo.render,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: /Page/ });
    await userEvent.clear(input);
    await userEvent.type(input, '99{Enter}');
    await expect(canvas.getByText('Showing 191-200 of 200')).toBeVisible();
  },
};

const BAR_ARGS = { page: 2, perPage: 10, totalCount: 42 };

export const WideRow: Story = {
  tags: ['!autodocs'],
  args: BAR_ARGS,
  parameters: { docs: { description: { story: 'With room for every part, the row shows the range, the separator, the page size and the controls at its end.' } } },
  render: () => <Bar width={WIDE_WIDTH} />,
  play: async ({ canvasElement }) => {
    await untilRow(canvasElement, WIDE_ROW);
    await expectControlsAtEnd(canvasElement);
  },
};

export const MediumRow: Story = {
  tags: ['!autodocs'],
  args: BAR_ARGS,
  parameters: { docs: { description: { story: 'The page size and its separator leave the row together, with no menu button.' } } },
  render: () => <Bar width={MEDIUM_WIDTH} />,
  play: async ({ canvas, canvasElement }) => {
    await untilRow(canvasElement, MEDIUM_ROW);
    await expectControlsAtEnd(canvasElement);
    await expect(canvas.queryByRole('button', { name: 'Items per page' })).toBeNull();
    await expect(canvasElement.querySelector('[data-overflow="trigger"]')).toBeNull();
  },
};

export const NarrowRow: Story = {
  tags: ['!autodocs'],
  args: BAR_ARGS,
  parameters: { docs: { description: { story: 'Without room for the whole sentence, the range drops `Showing`.' } } },
  render: () => <Bar width={NARROW_WIDTH} />,
  play: async ({ canvasElement }) => {
    await untilRow(canvasElement, NARROW_ROW);
    await expectControlsAtEnd(canvasElement);
  },
};

export const ControlsOnlyRow: Story = {
  tags: ['!autodocs'],
  args: BAR_ARGS,
  parameters: { docs: { description: { story: 'When even the short range does not fit, it leaves and the controls stay inside the row.' } } },
  render: () => <Bar width={CONTROLS_ONLY_WIDTH} />,
  play: async ({ canvasElement }) => {
    await untilRow(canvasElement, CONTROLS_ONLY_ROW);
    await expectControlsAtEnd(canvasElement);
  },
};

export const CustomInfoCollapses: Story = {
  tags: ['!autodocs'],
  args: BAR_ARGS,
  parameters: { docs: { description: { story: 'A custom range with `collapsed` shows that content when its own does not fit.' } } },
  render: () => <Bar width={NARROW_WIDTH} info={<Pagination.Info collapsed="42 users">Showing all 42 users</Pagination.Info>} />,
  play: async ({ canvasElement }) => {
    await untilRow(canvasElement, ['42 users', 'controls']);
  },
};

export const CustomInfoHides: Story = {
  tags: ['!autodocs'],
  args: BAR_ARGS,
  parameters: { docs: { description: { story: 'A custom range without `collapsed` has no short form, so it goes from shown to hidden.' } } },
  render: () => <Bar width={MEDIUM_WIDTH} info={<Pagination.Info>Showing all 42 users</Pagination.Info>} />,
  play: async ({ canvasElement }) => {
    await untilRow(canvasElement, ['Showing all 42 users', 'controls']);
    await expect(canvasElement.querySelector('[data-overflow-form]')).toBeNull();
    await resizeOnce(canvasElement, CONTROLS_ONLY_WIDTH);
    await untilRow(canvasElement, CONTROLS_ONLY_ROW);
  },
};

export const FocusLeavesPageSize: Story = {
  tags: ['!autodocs'],
  args: BAR_ARGS,
  parameters: { docs: { description: { story: 'When the focused page size leaves the row, focus moves to the first enabled page control.' } } },
  render: () => <Bar width={WIDE_WIDTH} />,
  play: async ({ canvasElement }) => {
    await untilRow(canvasElement, WIDE_ROW);
    pageSizeTrigger(canvasElement).focus();
    await resizeOnce(canvasElement, MEDIUM_WIDTH);
    await untilRow(canvasElement, MEDIUM_ROW);
    await waitFor(() => expect(document.activeElement).toBe(firstPageButton(canvasElement)));
  },
};

export const OpenPageSizeClosesOnNarrowing: Story = {
  tags: ['!autodocs'],
  args: BAR_ARGS,
  parameters: { docs: { description: { story: 'When the page size leaves the row with its list open, the list closes and focus moves to the first enabled page control.' } } },
  render: () => <Bar width={WIDE_WIDTH} />,
  play: async ({ canvasElement }) => {
    await openPageSize(canvasElement);
    await resizeOnce(canvasElement, MEDIUM_WIDTH);
    await untilRow(canvasElement, MEDIUM_ROW);
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
    await expect(requireElement(canvasElement, '[data-pagination="page-size"]')).toHaveAttribute('inert');
    await waitFor(() => expect(document.activeElement).toBe(firstPageButton(canvasElement)));
  },
};

export const EscapeReturnsFocusToPageSize: Story = {
  tags: ['!autodocs'],
  args: BAR_ARGS,
  parameters: { docs: { description: { story: 'Closing the list with Escape while the page size is in the row returns focus to its trigger.' } } },
  render: () => <Bar width={WIDE_WIDTH} />,
  play: async ({ canvasElement }) => {
    await openPageSize(canvasElement);
    await userEvent.keyboard('{Escape}');
    await expectFocusBackOnPageSize(canvasElement);
  },
};

export const ChoosingReturnsFocusToPageSize: Story = {
  tags: ['!autodocs'],
  args: BAR_ARGS,
  parameters: { docs: { description: { story: 'Choosing the current size closes the list and returns focus to the trigger of the page size.' } } },
  render: () => <Bar width={WIDE_WIDTH} />,
  play: async ({ canvasElement }) => {
    await openPageSize(canvasElement);
    await waitFor(() => expect(screen.getByRole('option', { name: '10' })).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await expectFocusBackOnPageSize(canvasElement);
  },
};

export const RestoresAtTheSameWidths: Story = {
  tags: ['!autodocs'],
  args: BAR_ARGS,
  parameters: { docs: { description: { story: 'Widening the bar step by step brings each part back at the width where it left.' } } },
  render: () => <Bar width={WIDE_WIDTH} />,
  play: async ({ canvasElement }) => {
    await expectRestoreAtTheSameWidths(canvasElement);
  },
};

export const UsersCardsView: Story = {
  tags: ['!autodocs'],
  args: BAR_ARGS,
  parameters: { docs: { description: { story: 'Under a list of cards in a vertical stack, the bar collapses by the width the padded page leaves it, down to a 360 px phone.' } } },
  render: () => <CardsViewPage />,
  play: async ({ canvasElement }) => {
    await expectCardsViewRows(canvasElement);
  },
};
