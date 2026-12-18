import { computeMrr, countSubscribers, countSubscribersByPlan, type Subscription } from '../../billing/model/subscription';
import type { Plan } from '../../plans/model/plan';

/** Plans shown as their own slice; with more, the smallest become "Other". */
export const MAX_SLICES = 5;

type PlanMixSlice = Readonly<{
  /** Position-based, so it is a valid chart config key: `slice-1`. */
  key: string
  name: string
  subscribers: number
  /** Cents. */
  mrr: number
}>;

export type PlanMix = Readonly<{
  /** All subscribers. */
  total: number
  slices: readonly PlanMixSlice[]
}>;

type PlanTotals = Omit<PlanMixSlice, 'key'>;

function toPlanTotals(
  plan: Plan,
  subscriptions: readonly Subscription[],
  findPlan: (planId: string) => Plan | undefined,
): PlanTotals {
  const own = subscriptions.filter((subscription) => subscription.planId === plan.id);
  return { name: plan.name, subscribers: countSubscribers(own), mrr: computeMrr(own, findPlan) };
}

function groupSmallest(totals: readonly PlanTotals[]): readonly PlanTotals[] {
  if (totals.length <= MAX_SLICES) {
    return totals;
  }
  const kept = totals.slice(0, MAX_SLICES - 1);
  const rest = totals.slice(MAX_SLICES - 1);
  return [
    ...kept,
    {
      name: 'Other',
      subscribers: rest.reduce((sum, item) => sum + item.subscribers, 0),
      mrr: rest.reduce((sum, item) => sum + item.mrr, 0),
    },
  ];
}

/**
 * Subscribers and MRR per plan, most subscribers first and ties by name. A plan without subscribers is left out.
 * MRR per plan is rounded on its own, so the plans can differ from the total by a cent.
 */
export function computePlanMix(subscriptions: readonly Subscription[], plans: readonly Plan[]): PlanMix {
  const counts = countSubscribersByPlan(subscriptions);
  const findPlan = (planId: string): Plan | undefined => plans.find((plan) => plan.id === planId);
  const totals: PlanTotals[] = plans
    .filter((plan) => counts.has(plan.id))
    .map((plan) => toPlanTotals(plan, subscriptions, findPlan))
    .sort((a, b) => b.subscribers - a.subscribers || a.name.localeCompare(b.name));
  const slices = groupSmallest(totals).map((item, index) => ({ ...item, key: `slice-${index + 1}` }));
  return { total: slices.reduce((sum, slice) => sum + slice.subscribers, 0), slices };
}
