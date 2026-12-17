import { Card } from '@workspace/ds/card';
import { Grid } from '@workspace/ds/grid';
import { Skeleton } from '@workspace/ds/skeleton';
import { Stack } from '@workspace/ds/stack';

import type { PlansDataState } from '../hooks/use-plans-data';
import type { Plan } from '../model/plan';
import { PlanCard } from './plan-card';
import { LoadFailed, NoMatchingPlans, NoPlans } from './plans-empty';

const SKELETON_COUNT = 3;
const PLAN_COLUMNS = { base: 1, md: 2, lg: 3 } as const;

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
  if (result.status === 'failed') {
    return <LoadFailed onRetry={onRetry} />;
  }
  if (result.data === null) {
    return (
      <Grid columns={PLAN_COLUMNS} gap="md" aria-busy>
        {Array.from({ length: SKELETON_COUNT }, (_, index) => <PlanCardSkeleton key={index} />)}
      </Grid>
    );
  }
  const { plans, counts, subscriberCounts } = result.data;
  if (plans.length === 0) {
    return counts.all === 0 ? <NoPlans onAdd={onAdd} isBusy={isBusy} /> : <NoMatchingPlans onShowAll={onShowAll} />;
  }
  return (
    <Grid columns={PLAN_COLUMNS} gap="md" aria-busy={result.status === 'refreshing'}>
      {plans.map((plan) => (
        <PlanCard
          key={plan.id}
          plan={plan}
          subscriberCount={subscriberCounts.get(plan.id) ?? 0}
          isBusy={isBusy} onEdit={onEdit} onSetArchived={onSetArchived} />
      ))}
    </Grid>
  );
}
