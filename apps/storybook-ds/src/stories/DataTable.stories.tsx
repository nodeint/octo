import type { Meta, StoryObj } from '@storybook/react-vite';
import { createColumnHelper, useTable } from '@tanstack/react-table';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { DataTable, type DataTableFeatures, dataTableFeatures } from '@workspace/ds/data-table';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Empty as EmptyState } from '@workspace/ds/empty';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { lucideIconPack } from '@workspace/ds/icons/lucide';
import { List } from '@workspace/ds/list';
import { Skeleton } from '@workspace/ds/skeleton';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { renderToString } from 'react-dom/server';
import { expect, fireEvent, fn, screen, userEvent, waitFor } from 'storybook/test';

/* eslint-disable no-magic-numbers -- story data: amounts and counts are the content */
type Payment = {
  id: string
  email: string
  status: 'Pending' | 'Processing' | 'Success' | 'Failed'
  amount: number
};

const PAYMENTS: Payment[] = [
  { id: 'PAY001', email: 'ken99@example.com', status: 'Success', amount: 316 },
  { id: 'PAY002', email: 'abe45@example.com', status: 'Success', amount: 242 },
  { id: 'PAY003', email: 'monserrat44@example.com', status: 'Processing', amount: 837 },
  { id: 'PAY004', email: 'silas22@example.com', status: 'Pending', amount: 874 },
  { id: 'PAY005', email: 'carmella@example.com', status: 'Failed', amount: 721 },
  { id: 'PAY006', email: 'derek@example.com', status: 'Pending', amount: 129 },
  { id: 'PAY007', email: 'fiona@example.com', status: 'Success', amount: 465 },
  { id: 'PAY008', email: 'gustavo@example.com', status: 'Processing', amount: 58 },
  { id: 'PAY009', email: 'hana@example.com', status: 'Success', amount: 990 },
  { id: 'PAY010', email: 'ivan@example.com', status: 'Failed', amount: 204 },
  { id: 'PAY011', email: 'julia@example.com', status: 'Pending', amount: 613 },
  { id: 'PAY012', email: 'kofi@example.com', status: 'Success', amount: 377 },
];

const NO_PAYMENTS: Payment[] = [];

const columnHelper = createColumnHelper<DataTableFeatures, Payment>();

/** The columns of the payments table; `total` adds a footer under the amounts. */
function createColumns(total?: () => React.JSX.Element) {
  return columnHelper.columns([
    columnHelper.display({
      id: 'select',
      size: 48,
      enableResizing: false,
      header: ({ table }) => <DataTable.SelectAll table={table} />,
      cell: ({ row }) => <DataTable.SelectRow row={row} />,
      enableHiding: false,
    }),
    columnHelper.accessor('status', {
      size: 112,
      header: ({ column }) => <DataTable.ColumnHeader column={column} title="Status" />,
    }),
    columnHelper.accessor('email', {
      size: 196,
      header: ({ column }) => <DataTable.ColumnHeader column={column} title="Email" />,
    }),
    columnHelper.accessor('amount', {
      size: 96,
      footer: total,
      header: ({ column }) => (
        <Flex justify="flex-end"><DataTable.ColumnHeader column={column} title="Amount" /></Flex>
      ),
      cell: ({ getValue }) => <Text align="end" numeric render={<div />}>{`$${getValue().toFixed(2)}`}</Text>,
    }),
    columnHelper.display({
      id: 'actions',
      size: 56,
      enableResizing: false,
      cell: ({ row }) => (
        <Flex justify="flex-end">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger aria-label={`Actions for ${row.original.id}`} variant="ghost" size="sm" shape="icon">
              <Icon name="more-horizontal" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Positioner align="end">
                <DropdownMenu.Popup>
                  <DropdownMenu.Content>
                    <DropdownMenu.Item onClick={() => void navigator.clipboard.writeText(row.original.id)}>
                      <List.ItemTitle>Copy payment ID</List.ItemTitle>
                    </DropdownMenu.Item>
                    <DropdownMenu.Item variant="destructive">
                      <List.ItemTitle>Delete</List.ItemTitle>
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Popup>
              </DropdownMenu.Positioner>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </Flex>
      ),
      enableHiding: false,
    }),
  ]);
}

const COLUMNS = createColumns();

const COLUMNS_WITH_TOTAL = createColumns(() => {
  const total = PAYMENTS.reduce((sum, payment) => sum + payment.amount, 0);
  return <Text align="end" numeric render={<div />}>{`$${total.toFixed(2)}`}</Text>;
});

const COLUMN_LABELS = { status: 'Status', email: 'Email', amount: 'Amount' };

type PaymentsProps = {
  data?: Payment[]
  loading?: boolean
  gap?: DataTable.Root.Props<Payment>['gap']
  content?: DataTable.Content.Props
  columns?: typeof COLUMNS
  pinning?: { start: string[], end: string[] }
};

