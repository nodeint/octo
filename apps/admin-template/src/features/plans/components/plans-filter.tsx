import { Toggle } from '@workspace/ds/toggle';
import { ToggleGroup } from '@workspace/ds/toggle-group';

import { PLAN_STATUS_LABELS } from '../model/plan';
import { PLAN_FILTERS, type PlanCounts, type PlanFilter } from '../model/plan-query';

const FILTER_LABELS: Readonly<Record<PlanFilter, string>> = { all: 'All', ...PLAN_STATUS_LABELS };

type PlansFilterProps = Readonly<{
  value: PlanFilter
  /** `null` until the first load finishes. */
  counts: PlanCounts | null
  onValueChange: (filter: PlanFilter) => void
}>;

/** Active, Archived or All; exactly one is always pressed. */
export function PlansFilter({ value, counts, onValueChange }: PlansFilterProps): React.JSX.Element {
  return (
    <ToggleGroup
      aria-label="Filter by status"
      variant="outline"
      size="sm"
      value={[value]}
      onValueChange={(pressed) => {
        const next = pressed.find((filter) => filter !== value);
        if (next !== undefined) {
          onValueChange(next);
        }
      }}
    >
      {PLAN_FILTERS.map((filter) => (
        <Toggle key={filter} value={filter}>
          {FILTER_LABELS[filter]}{counts === null ? '' : ` (${counts[filter]})`}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}
