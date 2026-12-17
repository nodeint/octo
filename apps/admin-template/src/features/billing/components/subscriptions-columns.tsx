import { createColumnHelper } from '@tanstack/react-table';
import type { DataTableFeatures } from '@workspace/ds/data-table';
import { Flex } from '@workspace/ds/flex';
import { Text } from '@workspace/ds/text';
import * as React from 'react';

import { labelHeader } from '../../../components/column-header';
import { formatMoney } from '../../plans/model/plan-money';
import { formatDay } from '../../users/model/user-time';
import { Highlighted } from '../../users/shared/user-identity';
import type { SubscriptionTarget } from '../hooks/use-subscription-dialogs';
import type { SubscriptionRow } from '../model/billing-query';
import { BILLING_INTERVAL_LABELS } from '../model/subscription';
import { SubscriptionActionsMenu } from './subscription-actions-menu';
import { SubscriptionStatusBadge } from './subscription-status-badge';

const columnHelper = createColumnHelper<DataTableFeatures, SubscriptionRow>();

const ORGANIZATION_COLUMN_SIZE = 240;
const PLAN_COLUMN_SIZE = 140;
const INTERVAL_COLUMN_SIZE = 120;
const AMOUNT_COLUMN_SIZE = 120;
const STATUS_COLUMN_SIZE = 130;
const DATE_COLUMN_SIZE = 160;
const ACTIONS_COLUMN_SIZE = 56;

type ColumnContext = Readonly<{
  search: string
  isBusy: boolean
  onChangePlan: (subscription: SubscriptionTarget) => void
  onCancel: (subscription: SubscriptionTarget) => void
}>;

/** A canceled subscription shows when it ended; the others show when the period renews. */
function renewalText(row: SubscriptionRow): string {
  return row.canceledAt === null ? `Renews ${formatDay(row.currentPeriodEnd)}` : `Canceled ${formatDay(row.canceledAt)}`;
}

function buildColumns(context: ColumnContext) {
  return columnHelper.columns([
    columnHelper.accessor('orgName', {
      size: ORGANIZATION_COLUMN_SIZE,
      enableSorting: false,
      enableHiding: false,
      header: labelHeader('Organization'),
      cell: ({ getValue }) => <Text><Highlighted text={getValue()} query={context.search} /></Text>,
    }),
    columnHelper.accessor('planName', {
      size: PLAN_COLUMN_SIZE,
      enableSorting: false,
      header: labelHeader('Plan'),
      cell: ({ getValue }) => <Text>{getValue()}</Text>,
    }),
    columnHelper.accessor('interval', {
      size: INTERVAL_COLUMN_SIZE,
      enableSorting: false,
      header: labelHeader('Interval'),
      cell: ({ getValue }) => <Text emphasis="subtle">{BILLING_INTERVAL_LABELS[getValue()]}</Text>,
    }),
    columnHelper.accessor('amount', {
      size: AMOUNT_COLUMN_SIZE,
      enableSorting: false,
      header: labelHeader('Amount'),
      cell: ({ getValue }) => <Text numeric>{formatMoney(getValue())}</Text>,
    }),
    columnHelper.accessor('status', {
      size: STATUS_COLUMN_SIZE,
      enableSorting: false,
      header: labelHeader('Status'),
      cell: ({ getValue }) => <SubscriptionStatusBadge status={getValue()} />,
    }),
    columnHelper.display({
      id: 'renewal',
      size: DATE_COLUMN_SIZE,
      header: labelHeader('Renewal'),
      cell: ({ row }) => <Text emphasis="subtle">{renewalText(row.original)}</Text>,
    }),
    columnHelper.display({
      id: 'actions',
      size: ACTIONS_COLUMN_SIZE,
      enableResizing: false,
      enableHiding: false,
      cell: ({ row }) => (
        <Flex justify="flex-end">
          <SubscriptionActionsMenu
            subscription={row.original}
            isBusy={context.isBusy}
            onChangePlan={context.onChangePlan}
            onCancel={context.onCancel}
          />
        </Flex>
      ),
    }),
  ]);
}

export type SubscriptionsColumns = ReturnType<typeof buildColumns>;

/** The columns of the subscriptions table. They are rebuilt only when what they read changes. */
export function useSubscriptionsColumns(context: ColumnContext): SubscriptionsColumns {
  const { search, isBusy, onChangePlan, onCancel } = context;
  return React.useMemo(
    () => buildColumns({ search, isBusy, onChangePlan, onCancel }),
    [search, isBusy, onChangePlan, onCancel],
  );
}