function Payments(props: PaymentsProps): React.JSX.Element {
  const { data = PAYMENTS, loading, gap, content, columns = COLUMNS, pinning } = props;
  const table = useTable({
    features: dataTableFeatures,
    columns,
    data,
    getRowId: (payment) => payment.id,
    initialState: { pagination: { pageIndex: 0, pageSize: 10 }, columnPinning: pinning },
  });
  return (
    <DataTable.Root table={table} loading={loading} gap={gap}>
      <Flex gap="sm" justify="space-between">
        <DataTable.Filter columnId="email" aria-label="Filter emails" placeholder="Filter emails..." width="md" />
        <DataTable.ViewOptions labels={COLUMN_LABELS} />
      </Flex>
      <DataTable.Content {...content} />
      <Text emphasis="subtle">
        {`${table.getFilteredSelectedRowModel().rows.length} of ${table.getFilteredRowModel().rows.length} row(s) selected.`}
      </Text>
      <DataTable.Pagination />
    </DataTable.Root>
  );
}

const GRID_COLUMNS = { base: 1, sm: 2 } as const;

function PaymentSkeleton(): React.JSX.Element {
  return (
    <Box bordered radius="md" p="md">
      <Skeleton size="sm" />
    </Box>
  );
}

type PaymentViewsProps = Pick<DataTable.Root.Props<Payment>, 'loading' | 'view' | 'defaultView' | 'onViewChange'> & {
  data?: Payment[]
  empty?: React.ReactNode
  switchProps?: DataTable.ViewSwitch.Props
};

/** The payments as a table or a grid, with the switch between the two. */
function PaymentViews({ data = PAYMENTS, empty, switchProps, ...props }: PaymentViewsProps): React.JSX.Element {
  const table = useTable({
    features: dataTableFeatures,
    columns: COLUMNS,
    data,
    getRowId: (payment) => payment.id,
    initialState: { pagination: { pageIndex: 0, pageSize: 10 } },
  });
  return (
    <DataTable.Root table={table} {...props}>
      <Flex gap="sm" justify="flex-end">
        <DataTable.ViewOptions labels={COLUMN_LABELS} />
        <DataTable.ViewSwitch {...switchProps} />
      </Flex>
      <DataTable.Content />
      <DataTable.Grid<Payment> columns={GRID_COLUMNS} gap="sm" skeleton={<PaymentSkeleton />} empty={empty}>
        {(row) => (
          <Box bordered radius="md" p="md" data-testid="payment-card">
            <Flex gap="sm" align="center">
              <DataTable.SelectRow row={row} />
              <Text>{row.original.email}</Text>
            </Flex>
          </Box>
        )}
      </DataTable.Grid>
      <DataTable.Pagination />
    </DataTable.Root>
  );
}

const meta = {
  title: 'Components/DataTable',
  component: DataTable.Root,
  tags: ['autodocs'],
  argTypes: {
    table: { table: { disable: true } },
    loading: { control: 'boolean', description: 'Placeholder rows, or the last rows dimmed under a spinner.' },
    view: { control: false, description: 'The view, when the parent controls it: `table` or `grid`, for every viewport or per breakpoint.' },
    defaultView: { control: false, description: 'The view to start in when the parent does not control it.' },
    onViewChange: { control: false, description: 'Called with the view that `DataTable.ViewSwitch` asks for.' },
    gap: { control: 'inline-radio', options: ['sm', 'md', 'lg'], description: 'The space between the parts.' },
  },
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        component:
          'A `Table` driven by a TanStack Table instance, with sorting, row selection, filtering, column visibility, '
          + 'pagination, a sticky header and footer, pinned columns and column resizing. Call `useTable` with `dataTableFeatures`, then compose `DataTable.Filter`, '
          + '`DataTable.ViewOptions`, `DataTable.Content` and `DataTable.Pagination` inside `DataTable.Root`. '
          + 'Add `DataTable.Grid` and `DataTable.ViewSwitch` to show the same rows as a grid of items. '
          + 'Use `Table` for rows that need none of this.',
      },
    },
  },
} satisfies Meta<typeof DataTable.Root>;

export default meta;

type Story = StoryObj<PaymentsProps>;

export const Demo: Story = {
  args: { gap: 'md', loading: false },
  parameters: { docs: { description: { story: 'Payments with every part: filter, column menu, selection, row actions and pages.' } } },
  render: (args) => <Payments {...args} />,
};

export const Empty: Story = {
  parameters: { docs: { description: { story: 'Without rows the header stays, the body shows the `empty` message of `DataTable.Content`, and the footer and pagination are hidden.' } } },
  render: () => <Payments data={NO_PAYMENTS} columns={COLUMNS_WITH_TOTAL} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('columnheader', { name: 'Email' })).toBeVisible();
    await expect(canvas.getByText('No results.')).toBeVisible();
    await expect(canvas.queryByRole('cell', { name: '$5826.00' })).toBeNull();
    await expect(canvas.queryByRole('button', { name: 'Next page' })).toBeNull();
  },
};

export const Loading: Story = {
  parameters: { docs: { description: { story: '`loading` without rows keeps the header, fills the body with placeholder rows and hides the pagination.' } } },
  render: () => <Payments loading data={NO_PAYMENTS} />,
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('columnheader', { name: 'Email' })).toBeVisible();
    await expect(canvasElement.querySelectorAll('[data-data-table="skeleton-row"]')).toHaveLength(10);
    await expect(canvas.queryByText('No results.')).toBeNull();
    await expect(canvas.queryByRole('button', { name: 'Next page' })).toBeNull();
  },
};

