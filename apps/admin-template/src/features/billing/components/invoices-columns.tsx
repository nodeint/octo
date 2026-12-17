import { createColumnHelper } from '@tanstack/react-table';
import type { DataTableFeatures } from '@workspace/ds/data-table';
import { Text } from '@workspace/ds/text';

import { labelHeader } from '../../../components/column-header';
import { formatMoney } from '../../plans/model/plan-money';
import { formatDay } from '../../users/model/user-time';
import type { InvoiceRow } from '../model/billing-query';
import { InvoiceStatusBadge } from './invoice-status-badge';

const columnHelper = createColumnHelper<DataTableFeatures, InvoiceRow>();

const NUMBER_COLUMN_SIZE = 140;
const ORGANIZATION_COLUMN_SIZE = 260;
const AMOUNT_COLUMN_SIZE = 130;
const STATUS_COLUMN_SIZE = 130;
const DATE_COLUMN_SIZE = 150;

/** The columns of the invoices table. They read nothing from the page, so they are built once. */
export const INVOICES_COLUMNS = columnHelper.columns([
  columnHelper.accessor('number', {
    size: NUMBER_COLUMN_SIZE,
    enableSorting: false,
    enableHiding: false,
    header: labelHeader('Invoice'),
    cell: ({ getValue }) => <Text>{getValue()}</Text>,
  }),
  columnHelper.accessor('orgName', {
    size: ORGANIZATION_COLUMN_SIZE,
    enableSorting: false,
    header: labelHeader('Organization'),
    cell: ({ getValue }) => <Text emphasis="subtle">{getValue()}</Text>,
  }),
  columnHelper.accessor('status', {
    size: STATUS_COLUMN_SIZE,
    enableSorting: false,
    header: labelHeader('Status'),
    cell: ({ getValue }) => <InvoiceStatusBadge status={getValue()} />,
  }),
  columnHelper.accessor('amount', {
    size: AMOUNT_COLUMN_SIZE,
    enableSorting: false,
    header: labelHeader('Amount'),
    cell: ({ getValue }) => <Text numeric>{formatMoney(getValue())}</Text>,
  }),
  columnHelper.accessor('issuedAt', {
    size: DATE_COLUMN_SIZE,
    enableSorting: false,
    header: labelHeader('Issued'),
    cell: ({ getValue }) => <Text emphasis="subtle">{formatDay(getValue())}</Text>,
  }),
]);
