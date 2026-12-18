import { type ReactTable, useTable } from '@tanstack/react-table';
import { Card } from '@workspace/ds/card';
import { DataGrid } from '@workspace/ds/data-grid';
import { DataTable,type DataTableFeatures, dataTableFeatures } from '@workspace/ds/data-table';
import { Skeleton } from '@workspace/ds/skeleton';
import { Stack } from '@workspace/ds/stack';

import type { PlansDataState } from '../hooks/use-plans-data';
import type { Plan } from '../model/plan';
import { PlanCard } from './plan-card';
import { LoadFailed, NoMatchingPlans, NoPlans } from './plans-empty';

const SKELETON_COUNT = 3;
const PLAN_COLUMNS = { base: 1, md: 2, lg: 3 } as const;
const NO_COLUMNS: never[] = [];
/** Every plan is on one page; the page size only sets how many placeholders show while loading. */
const PAGINATION = { pageIndex: 0, pageSize: SKELETON_COUNT } as const;

/** A table of the plans the grid reads its rows from. It does not page, sort or filter: the server does. */
function usePlansTable(plans: readonly Plan[]): ReactTable<DataTableFeatures, Plan> {
  return useTable({
    features: dataTableFeatures,
    columns: NO_COLUMNS,
    data: [...plans],
    getRowId: (plan) => plan.id,
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    rowCount: plans.length,
    state: { pagination: PAGINATION },
  });
}

/** Stands in for one `PlanCard` while the plans load. */
function PlanCardSkeleton(): React.JSX.Element {
  return (
    <Card.Root>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title><Skeleton shape="text" chars={10} /></Card.Title>
          <Card.Description><Skeleton shape="text" chars={24} /></Card.Description>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content>
        <Stack gap="sm">
          <Skeleton shape="text" chars={12} />
          <Skeleton shape="text" chars={16} />
          <Skeleton shape="text" chars={14} />
        </Stack>
      </Card.Content>
    </Card.Root>
  );
}

type PlansContentProps = Readonly<{
  result: PlansDataState
  onRetry: () => void
  onAdd: () => void
  onShowAll: () => void
  onEdit: (plan: Plan) => void
  onSetArchived: (plan: Plan, isArchived: boolean) => void
  /** A change is in flight; the controls that start another are disabled. */
  isBusy: boolean
}>;

/** The cards, a skeleton while the first load runs, and the empty and failed states. */
export function PlansContent(props: PlansContentProps): React.JSX.Element {
  const { result, onRetry, onAdd, onShowAll, onEdit, onSetArchived, isBusy } = props;
  const { data } = result;
  const table = usePlansTable(data?.plans ?? []);
  if (result.status === 'failed') {
    return <LoadFailed onRetry={onRetry} />;
  }
  let empty: React.ReactNode = null;
  if (data !== null) {
    empty = data.counts.all === 0
      ? <NoPlans onAdd={onAdd} isBusy={isBusy} />
      : <NoMatchingPlans onShowAll={onShowAll} />;
  }
  return (
    <DataTable.Root table={table} loading={data === null || result.status === 'refreshing'}>
      <DataGrid.Content<Plan> columns={PLAN_COLUMNS} gap="md" skeleton={<PlanCardSkeleton />} empty={empty}>
        {(row) => (
          <PlanCard
            plan={row.original}
            subscriberCount={data?.subscriberCounts.get(row.original.id) ?? 0}
            isBusy={isBusy}
            onEdit={onEdit}
            onSetArchived={onSetArchived}
          />
        )}
      </DataGrid.Content>
    </DataTable.Root>
  );
}
