import { simulateLatency } from '../../../lib/mock-store.server';
import type { UtcDay } from '../../../lib/utc-day';
import { listRecentInvoices } from '../../billing/server/invoice-store.server';
import { getSubscriptionLedger, listAllSubscriptions } from '../../billing/server/subscription-store.server';
import { listAllOrganizations } from '../../organizations/server/organization-store.server';
import { findPlan, listAllPlans } from '../../plans/server/plan-store.server';
import { ACTIVITY_LIMIT, toActivityItems } from '../model/activity';
import { computeAttention } from '../model/attention';
import type { OperationsData, OverviewData } from '../model/dashboard';
import { bucketGrowth } from '../model/growth';
import { buildHistory, createSpanReader } from '../model/history';
import { computeKpis } from '../model/kpi';
import { computePlanMix } from '../model/plan-mix';
import { type DashboardRange,precedingRange } from '../model/range';
import { buildSeries } from '../model/series';
import { rankTopOrganizations } from '../model/top-organizations';
import { listActivityEvents } from './activity-store.server';

const INVOICE_LIMIT = 5;

/**
 * Every subscription. As in the subscriptions list, one that names a missing plan fails the page, not just MRR.
 * Call it after the one `await` of a loader, so no change can land between two reads.
 */
function readSubscriptions(): ReturnType<typeof listAllSubscriptions> {
  const subscriptions = listAllSubscriptions();
  for (const subscription of subscriptions) {
    if (findPlan(subscription.planId) === undefined) {
      throw new Error(`Subscription ${subscription.id} references missing plan ${subscription.planId}.`);
    }
  }
  return subscriptions;
}

type OverviewRequest = Readonly<{
  /** The instant the request started. The join never reads the clock. */
  now: number
  /** The UTC day of `now`. */
  today: UtcDay
  range: DashboardRange
}>;

/** Joins the stores into the data of the Overview tab. It waits once, first, and then reads without another `await`. */
export async function loadOverview({ now, today, range }: OverviewRequest): Promise<OverviewData> {
  await simulateLatency();
  const subscriptions = readSubscriptions();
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

/** Joins the stores into the data of the Operations tab, waiting once like {@link loadOverview}. */
export async function loadOperations(now: number): Promise<OperationsData> {
  await simulateLatency();
  const subscriptions = readSubscriptions();
  const organizations = listAllOrganizations();
  const plans = listAllPlans();
  const names = new Map(organizations.map((organization) => [organization.id, organization.name]));
  return {
    generatedAt: new Date(now).toISOString(),
    attention: computeAttention({ organizations, subscriptions, plans, now }),
    activity: toActivityItems(listActivityEvents(), organizations, ACTIVITY_LIMIT),
    topOrganizations: rankTopOrganizations(organizations, subscriptions, plans),
    invoices: listRecentInvoices(INVOICE_LIMIT).map((invoice) => ({
      ...invoice,
      orgName: names.get(invoice.orgId) ?? 'Unknown organization',
    })),
  };
}