export const Refreshing: Story = {
  parameters: { docs: { description: { story: '`loading` with rows keeps them, dimmed and inert under a spinner, while sorting and paging stay available.' } } },
  render: () => <Payments loading />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status', { name: 'Loading' })).toBeVisible();
    await expect(canvas.getByText('ken99@example.com').closest('tbody')).toHaveAttribute('inert');
    await expect(canvas.getByRole('checkbox', { name: 'Select all rows on this page' })).toHaveAttribute('aria-disabled', 'true');
    await expect(canvas.getByRole('button', { name: 'Amount' })).toBeEnabled();
    await expect(canvas.getByRole('button', { name: 'Next page' })).toBeEnabled();
  },
};

const SPACER_STYLE = { height: '20rem' } as const;
const SLIVER_PX = 10;

type ScrollingPaymentsProps = {
  defaultView: 'table' | 'grid'
  loading: boolean
};

/** The payments in a short scroll frame, with room before and after them so that only a sliver can be in view. */
function ScrollingPayments({ defaultView, loading }: ScrollingPaymentsProps): React.JSX.Element {
  return (
    <div
      role="region"
      aria-label="Scrolling frame"
      tabIndex={0}
      style={{ height: '16rem', overflow: 'auto', border: '1px solid var(--base-border)' }}
    >
      <div style={SPACER_STYLE} />
      <PaymentViews loading={loading} defaultView={defaultView} />
      <div style={SPACER_STYLE} />
    </div>
  );
}

function getScrollingParts(spinner: HTMLElement, root: HTMLElement) {
  const scroller = root.querySelector('[aria-label="Scrolling frame"]');
  const rows = spinner.closest('[aria-busy]');
  if (!scroller || !rows) {
    throw new Error('The scrolling frame or the rows are missing');
  }
  return { scroller, spinner, rows };
}

/** The spinner stays inside the rows, and inside the frame too while enough of the rows is in view. */
async function expectSpinnerFollowsRows(
  { scroller, spinner, rows }: ReturnType<typeof getScrollingParts>
): Promise<void> {
  const rowsRect = (): DOMRect => rows.getBoundingClientRect();
  const isWithin = async (inner: DOMRect, outer: { top: number, bottom: number }) => {
    await expect(inner.top).toBeGreaterThanOrEqual(outer.top - 1);
    await expect(inner.bottom).toBeLessThanOrEqual(outer.bottom + 1);
  };

  scroller.scrollTo({ top: scroller.scrollHeight / 2 });
  await waitFor(async () => {
    const frame = scroller.getBoundingClientRect();
    const { top, bottom } = rowsRect();
    const visible = { top: Math.max(frame.top, top), bottom: Math.min(frame.bottom, bottom) };
    await isWithin(spinner.getBoundingClientRect(), visible);
  });

  // Only a sliver of the rows at the bottom of the frame: the spinner stays in the rows, so the frame clips it.
  scroller.scrollBy({ top: rowsRect().top - (scroller.getBoundingClientRect().bottom - SLIVER_PX) });
  await waitFor(async () => {
    await isWithin(spinner.getBoundingClientRect(), rowsRect());
    await expect(spinner.closest('[data-affix="content"]')).not.toHaveAttribute('data-affixed');
  });

  // Only a sliver at the top of the frame.
  scroller.scrollBy({ top: rowsRect().bottom - (scroller.getBoundingClientRect().top + SLIVER_PX) });
  await waitFor(async () => {
    await isWithin(spinner.getBoundingClientRect(), rowsRect());
    await expect(spinner.closest('[data-affix="content"]')).not.toHaveAttribute('data-affixed');
  });

  // Back in the middle, the state a reader sees in the screenshot.
  scroller.scrollTo({ top: scroller.scrollHeight / 2 });
  await waitFor(async () => {
    const frame = scroller.getBoundingClientRect();
    const box = spinner.getBoundingClientRect();
    await expect(box.top).toBeGreaterThanOrEqual(frame.top);
    await expect(box.bottom).toBeLessThanOrEqual(frame.bottom);
  });
}

export const RefreshingLongTable: Story = {
  parameters: { docs: { description: { story: 'On a table taller than its scroll area, the refreshing spinner stays in the visible part of the rows, and never leaves them.' } } },
  render: () => <ScrollingPayments defaultView="table" loading />,
  play: async ({ canvas, canvasElement }) => {
    await expectSpinnerFollowsRows(getScrollingParts(canvas.getByRole('status', { name: 'Loading' }), canvasElement));
  },
};

export const RefreshingLongGrid: Story = {
  parameters: { docs: { description: { story: 'In the grid view, the refreshing spinner also stays in the visible part of the items, and never leaves them.' } } },
  render: () => <ScrollingPayments defaultView="grid" loading />,
  play: async ({ canvas, canvasElement }) => {
    await expectSpinnerFollowsRows(getScrollingParts(canvas.getByRole('status', { name: 'Loading' }), canvasElement));
  },
};

export const GridRefreshing: Story = {
  parameters: { docs: { description: { story: 'In the grid view, `loading` with rows keeps the items, dimmed and inert under a spinner, while paging stays available.' } } },
  render: () => <PaymentViews loading defaultView="grid" />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status', { name: 'Loading' })).toBeVisible();
    await expect(canvas.getByText('ken99@example.com').closest('[data-data-table="grid"]')).toHaveAttribute('inert');
    await expect(canvas.getByRole('button', { name: 'Next page' })).toBeEnabled();
  },
};

