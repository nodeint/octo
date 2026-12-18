import { simulateLatency } from '../../../lib/mock-store.server';
import type { UtcDay } from '../../../lib/utc-day';
import { listRecentInvoices } from '../../billing/server/invoice-store.server';
import { getSubscriptionLedger, listAllSubscriptions } from '../../billing/server/subscription-store.server';
import { listAllOrganizations } from '../../organizations/server/organization-store.server';
import { findPlan, listAllPlans } from '../../plans/server/plan-store.server';
import { ACTIVITY_LIMIT, toActivityItems } from '../model/activity';
import { computeAttention } from '../model/attention';
import type { DashboardData } from '../model/dashboard';
import { bucketGrowth } from '../model/growth';
import { buildHistory, createSpanReader } from '../model/history';
import { computeKpis } from '../model/kpi';
import { computePlanMix } from '../model/plan-mix';
import { type DashboardRange,precedingRange } from '../model/range';
import { buildSeries } from '../model/series';
import { rankTopOrganizations } from '../model/top-organizations';
import { listActivityEvents } from './activity-store.server';

const INVOICE_LIMIT = 5;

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
  const organizations = listAllOrganizations();
  const plans = listAllPlans();
  const names = new Map(organizations.map((organization) => [organization.id, organization.name]));
  return {
    range,
    generatedAt: new Date(now).toISOString(),
    kpis: computeKpis(history, range, today),
    series: buildSeries(span, readSpan(before.from, before.to)),
    growth: bucketGrowth(span),
    planMix: computePlanMix(subscriptions, plans),
    attention: computeAttention(organizations, subscriptions, now),
    activity: toActivityItems(listActivityEvents(), names, ACTIVITY_LIMIT),
    topOrganizations: rankTopOrganizations(organizations, subscriptions, plans),
    invoices: listRecentInvoices(INVOICE_LIMIT).map((invoice) => ({
      ...invoice,
      orgName: names.get(invoice.orgId) ?? 'Unknown organization',
    })),
  };
}
