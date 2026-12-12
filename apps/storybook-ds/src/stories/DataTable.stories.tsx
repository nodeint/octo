import type { Meta, StoryObj } from '@storybook/react-vite';
import { DataTable } from '@workspace/ds/data-table';
import * as React from 'react';

const INVOICES = [
  { id: 'INV001', status: 'Paid', method: 'Credit Card', amount: 250 },
  { id: 'INV002', status: 'Pending', method: 'PayPal', amount: 150 },
  { id: 'INV003', status: 'Unpaid', method: 'Bank Transfer', amount: 350 },
  { id: 'INV004', status: 'Paid', method: 'Credit Card', amount: 450 },
  { id: 'INV005', status: 'Paid', method: 'PayPal', amount: 550 },
] as const;

type Invoice = (typeof INVOICES)[number];

const SORT_VALUES = new Map<unknown, (invoice: Invoice) => number | string>([
  ['id', (invoice) => invoice.id],
  ['status', (invoice) => invoice.status],
  ['amount', (invoice) => invoice.amount],
]);

const END = { textAlign: 'end' } as const;
const MIN_COLUMN_WIDTH = 80;
const LOAD_MORE_DELAY = 800;
const PAGE_SIZE = 5;
const RTL_ROWS = 3;
const ID_DIGITS = 3;

const meta = {
  title: 'Components/DataTable',
  component: DataTable.Root,
  tags: ['autodocs'],
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        component:
          'An interactive table built on React Aria: keyboard navigation, row selection, column sorting and resizing, '
          + 'an empty state, load-more and row links. Use `Table` for a static list that needs none of that.',
      },
    },
  },
} satisfies Meta<typeof DataTable.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { 'aria-label': 'Recent invoices' },
  parameters: { docs: { description: { story: 'A static table: a header, rows and a total in the footer.' } } },
  render: (args) => (
    <DataTable.Root {...args}>
      <DataTable.Header>
        <DataTable.Column isRowHeader>Invoice</DataTable.Column>
        <DataTable.Column>Status</DataTable.Column>
        <DataTable.Column>Method</DataTable.Column>
        <DataTable.Column style={END}>Amount</DataTable.Column>
      </DataTable.Header>
      <DataTable.Body items={INVOICES}>
        {(invoice) => (
          <DataTable.Row id={invoice.id}>
            <DataTable.Cell>{invoice.id}</DataTable.Cell>
            <DataTable.Cell>{invoice.status}</DataTable.Cell>
            <DataTable.Cell>{invoice.method}</DataTable.Cell>
            <DataTable.Cell style={END}>{`$${invoice.amount}.00`}</DataTable.Cell>
          </DataTable.Row>
        )}
      </DataTable.Body>
      <DataTable.Footer>
        <DataTable.Row>
          <DataTable.Cell colSpan={3}>Total</DataTable.Cell>
          <DataTable.Cell style={END}>$1,750.00</DataTable.Cell>
        </DataTable.Row>
      </DataTable.Footer>
    </DataTable.Root>
  ),
};

export const Selecting: Story = {
  parameters: { docs: { description: { story: 'Multiple selection adds a check column with a select-all box in the header.' } } },
  render: function SelectionStory() {
    const [selected, setSelected] = React.useState<DataTable.Selection>(new Set(['INV002']));
    return (
      <DataTable.Root aria-label="Select invoices" selectionMode="multiple" selectedKeys={selected} onSelectionChange={setSelected}>
        <DataTable.Header>
          <DataTable.Column isRowHeader>Invoice</DataTable.Column>
          <DataTable.Column>Status</DataTable.Column>
          <DataTable.Column>Method</DataTable.Column>
        </DataTable.Header>
        <DataTable.Body items={INVOICES}>
          {(invoice) => (
            <DataTable.Row id={invoice.id}>
              <DataTable.Cell>{invoice.id}</DataTable.Cell>
              <DataTable.Cell>{invoice.status}</DataTable.Cell>
              <DataTable.Cell>{invoice.method}</DataTable.Cell>
            </DataTable.Row>
          )}
        </DataTable.Body>
      </DataTable.Root>
    );
  },
};

export const Sorting: Story = {
  parameters: { docs: { description: { story: 'A sortable column is a button that cycles the direction; the table sorts its own data.' } } },
  render: function SortingStory() {
    const [sort, setSort] = React.useState<DataTable.SortDescriptor>({ column: 'amount', direction: 'descending' });
    const rows = React.useMemo(() => {
      const read = SORT_VALUES.get(sort.column) ?? ((invoice: Invoice) => invoice.id);
      const sign = sort.direction === 'ascending' ? 1 : -1;
      return [...INVOICES].sort((first, second) => (read(first) < read(second) ? -sign : sign));
    }, [sort]);
    return (
      <DataTable.Root aria-label="Sortable invoices" sortDescriptor={sort} onSortChange={setSort}>
        <DataTable.Header>
          <DataTable.Column id="id" isRowHeader allowsSorting>Invoice</DataTable.Column>
          <DataTable.Column id="status" allowsSorting>Status</DataTable.Column>
          <DataTable.Column id="amount" allowsSorting>Amount</DataTable.Column>
        </DataTable.Header>
        <DataTable.Body items={rows}>
          {(invoice) => (
            <DataTable.Row id={invoice.id}>
              <DataTable.Cell>{invoice.id}</DataTable.Cell>
              <DataTable.Cell>{invoice.status}</DataTable.Cell>
              <DataTable.Cell>{`$${invoice.amount}.00`}</DataTable.Cell>
            </DataTable.Row>
          )}
        </DataTable.Body>
      </DataTable.Root>
    );
  },
};