export const GridLoading: Story = {
  parameters: { docs: { description: { story: 'In the grid view, `loading` without rows repeats the `skeleton` item in the columns of the grid.' } } },
  render: () => <PaymentViews loading defaultView="grid" data={NO_PAYMENTS} />,
  play: async ({ canvas, canvasElement }) => {
    const placeholder = canvasElement.querySelector('[data-data-table="grid-placeholder"]');
    await expect(placeholder?.children).toHaveLength(10);
    await expect(placeholder).toHaveAttribute('aria-hidden', 'true');
    await expect(canvas.queryByText('No results.')).toBeNull();
    await expect(canvas.queryByRole('button', { name: 'Next page' })).toBeNull();
  },
};

export const GridEmpty: Story = {
  parameters: { docs: { description: { story: 'Without rows, `DataTable.Grid` shows its `empty` message in place of the grid.' } } },
  render: () => <PaymentViews defaultView="grid" data={NO_PAYMENTS} />,
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByText('No results.')).toBeVisible();
    await expect(canvasElement.querySelector('[data-data-table="grid"]')).toBeNull();
    await expect(canvas.queryByRole('button', { name: 'Next page' })).toBeNull();
  },
};

export const GridCustomEmpty: Story = {
  parameters: { docs: { description: { story: 'Content passed as `empty` replaces the default message of `DataTable.Grid`, with no wrapper of its own.' } } },
  render: () => (
    <PaymentViews
      defaultView="grid"
      data={NO_PAYMENTS}
      empty={(
        <EmptyState.Root width="full" data-testid="custom-empty">
          <EmptyState.Header>
            <EmptyState.Title>No payments yet</EmptyState.Title>
            <EmptyState.Description>Payments appear here once a customer pays.</EmptyState.Description>
          </EmptyState.Header>
        </EmptyState.Root>
      )}
    />
  ),
  play: async ({ canvas, canvasElement }) => {
    const empty = canvas.getByTestId('custom-empty');
    await expect(empty).toBeVisible();
    await expect(empty).toHaveTextContent('No payments yet');
    await expect(empty.parentElement).toHaveAttribute('data-data-table', 'root');
    await expect(canvas.queryByText('No results.')).toBeNull();
    await expect(canvasElement.querySelector('[data-data-table="grid"]')).toBeNull();
  },
};

export const GridView: Story = {
  parameters: { docs: { description: { story: '`DataTable.Grid` renders one item per row of the page, and `DataTable.ViewSwitch` changes between it and the table.' } } },
  render: () => <PaymentViews defaultView="grid" />,
  play: async ({ canvas }) => {
    const items = canvas.getAllByTestId('payment-card');
    await expect(items).toHaveLength(10);
    await expect(items[0]).toHaveTextContent('ken99@example.com');
    await expect(items[9]).toHaveTextContent('ivan@example.com');
    await expect(canvas.queryByRole('table')).toBeNull();
  },
};

function ResponsivePaymentViews(): React.JSX.Element {
  const [view, setView] = React.useState<DataTable.View>('table');
  return <PaymentViews view={{ base: 'grid', sm: view }} onViewChange={setView} />;
}

/** The view and the number of switches a client render shows. */
function getRenderedViews(root: Element) {
  return {
    table: root.querySelector('[data-data-table="content"]') !== null,
    grid: root.querySelector('[data-data-table="grid"]') !== null,
    switches: root.querySelectorAll('[data-data-table="view-switch"]').length,
  };
}

export const ResponsiveView: Story = {
  parameters: { docs: { description: { story: 'A `view` per breakpoint, here the grid below 40rem and the chosen view from there up, with a viewport-resizing check that runs only under Vitest.' } } },
  render: () => <ResponsivePaymentViews />,
  play: async ({ canvas, canvasElement }) => {
    // `vitest/browser` throws outside Vitest.
    if (import.meta.env.MODE !== 'test') return;
    const { page } = await import('vitest/browser');
    const { innerWidth, innerHeight } = window;
    try {
      for (const { width: viewportWidth, view } of [
        { width: 390, view: 'grid' },
        { width: 800, view: 'table' },
        { width: 1280, view: 'table' },
        { width: 390, view: 'grid' },
        // Ends wide: the presses below wait for the table, or they would land on the pressed grid toggle.
        { width: 1280, view: 'table' },
      ]) {
        await page.viewport(viewportWidth, innerHeight);
        await waitFor(() => expect(getRenderedViews(canvasElement))
          .toEqual({ table: view === 'table', grid: view === 'grid', switches: 1 }));
      }
      // The switch reports a plain view, which the parent puts back under `sm`.
      await userEvent.click(await canvas.findByRole('button', { name: 'Grid view' }));
      await waitFor(() => expect(getRenderedViews(canvasElement)).toEqual({ table: false, grid: true, switches: 1 }));
      await expect(canvas.getByRole('button', { name: 'Grid view' })).toHaveFocus();
      await userEvent.click(canvas.getByRole('button', { name: 'Table view' }));
      await waitFor(() => expect(getRenderedViews(canvasElement)).toEqual({ table: true, grid: false, switches: 1 }));
    } finally {
      await page.viewport(innerWidth, innerHeight);
    }
  },
};

