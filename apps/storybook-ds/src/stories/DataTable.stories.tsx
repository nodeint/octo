import type { Meta, StoryObj } from '@storybook/react-vite';
import { createColumnHelper, useTable } from '@tanstack/react-table';
import { DataTable, type DataTableFeatures, dataTableFeatures } from '@workspace/ds/data-table';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { Text } from '@workspace/ds/text';
import { expect, fireEvent, screen, userEvent, waitFor } from 'storybook/test';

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

const meta = {
  title: 'Components/DataTable',
  component: DataTable.Root,
  tags: ['autodocs'],
  argTypes: {
    table: { table: { disable: true } },
    loading: { control: 'boolean', description: 'Placeholder rows, or the last rows dimmed under a spinner.' },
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
