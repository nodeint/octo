import { Tabs } from '@workspace/ds/tabs';

import { PLAN_STATUS_LABELS } from '../model/plan';
import { PLAN_FILTERS, type PlanCounts, type PlanFilter } from '../model/plan-query';

const FILTER_LABELS: Readonly<Record<PlanFilter, string>> = { all: 'All', ...PLAN_STATUS_LABELS };

type PlansFilterProps = Readonly<{
  value: PlanFilter
  /** `null` until the first load finishes. */
  counts: PlanCounts | null
  onValueChange: (filter: PlanFilter) => void
}>;

function isPlanFilter(value: unknown): value is PlanFilter {
  return PLAN_FILTERS.some((filter) => filter === value);
}

/** Active, Archived or All; exactly one is always selected. */
export function PlansFilter({ value, counts, onValueChange }: PlansFilterProps): React.JSX.Element {
  return (
    <Tabs.Root value={value} onValueChange={(next) => (isPlanFilter(next) ? onValueChange(next) : undefined)}>
      <Tabs.List aria-label="Filter by status">
        <Tabs.Indicator />
        {PLAN_FILTERS.map((filter) => (
          <Tabs.Tab key={filter} value={filter}>
            {FILTER_LABELS[filter]}{counts === null ? '' : ` (${counts[filter]})`}
          </Tabs.Tab>
        ))}
      </Tabs.List>
    </Tabs.Root>
  );
}