export const StickyHeaderAndFooter: Story = {
  parameters: { docs: { description: { story: '`maxHeight` scrolls the rows, while `stickyHeader` and `stickyFooter` keep the titles and the total in view.' } } },
  render: () => <Payments columns={COLUMNS_WITH_TOTAL} content={{ maxHeight: 'lg', stickyHeader: true, stickyFooter: true }} />,
  play: async ({ canvas }) => {
    const frame = canvas.getByRole('table').parentElement;
    if (frame === null) {
      throw new Error('The table has no frame');
    }
    const header = canvas.getByRole('columnheader', { name: 'Email' });
    const total = canvas.getByRole('cell', { name: '$5826.00' });
    frame.scrollTop = frame.scrollHeight / 4;
    await expect(frame.scrollTop).toBeGreaterThan(0);
    await expect(header.getBoundingClientRect().top).toBeCloseTo(frame.getBoundingClientRect().top, -1);
    await expect(total.getBoundingClientRect().bottom).toBeCloseTo(frame.getBoundingClientRect().bottom, -1);
  },
};

export const PinnedColumns: Story = {
  parameters: { docs: { description: { story: 'Columns in the `columnPinning` state stay at the start or end, divided by a line, while the others scroll.' } } },
  render: () => (
    <Payments
      columns={COLUMNS_WITH_TOTAL}
      pinning={{ start: ['select', 'status'], end: ['actions'] }}
      content={{ width: '3xl', maxHeight: 'lg', stickyHeader: true, stickyFooter: true }}
    />
  ),
  play: async ({ canvas }) => {
    const frame = canvas.getByRole('table').parentElement;
    if (frame === null) {
      throw new Error('The table has no frame');
    }
    const select = canvas.getByRole('columnheader', { name: 'Select all rows on this page' });
    const status = canvas.getByRole('columnheader', { name: 'Status' });
    const email = canvas.getByRole('columnheader', { name: 'Email' });
    const [action] = canvas.getAllByRole('button', { name: /^Actions for/u });
    const emailLeft = email.getBoundingClientRect().left;
    const actionLeft = action.getBoundingClientRect().left;
    frame.scrollLeft = 48;
    await expect(frame.scrollLeft).toBeGreaterThan(0);
    await expect(email.getBoundingClientRect().left).toBeLessThan(emailLeft);
    await expect(action.getBoundingClientRect().left).toBeCloseTo(actionLeft, -1);
    await expect(select.getBoundingClientRect().left).toBeCloseTo(frame.getBoundingClientRect().left, -1);
    await expect(status.getBoundingClientRect().left).toBeCloseTo(select.getBoundingClientRect().right, -1);
    await expect(status.querySelector('[data-separator]')).not.toBeNull();
    await expect(select.querySelector('[data-separator]')).toBeNull();
  },
};

/** Drags a resize handle sideways by `distance` pixels with mouse pointer events. */
async function drag(handle: HTMLElement, distance: number) {
  const { left } = handle.getBoundingClientRect();
  const pointer = { pointerId: 1, button: 0 };
  await fireEvent.pointerDown(handle, { ...pointer, clientX: left });
  await fireEvent.pointerMove(handle, { ...pointer, clientX: left + distance });
  await fireEvent.pointerUp(handle, { ...pointer, clientX: left + distance });
}

const width = (element: Element) => element.getBoundingClientRect().width;

export const ResizableColumns: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Drag the handle of a header, or focus it and press the arrow keys, to resize a column; a double click '
          + 'restores its `size`.',
      },
    },
  },
  render: () => <Payments />,
  play: async ({ canvas }) => {
    const status = canvas.getByRole('columnheader', { name: 'Status' });
    const email = canvas.getByRole('columnheader', { name: 'Email' });
    const [cell] = canvas.getAllByRole('cell', { name: 'ken99@example.com' });

    await expect(canvas.queryByRole('separator', { name: 'Resize select column' })).toBeNull();
    await drag(canvas.getByRole('separator', { name: 'Resize status column' }), 40);
    await expect(width(status)).toBeCloseTo(152, 0);
    await expect(email.getBoundingClientRect().left).toBeCloseTo(status.getBoundingClientRect().right, 0);
    await expect(cell.getBoundingClientRect().left).toBeCloseTo(email.getBoundingClientRect().left, 0);

    await userEvent.dblClick(canvas.getByRole('separator', { name: 'Resize status column' }));
    await expect(width(status)).toBeCloseTo(112, 0);

    canvas.getByRole('separator', { name: 'Resize email column' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(width(email)).toBeCloseTo(212, 0);
  },
};

export const ResizableEndPinnedColumn: Story = {
  parameters: {
    docs: { description: { story: 'A column pinned to the end has the handle on its start edge and stays on the edge of the frame.' } },
  },
  render: () => <Payments pinning={{ start: ['select', 'status'], end: ['amount', 'actions'] }} />,
  play: async ({ canvas }) => {
    const frame = canvas.getByRole('table').parentElement;
    if (frame === null) {
      throw new Error('The table has no frame');
    }
    const amount = canvas.getByRole('columnheader', { name: 'Amount' });
    // Dragging toward the start widens it.
    await drag(canvas.getByRole('separator', { name: 'Resize amount column' }), -30);
    await expect(width(amount)).toBeCloseTo(126, 0);
    await expect(canvas.getByRole('columnheader', { name: '' }).getBoundingClientRect().right)
      .toBeCloseTo(frame.getBoundingClientRect().right, -1);
  },
};

export const SortFromHeader: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The header menu sorts the column and marks the header cell.' } } },
  render: () => <Payments />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Amount' }));
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Ascending' }));
    await expect(canvas.getByRole('columnheader', { name: 'Amount' })).toHaveAttribute('aria-sort', 'ascending');
    await expect(canvas.getAllByRole('row')[1]).toHaveTextContent('gustavo@example.com');
  },
};

