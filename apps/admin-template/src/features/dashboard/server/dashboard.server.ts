import { simulateLatency } from '../../../lib/mock-store.server';
import type { UtcDay } from '../../../lib/utc-day';
import { getSubscriptionLedger, listAllSubscriptions } from '../../billing/server/subscription-store.server';
import { findPlan } from '../../plans/server/plan-store.server';
import type { DashboardData } from '../model/dashboard';
import { buildHistory } from '../model/history';
import { computeKpis } from '../model/kpi';
import type { DashboardRange } from '../model/range';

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
  for (const subscription of listAllSubscriptions()) {
    if (findPlan(subscription.planId) === undefined) {
      throw new Error(`Subscription ${subscription.id} references missing plan ${subscription.planId}.`);
    }
  }
  const history = buildHistory(getSubscriptionLedger(), today);
  return { range, generatedAt: new Date(now).toISOString(), kpis: computeKpis(history, range, today) };
}
