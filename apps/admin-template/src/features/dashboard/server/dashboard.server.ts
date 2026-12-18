import { simulateLatency } from '../../../lib/mock-store.server';
import type { UtcDay } from '../../../lib/utc-day';
import { getSubscriptionLedger, listAllSubscriptions } from '../../billing/server/subscription-store.server';
import { findPlan, listAllPlans } from '../../plans/server/plan-store.server';
import type { DashboardData } from '../model/dashboard';
import { bucketGrowth } from '../model/growth';
import { buildHistory, createSpanReader } from '../model/history';
import { computeKpis } from '../model/kpi';
import { computePlanMix } from '../model/plan-mix';
import { type DashboardRange,precedingRange } from '../model/range';
import { buildSeries } from '../model/series';

type DashboardRequest = Readonly<{
  /** The instant the request started. The join never reads the clock. */
  now: number
  /** The UTC day of `now`. */
  today: UtcDay
  range: DashboardRange
}>;

/**
 * Joins the stores into the data of one response. It waits once, first, and then reads every store without another
 * `await`, so no change can land between two reads.
 */
export async function loadDashboard({ now, today, range }: DashboardRequest): Promise<DashboardData> {
  await simulateLatency();
  // As in the subscriptions list, a subscription that names a missing plan fails the page, not just MRR.
  const subscriptions = listAllSubscriptions();
  for (const subscription of subscriptions) {
    if (findPlan(subscription.planId) === undefined) {
      throw new Error(`Subscription ${subscription.id} references missing plan ${subscription.planId}.`);
    }
  }
  const history = buildHistory(getSubscriptionLedger(), today);
  const readSpan = createSpanReader(history, today);
  const span = readSpan(range.from, range.to);
  const before = precedingRange(range);
  return {
    range,
    generatedAt: new Date(now).toISOString(),
    kpis: computeKpis(history, range, today),
    series: buildSeries(span, readSpan(before.from, before.to)),
    growth: bucketGrowth(span),
    planMix: computePlanMix(subscriptions, listAllPlans()),
  };
}