export const FilterAndSelect: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Typing filters the rows, and the header box selects the rows left.' } } },
  render: () => <Payments />,
  play: async ({ canvas }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Filter emails' }), 'ken');
    await expect(canvas.getAllByRole('row')).toHaveLength(2);
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Select all rows on this page' }));
    await expect(canvas.getByRole('checkbox', { name: 'Select row' })).toBeChecked();
    await expect(canvas.getByText('1 of 1 row(s) selected.')).toBeVisible();
  },
};

export const NarrowPagination: Story = {
  tags: ['!autodocs'],
  parameters: {
    storyWidth: 'md',
    docs: { description: { story: 'In a narrow table the pagination drops the page size and shortens the range.' } },
  },
  render: () => <Payments />,
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByText('1-10 of 12')).toBeVisible());
    await expect(canvas.getByText('Showing 1-10 of 12')).not.toBeVisible();
    await expect(canvas.queryByRole('button', { name: 'Items per page' })).toBeNull();
  },
};

export const PagesAndColumns: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The controls move between pages, and the column menu hides a column.' } } },
  render: () => <Payments />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Next page' }));
    await expect(canvas.getByText('Showing 11-12 of 12')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'View' }));
    await userEvent.click(await screen.findByRole('menuitemcheckbox', { name: 'Status' }));
    await expect(canvas.queryByRole('columnheader', { name: 'Status' })).toBeNull();
    await userEvent.keyboard('{Escape}');
  },
};

export const UncontrolledView: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Without a `view` prop, the root starts in `defaultView` and the switch moves it to the other view and back.' } } },
  render: () => <PaymentViews defaultView="grid" />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByTestId('payment-card')).toHaveLength(10);
    await expect(canvas.queryByRole('table')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Table view' }));
    await expect(canvas.getByRole('table')).toBeVisible();
    await expect(canvas.queryByTestId('payment-card')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Grid view' }));
    await expect(canvas.getAllByTestId('payment-card')).toHaveLength(10);
    await expect(canvas.queryByRole('table')).toBeNull();
  },
};

type ViewChangeArgs = {
  onViewChange: (view: DataTable.View) => void
};

function ControlledPaymentViews({ onViewChange }: ViewChangeArgs): React.JSX.Element {
  const [view, setView] = React.useState<DataTable.View>('table');
  return (
    <Stack gap="md">
      <PaymentViews view={view} onViewChange={onViewChange} />
      <Box>
        <Button size="sm" variant="outline" onClick={() => setView('grid')}>Set the view prop to grid</Button>
      </Box>
    </Stack>
  );
}

export const ControlledView: StoryObj<ViewChangeArgs> = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'With a `view` prop, the switch only calls `onViewChange`, and the view changes when the parent changes the prop.' } } },
  args: { onViewChange: fn() },
  render: (args) => <ControlledPaymentViews {...args} />,
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Grid view' }));
    await expect(args.onViewChange).toHaveBeenCalledWith('grid');
    await expect(canvas.getByRole('table')).toBeVisible();
    await expect(canvas.queryByTestId('payment-card')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Set the view prop to grid' }));
    await expect(canvas.getAllByTestId('payment-card')).toHaveLength(10);
    await expect(canvas.queryByRole('table')).toBeNull();
  },
};

export const ViewsShareState: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Both views read one table: a selection made in one shows in the other, both page, and the column menu shows only with the table.' } } },
  render: () => <PaymentViews />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'View' })).toBeVisible();
    await userEvent.click(canvas.getAllByRole('checkbox', { name: 'Select row' })[0]);

    await userEvent.click(canvas.getByRole('button', { name: 'Grid view' }));
    await expect(canvas.queryByRole('table')).toBeNull();
    await expect(canvas.queryByRole('button', { name: 'View' })).toBeNull();
    const [first, second] = canvas.getAllByRole('checkbox', { name: 'Select row' });
    await expect(first).toBeChecked();
    await expect(second).not.toBeChecked();
    await userEvent.click(second);

    await userEvent.click(canvas.getByRole('button', { name: 'Next page' }));
    await expect(canvas.getAllByTestId('payment-card')).toHaveLength(2);
    await userEvent.click(canvas.getByRole('button', { name: 'Table view' }));
    await expect(canvas.getByText('Showing 11-12 of 12')).toBeVisible();
    await expect(canvas.getByText('julia@example.com')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Previous page' }));
    await expect(canvas.getAllByRole('checkbox', { name: 'Select row' })[1]).toBeChecked();
  },
};

export const ActiveToggleControlled: StoryObj<ViewChangeArgs> = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Pressing the toggle of the controlled view keeps the view and calls no `onViewChange`.' } } },
  args: { onViewChange: fn() },
  render: (args) => <PaymentViews view="grid" onViewChange={args.onViewChange} />,
  play: async ({ canvas, args }) => {
    const toggle = canvas.getByRole('button', { name: 'Grid view' });
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getAllByTestId('payment-card')).toHaveLength(10);
    await expect(args.onViewChange).toHaveBeenCalledTimes(0);
  },
};

