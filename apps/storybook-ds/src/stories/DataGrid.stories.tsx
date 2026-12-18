/* eslint-disable no-magic-numbers -- story data: counts are the content */
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useTable } from '@tanstack/react-table';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { DataGrid } from '@workspace/ds/data-grid';
import { DataTable, dataTableFeatures } from '@workspace/ds/data-table';
import { Empty as EmptyState } from '@workspace/ds/empty';
import { Flex } from '@workspace/ds/flex';
import { Skeleton } from '@workspace/ds/skeleton';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { expect, userEvent, waitFor } from 'storybook/test';

import { COLUMNS, GRID_COLUMNS, NO_PAYMENTS, type Payment, PAYMENTS,PaymentSkeleton } from '../support/payments';
import { expectSpinnerFollowsRows, getScrollingParts, ScrollingFrame } from '../support/scrolling-frame';

type PaymentGridProps = {
  data?: Payment[]
  empty?: React.ReactNode
  loading?: boolean
  gap?: DataGrid.Root.Props<Payment>['gap']
};

/** The payments as a grid of cards with their pagination. */
function PaymentGrid({ data = PAYMENTS, empty, loading, gap }: PaymentGridProps): React.JSX.Element {
  const table = useTable({
    features: dataTableFeatures,
    columns: COLUMNS,
    data,
    getRowId: (payment) => payment.id,
    initialState: { pagination: { pageIndex: 0, pageSize: 10 } },
  });
  return (
    <DataGrid.Root table={table} loading={loading} gap={gap}>
      <DataGrid.Content<Payment> columns={GRID_COLUMNS} gap="sm" skeleton={<PaymentSkeleton />} empty={empty}>
        {(row) => (
          <Box bordered radius="md" p="md" data-testid="payment-card">
            <Flex gap="sm" align="center">
              <DataTable.SelectRow row={row} />
              <Text>{row.original.email}</Text>
            </Flex>
          </Box>
        )}
      </DataGrid.Content>
      <DataGrid.Pagination />
    </DataGrid.Root>
  );
}

const meta = {
  title: 'Components/DataGrid',
  component: DataGrid.Root,
  tags: ['autodocs'],
  argTypes: {
    table: { table: { disable: true } },
    loading: { control: 'boolean', description: 'Placeholder items, or the last items dimmed under a spinner.' },
    gap: { control: 'inline-radio', options: ['sm', 'md', 'lg'], description: 'The space between the parts.' },
  },
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        component:
          'The rows of a TanStack Table instance as a grid of items, with the filter and pagination of `DataTable`. '
          + 'Call `useTable` with `dataTableFeatures`, then render `DataGrid.Content` and `DataGrid.Pagination` inside '
          + '`DataGrid.Root`, which is `DataTable.Root`. Render `DataGrid.Content` in place of `DataTable.Content` to '
          + 'switch one table between a table and a grid; the page owns which of the two. '
          + 'Use `Grid` for items that need no table state.',
      },
    },
  },
} satisfies Meta<typeof DataGrid.Root>;

export default meta;

type Story = StoryObj<PaymentGridProps>;

export const Demo: Story = {
  args: { loading: false, gap: 'md' },
  parameters: { docs: { description: { story: '`DataGrid.Content` renders one item per row of the page, in place of the table.' } } },
  render: (args) => <PaymentGrid {...args} />,
  play: async ({ canvas }) => {
    const items = canvas.getAllByTestId('payment-card');
    await expect(items).toHaveLength(10);
    await expect(items[0]).toHaveTextContent('ken99@example.com');
    await expect(items[9]).toHaveTextContent('ivan@example.com');
    await expect(canvas.queryByRole('table')).toBeNull();
  },
};