export const Resizing: Story = {
  parameters: { docs: { description: { story: 'Drag the edge of a column, or focus it and use the arrow keys, to resize it.' } } },
  render: () => (
    <DataTable.Root aria-label="Resizable invoices">
      <DataTable.Header>
        <DataTable.Column isRowHeader allowsResizing minWidth={MIN_COLUMN_WIDTH}>Invoice</DataTable.Column>
        <DataTable.Column allowsResizing minWidth={MIN_COLUMN_WIDTH}>Status</DataTable.Column>
        <DataTable.Column minWidth={MIN_COLUMN_WIDTH}>Method</DataTable.Column>
      </DataTable.Header>
      <DataTable.Body items={INVOICES}>
        {(invoice) => (
          <DataTable.Row id={invoice.id}>
            <DataTable.Cell>{invoice.id}</DataTable.Cell>
            <DataTable.Cell>{invoice.status}</DataTable.Cell>
            <DataTable.Cell>{invoice.method}</DataTable.Cell>
          </DataTable.Row>
        )}
      </DataTable.Body>
    </DataTable.Root>
  ),
};

export const RowLinks: Story = {
  parameters: { docs: { description: { story: 'A row with `href` navigates when pressed; `onAction` runs a handler instead.' } } },
  render: () => (
    <DataTable.Root aria-label="Linked invoices" selectionMode="multiple" selectionBehavior="replace">
      <DataTable.Header>
        <DataTable.Column isRowHeader>Invoice</DataTable.Column>
        <DataTable.Column>Status</DataTable.Column>
      </DataTable.Header>
      <DataTable.Body items={INVOICES}>
        {(invoice) => (
          <DataTable.Row id={invoice.id} href={`#${invoice.id}`}>
            <DataTable.Cell>{invoice.id}</DataTable.Cell>
            <DataTable.Cell>{invoice.status}</DataTable.Cell>
          </DataTable.Row>
        )}
      </DataTable.Body>
    </DataTable.Root>
  ),
};

export const Empty: Story = {
  parameters: { docs: { description: { story: '`renderEmptyState` fills the body when there are no rows.' } } },
  render: () => (
    <DataTable.Root aria-label="No invoices">
      <DataTable.Header>
        <DataTable.Column isRowHeader>Invoice</DataTable.Column>
        <DataTable.Column>Status</DataTable.Column>
      </DataTable.Header>
      <DataTable.Body renderEmptyState={() => 'No invoices found.'}>{[]}</DataTable.Body>
    </DataTable.Root>
  ),
};

export const LoadMore: Story = {
  parameters: { docs: { description: { story: 'Scrolling to the end calls `onLoadMore`; a spinner shows while it loads.' } } },
  render: function LoadMoreStory() {
    const [count, setCount] = React.useState(PAGE_SIZE);
    const [isLoading, setIsLoading] = React.useState(false);
    const rows = Array.from({ length: count }, (_, index) => ({ id: `INV${String(index + 1).padStart(ID_DIGITS, '0')}` }));
    function loadMore(): void {
      setIsLoading(true);
      setTimeout(() => {
        setCount((current) => current + PAGE_SIZE);
        setIsLoading(false);
      }, LOAD_MORE_DELAY);
    }
    return (
      <div style={{ height: 220, overflow: 'auto' }}>
        <DataTable.Root aria-label="Infinite invoices">
          <DataTable.Header>
            <DataTable.Column isRowHeader>Invoice</DataTable.Column>
          </DataTable.Header>
          <DataTable.Body>
            {rows.map((row) => (
              <DataTable.Row key={row.id} id={row.id}>
                <DataTable.Cell>{row.id}</DataTable.Cell>
              </DataTable.Row>
            ))}
            <DataTable.LoadMore isLoading={isLoading} onLoadMore={loadMore} />
          </DataTable.Body>
        </DataTable.Root>
      </div>
    );
  },
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left container the columns, sort icon and resizer mirror.' } } },
  render: () => (
    <div dir="rtl">
      <DataTable.Root aria-label="الفواتير" selectionMode="multiple">
        <DataTable.Header>
          <DataTable.Column id="id" isRowHeader allowsSorting allowsResizing>الفاتورة</DataTable.Column>
          <DataTable.Column id="status">الحالة</DataTable.Column>
        </DataTable.Header>
        <DataTable.Body items={INVOICES.slice(0, RTL_ROWS)}>
          {(invoice) => (
            <DataTable.Row id={invoice.id}>
              <DataTable.Cell>{invoice.id}</DataTable.Cell>
              <DataTable.Cell>{invoice.status}</DataTable.Cell>
            </DataTable.Row>
          )}
        </DataTable.Body>
      </DataTable.Root>
    </div>
  ),
};