export const ActiveToggleUncontrolled: StoryObj<ViewChangeArgs> = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Pressing the toggle of the uncontrolled view keeps the view and calls no `onViewChange`.' } } },
  args: { onViewChange: fn() },
  render: (args) => <PaymentViews defaultView="grid" onViewChange={args.onViewChange} />,
  play: async ({ canvas, args }) => {
    const toggle = canvas.getByRole('button', { name: 'Grid view' });
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getAllByTestId('payment-card')).toHaveLength(10);
    await expect(args.onViewChange).toHaveBeenCalledTimes(0);
  },
};

/** The column template and gaps a grid element is laid out with. */
function getGridLayout(grid: Element) {
  const { gridTemplateColumns, columnGap, rowGap } = getComputedStyle(grid);
  return { gridTemplateColumns, columnGap, rowGap };
}

export const GridLayoutParity: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The placeholders and the items share their columns and gap on each side of a column breakpoint. The check resizes the viewport, so it runs only under Vitest.' } } },
  render: () => (
    <Stack gap="lg">
      <PaymentViews loading defaultView="grid" data={NO_PAYMENTS} />
      <PaymentViews defaultView="grid" />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    // `vitest/browser` throws outside Vitest.
    if (import.meta.env.MODE !== 'test') return;
    const { page } = await import('vitest/browser');
    const placeholder = canvasElement.querySelector('[data-data-table="grid-placeholder"]');
    const items = canvasElement.querySelector('[data-data-table="grid"]');
    if (placeholder === null || items === null) {
      throw new Error('The story needs a placeholder grid and an items grid');
    }
    const { innerWidth, innerHeight } = window;
    try {
      // The grid goes from one column to two at 40rem.
      for (const { width: viewportWidth, columns } of [{ width: 390, columns: 1 }, { width: 900, columns: 2 }]) {
        await page.viewport(viewportWidth, innerHeight);
        await waitFor(() => expect(getGridLayout(items).gridTemplateColumns.split(' ')).toHaveLength(columns));
        await expect(getGridLayout(placeholder)).toEqual(getGridLayout(items));
      }
    } finally {
      await page.viewport(innerWidth, innerHeight);
    }
  },
};

// Row ids that equal the indexes of the placeholders, rendered with the same element as the placeholders.
const INDEX_ID_PAYMENTS = PAYMENTS.slice(0, 2).map((payment, index) => ({ ...payment, id: String(index) }));

function ReloadingPaymentGrid(): React.JSX.Element {
  const [data, setData] = React.useState(NO_PAYMENTS);
  const [isLoading, setLoading] = React.useState(true);
  const table = useTable({
    features: dataTableFeatures,
    columns: COLUMNS,
    data,
    getRowId: (payment) => payment.id,
    initialState: { pagination: { pageIndex: 0, pageSize: 2 } },
  });
  const loadRows = () => {
    setData(INDEX_ID_PAYMENTS);
    setLoading(false);
  };
  return (
    <DataTable.Root table={table} loading={isLoading} defaultView="grid">
      <Flex gap="sm">
        <Button size="sm" variant="outline" onClick={loadRows}>Load the rows</Button>
        <Button size="sm" variant="outline" onClick={() => setLoading(!isLoading)}>Toggle loading</Button>
      </Flex>
      <DataTable.Grid<Payment>
        columns={GRID_COLUMNS}
        gap="sm"
        skeleton={<Box bordered radius="md" p="md" data-testid="grid-cell"><Skeleton size="sm" /></Box>}
      >
        {(row) => (
          <Box bordered radius="md" p="md" data-testid="grid-cell"><Text>{row.original.email}</Text></Box>
        )}
      </DataTable.Grid>
    </DataTable.Root>
  );
}

export const GridRowsReplacePlaceholders: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Loaded items mount fresh in place of the placeholders, even when a row id equals a placeholder index, and stay mounted through a refresh.' } } },
  render: () => <ReloadingPaymentGrid />,
  play: async ({ canvas }) => {
    const placeholders = canvas.getAllByTestId('grid-cell');
    await expect(placeholders).toHaveLength(2);

    await userEvent.click(canvas.getByRole('button', { name: 'Load the rows' }));
    const items = canvas.getAllByTestId('grid-cell');
    await expect(items[0]).toHaveTextContent('ken99@example.com');
    await expect(placeholders.map((placeholder) => placeholder.isConnected)).toEqual([false, false]);
    await expect(items.map((item) => placeholders.includes(item))).toEqual([false, false]);

    const toggle = canvas.getByRole('button', { name: 'Toggle loading' });
    await userEvent.click(toggle);
    await expect(canvas.getByRole('status', { name: 'Loading' })).toBeVisible();
    await expect(items.map((item) => item.isConnected)).toEqual([true, true]);
    await userEvent.click(toggle);
    await expect(canvas.queryByRole('status', { name: 'Loading' })).toBeNull();
    await expect(items.map((item) => item.isConnected)).toEqual([true, true]);
  },
};

const ALTERNATING_VIEW = { base: 'grid', sm: 'table', lg: 'grid' } as const;

/** The markup a server sends for the element. It renders outside the story, so it brings its own icon pack. */
function renderServerMarkup(element: React.ReactElement): string {
  return renderToString(<Icon.Provider pack={lucideIconPack}>{element}</Icon.Provider>);
}