export const Loading: Story = {
  parameters: { docs: { description: { story: '`loading` without rows repeats the `skeleton` item in the columns of the grid.' } } },
  render: () => <PaymentGrid loading data={NO_PAYMENTS} />,
  play: async ({ canvas, canvasElement }) => {
    const placeholder = canvasElement.querySelector('[data-data-grid="placeholder"]');
    await expect(placeholder?.children).toHaveLength(10);
    await expect(placeholder).toHaveAttribute('aria-hidden', 'true');
    await expect(canvas.queryByText('No results.')).toBeNull();
    await expect(canvas.queryByRole('button', { name: 'Next page' })).toBeNull();
  },
};

export const Refreshing: Story = {
  parameters: { docs: { description: { story: '`loading` with rows keeps the items, dimmed and inert under a spinner, while paging stays available.' } } },
  render: () => <PaymentGrid loading />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status', { name: 'Loading' })).toBeVisible();
    await expect(canvas.getByText('ken99@example.com').closest('[data-data-grid="content"]')).toHaveAttribute('inert');
    await expect(canvas.getByRole('button', { name: 'Next page' })).toBeEnabled();
  },
};

export const Empty: Story = {
  parameters: { docs: { description: { story: 'Without rows, `DataGrid.Content` shows its `empty` message in place of the grid.' } } },
  render: () => <PaymentGrid data={NO_PAYMENTS} />,
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByText('No results.')).toBeVisible();
    await expect(canvasElement.querySelector('[data-data-grid="content"]')).toBeNull();
    await expect(canvas.queryByRole('button', { name: 'Next page' })).toBeNull();
  },
};

export const CustomEmpty: Story = {
  parameters: { docs: { description: { story: 'Content passed as `empty` replaces the default message of `DataGrid.Content`, with no wrapper of its own.' } } },
  render: () => (
    <PaymentGrid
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
    await expect(canvasElement.querySelector('[data-data-grid="content"]')).toBeNull();
  },
};

export const RefreshingLong: Story = {
  parameters: { docs: { description: { story: 'The refreshing spinner also stays in the visible part of the items, and never leaves them.' } } },
  render: () => <ScrollingFrame><PaymentGrid loading /></ScrollingFrame>,
  play: async ({ canvas, canvasElement }) => {
    await expectSpinnerFollowsRows(getScrollingParts(canvas.getByRole('status', { name: 'Loading' }), canvasElement));
  },
};

/** The column template and gaps a grid element is laid out with. */
function getGridLayout(grid: Element) {
  const { gridTemplateColumns, columnGap, rowGap } = getComputedStyle(grid);
  return { gridTemplateColumns, columnGap, rowGap };
}

export const LayoutParity: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'The placeholders and the items share their columns and gap on each side of a column breakpoint. The check resizes the viewport, so it runs only under Vitest.' } } },
  render: () => (
    <Stack gap="lg">
      <PaymentGrid loading data={NO_PAYMENTS} />
      <PaymentGrid />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    // `vitest/browser` throws outside Vitest.
    if (import.meta.env.MODE !== 'test') return;
    const { page } = await import('vitest/browser');
    const placeholder = canvasElement.querySelector('[data-data-grid="placeholder"]');
    const items = canvasElement.querySelector('[data-data-grid="content"]');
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
    <DataGrid.Root table={table} loading={isLoading}>
      <Flex gap="sm">
        <Button size="sm" variant="outline" onClick={loadRows}>Load the rows</Button>
        <Button size="sm" variant="outline" onClick={() => setLoading(!isLoading)}>Toggle loading</Button>
      </Flex>
      <DataGrid.Content<Payment>
        columns={GRID_COLUMNS}
        gap="sm"
        skeleton={<Box bordered radius="md" p="md" data-testid="grid-cell"><Skeleton size="sm" /></Box>}
      >
        {(row) => (
          <Box bordered radius="md" p="md" data-testid="grid-cell"><Text>{row.original.email}</Text></Box>
        )}
      </DataGrid.Content>
    </DataGrid.Root>
  );
}

export const RowsReplacePlaceholders: Story = {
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
