import { Button } from '@workspace/ds/button';
import { DataTable } from '@workspace/ds/data-table';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';

import { SearchBox } from '../../../components/search-box';
import { TableContent } from '../../../components/table-content';
import { usePagedTable } from '../../../lib/use-paged-table';
import { OptionSelect, type SelectOption } from '../../users/shared/option-select';
import type { BillingDataState } from '../hooks/use-billing-data';
import type { BillingList } from '../hooks/use-billing-list';
import type { SubscriptionDialogs } from '../hooks/use-subscription-dialogs';
import type { SubscriptionRow } from '../model/billing-query';
import { SUBSCRIPTION_STATUS_LABELS, SUBSCRIPTION_STATUSES, type SubscriptionStatus } from '../model/subscription';
import { BillingEmpty, LoadFailed } from './billing-empty';
import { useSubscriptionsColumns } from './subscriptions-columns';

const STATUS_OPTIONS: readonly SelectOption<SubscriptionStatus | 'all'>[] = [
  { label: 'All statuses', value: 'all' },
  ...SUBSCRIPTION_STATUSES.map((status) => ({ label: SUBSCRIPTION_STATUS_LABELS[status], value: status })),
];

const EMPTY_PAGE = { rows: [] as SubscriptionRow[], total: 0, page: 1, pageCount: 1 };

type SubscriptionsSectionProps = Readonly<{
  result: BillingDataState
  list: BillingList
  dialogs: SubscriptionDialogs
  onRetry: () => void
}>;

/** The filters, the table of subscriptions and its pagination. */
export function SubscriptionsSection({ result, list, dialogs, onRetry }: SubscriptionsSectionProps): React.JSX.Element {
  const { query, updateQuery } = list;
  const isBusy = dialogs.mutations.isSubmitting;
  const columns = useSubscriptionsColumns({
    search: query.search,
    isBusy,
    onChangePlan: dialogs.startChange,
    onCancel: dialogs.startCancel,
  });
  const page = result.data?.subscriptions ?? EMPTY_PAGE;
  const table = usePagedTable({
    columns,
    page,
    pageSize: query.pageSize,
    getRowId: (row) => row.id,
    columnPinning: { start: ['orgName'], end: ['actions'] },
    onPageChange: (next, pageSize) => updateQuery({ page: next, pageSize }),
  });
  const planOptions: readonly SelectOption<string>[] = [
    { label: 'All plans', value: 'all' },
    ...(result.data?.plans ?? []).map((plan) => ({ label: plan.name, value: plan.id })),
  ];
  const empty = result.data === null
    ? null
    : <BillingEmpty kind="subscriptions" hasFilters={list.hasSubscriptionFilters} onClear={list.clearFilters} />;

  return (
    <DataTable.Root table={table} loading={result.status === 'loading' || result.status === 'refreshing'}>
      <Stack gap="lg">
        <Flex gap="sm" align="center" wrap="wrap">
          <SearchBox
            value={query.search}
            onChange={(search) => updateQuery({ search })}
            placeholder="Search organization"
            label="Search subscriptions by organization"
          />
          <OptionSelect
            options={STATUS_OPTIONS}
            value={query.status ?? 'all'}
            aria-label="Filter by status"
            width="sm"
            onValueChange={(status) => updateQuery({ status: status === 'all' ? null : status })}
          />
          <OptionSelect
            options={planOptions}
            value={query.planId ?? 'all'}
            aria-label="Filter by plan"
            width="sm"
            onValueChange={(planId) => updateQuery({ planId: planId === 'all' ? null : planId })}
          />
          {list.hasSubscriptionFilters ? <Button variant="outline" onClick={list.clearFilters}><Icon name="x" /> Clear</Button> : null}
        </Flex>
        <TableContent empty={empty} failed={result.status === 'failed' ? <LoadFailed onRetry={onRetry} /> : null} />
      </Stack>
    </DataTable.Root>
  );
}
