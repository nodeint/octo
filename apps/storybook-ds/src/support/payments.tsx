/* eslint-disable no-magic-numbers -- story data: amounts and counts are the content */
import { createColumnHelper } from '@tanstack/react-table';
import { Box } from '@workspace/ds/box';
import { DataTable, type DataTableFeatures } from '@workspace/ds/data-table';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { Skeleton } from '@workspace/ds/skeleton';
import { Text } from '@workspace/ds/text';
import type * as React from 'react';

export type Payment = {
  id: string
  email: string
  status: 'Pending' | 'Processing' | 'Success' | 'Failed'
  amount: number
};

export const PAYMENTS: Payment[] = [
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

export const NO_PAYMENTS: Payment[] = [];

const columnHelper = createColumnHelper<DataTableFeatures, Payment>();

/** The columns of the payments table; `total` adds a footer under the amounts. */
/** The columns of the payments table; `total` adds a footer under the amounts. */
function buildColumns(total?: () => React.JSX.Element) {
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

export const COLUMNS = buildColumns();

const TOTAL_AMOUNT = PAYMENTS.reduce((sum, payment) => sum + payment.amount, 0);

export const COLUMNS_WITH_TOTAL = buildColumns(() => (
  <Text align="end" numeric render={<div />}>{`$${TOTAL_AMOUNT.toFixed(2)}`}</Text>
));

export const GRID_COLUMNS = { base: 1, sm: 2 } as const;

export function PaymentSkeleton(): React.JSX.Element {
  return (
    <Box bordered radius="md" p="md">
      <Skeleton size="sm" />
    </Box>
  );
}