/** Switches whose caller sets an inline `display` and puts an `id` on the element, in each form of `render`. */
const CUSTOM_SWITCHES: readonly DataTable.ViewSwitch.Props[] = [
  { style: { display: 'grid' }, render: <Stack id="payment-view" orientation="horizontal" /> },
  { style: { display: 'grid' }, render: (props) => <div {...props} id="payment-view" /> },
];

/** The ids and the computed `display` of the visible switches of server-rendered views. */
function getPaintedSwitches(root: Element) {
  return {
    ids: Array.from(root.querySelectorAll('[id="payment-view"]')).length,
    displays: Array.from(root.querySelectorAll('[data-data-table="view-switch"]'))
      .filter((element) => element.checkVisibility())
      .map((element) => getComputedStyle(element).display),
  };
}

function renderViewsWithSwitch(switchProps: DataTable.ViewSwitch.Props = {}): HTMLElement {
  const root = document.createElement('div');
  root.innerHTML = renderServerMarkup(<PaymentViews view={ALTERNATING_VIEW} switchProps={switchProps} />);
  return root;
}

/** What CSS leaves visible of server-rendered views, and what the visible switches report as pressed. */
function getPaintedViews(root: Element) {
  const isShown = (selector: string) =>
    Array.from(root.querySelectorAll(selector)).some((element) => element.checkVisibility());
  const switches = Array.from(root.querySelectorAll('[data-data-table="view-switch"]'))
    .filter((element) => element.checkVisibility());
  return {
    table: isShown('[data-data-table="content"]'),
    grid: isShown('[data-data-table="grid"]'),
    empty: isShown('[data-testid="server-empty"]'),
    columnMenu: isShown('[data-data-table="view-options"]'),
    pressed: switches.map((element) => Array.from(
      element.querySelectorAll('button[aria-pressed="true"][data-pressed]'),
      (toggle) => toggle.getAttribute('aria-label')
    )),
  };
}

export const ResponsiveViewBeforeHydration: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Unhydrated server markup shows the view of the viewport and one switch pressing it, with or without rows and with a caller-styled switch or custom `render`, in a viewport-resizing check that runs only under Vitest.' } } },
  render: () => <PaymentViews view={ALTERNATING_VIEW} />,
  play: async ({ canvasElement }) => {
    // `vitest/browser` throws outside Vitest.
    if (import.meta.env.MODE !== 'test') return;
    const { page } = await import('vitest/browser');
    const document = canvasElement.ownerDocument;
    const withRows = renderViewsWithSwitch();
    const withoutRows = document.createElement('div');
    withoutRows.innerHTML = renderServerMarkup(
      <PaymentViews view={ALTERNATING_VIEW} data={NO_PAYMENTS} empty={<Text data-testid="server-empty">No payments</Text>} />
    );

    const customized = CUSTOM_SWITCHES.map((switchProps) => renderViewsWithSwitch(switchProps));

    const ids = Array.from(withRows.querySelectorAll('[id]'), (element) => element.id);
    await expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);

    const { innerWidth, innerHeight } = window;
    canvasElement.append(withRows, withoutRows, ...customized);
    try {
      for (const { width: viewportWidth, view, label } of [
        { width: 390, view: 'grid', label: 'Grid view' },
        { width: 800, view: 'table', label: 'Table view' },
        { width: 1280, view: 'grid', label: 'Grid view' },
      ]) {
        const isTable = view === 'table';
        await page.viewport(viewportWidth, innerHeight);
        await waitFor(() => expect(getPaintedViews(withRows)).toEqual({
          table: isTable, grid: !isTable, empty: false, columnMenu: isTable, pressed: [[label]],
        }));
        await expect(getPaintedViews(withoutRows)).toEqual({
          table: isTable, grid: false, empty: !isTable, columnMenu: isTable, pressed: [[label]],
        });
        await expect(customized.map(getPaintedSwitches)).toEqual([
          { ids: 1, displays: ['grid'] },
          { ids: 1, displays: ['grid'] },
        ]);
      }
    } finally {
      for (const root of [withRows, withoutRows, ...customized]) root.remove();
      await page.viewport(innerWidth, innerHeight);
    }
  },
};

function EndingRefresh(): React.JSX.Element {
  const [isLoading, setLoading] = React.useState(true);
  return (
    <Stack gap="sm">
      <Button size="sm" variant="outline" onClick={() => setLoading(false)}>Finish refresh</Button>
      <ScrollingPayments defaultView="table" loading={isLoading} />
    </Stack>
  );
}

export const RefreshEndsAndRowsRespond: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The spinner layer ignores the pointer, and once the refresh ends the spinner is gone and a row can be selected.' } } },
  render: () => <EndingRefresh />,
  play: async ({ canvas }) => {
    const spinner = canvas.getByRole('status', { name: 'Loading' });
    await expect(getComputedStyle(spinner.closest('[data-affix="root"]') ?? spinner).pointerEvents).toBe('none');
    await userEvent.click(canvas.getByRole('button', { name: 'Finish refresh' }));
    await expect(canvas.queryByRole('status', { name: 'Loading' })).toBeNull();
    const [, firstRow] = canvas.getAllByRole('checkbox');
    await userEvent.click(firstRow);
    await expect(firstRow).toBeChecked();
  },
};
