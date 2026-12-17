import { type Plan, PLAN_STATUSES, type PlanStatus } from './plan';

export const PLAN_FILTERS = ['all', ...PLAN_STATUSES] as const;
export type PlanFilter = (typeof PLAN_FILTERS)[number];

export type PlanQuery = Readonly<{ filter: PlanFilter }>;

const DEFAULT_FILTER: PlanFilter = 'all';

function isPlanFilter(value: string | null): value is PlanFilter {
  return PLAN_FILTERS.some((filter) => filter === value);
}

/** Turns URL search params into a query. An unknown value falls back to the default. */
export function parsePlanQuery(params: URLSearchParams): PlanQuery {
  const filter = params.get('status');
  return { filter: isPlanFilter(filter) ? filter : DEFAULT_FILTER };
}

/** The inverse of {@link parsePlanQuery}: the default is left out of the URL. */
export function serializePlanQuery(query: PlanQuery): URLSearchParams {
  const params = new URLSearchParams();
  if (query.filter !== DEFAULT_FILTER) {
    params.set('status', query.filter);
  }
  return params;
}

export type PlanCounts = Readonly<Record<PlanStatus | 'all', number>>;

export type PlanList = Readonly<{
  /** The plans the filter keeps, newest first. */
  plans: readonly Plan[]
  counts: PlanCounts
}>;

export function queryPlans(plans: readonly Plan[], query: PlanQuery): PlanList {
  const counts = { all: plans.length, active: 0, archived: 0 };
  for (const plan of plans) {
    counts[plan.status] += 1;
  }
  const kept = plans.filter((plan) => query.filter === 'all' || plan.status === query.filter);
  return { plans: kept, counts };
}
