import { CHANGED_SINCE_PROPOSED, RuleError } from '../../../lib/action';
import type { ListPage } from '../../../lib/list-query';
import { getMockStore, simulateLatency } from '../../../lib/mock-store.server';
import { toUtcDay } from '../../../lib/utc-day';
import type { Plan } from '../../plans/model/plan';
import { createSeedPlans } from '../../plans/server/plan-seed';
import { findPlan } from '../../plans/server/plan-store.server';
import { type BillingQuery, querySubscriptions, type SubscriptionRow } from '../model/billing-query';
import { computeTotals, type LedgerFlows, recordEntry, type SubscriptionLedger, type SubscriptionTotals } from '../model/ledger';
import {
  type BillingStats,
  computeBillingStats,
  countSubscribersByPlan,
  type PlanTerms,
  type Subscription,
  toAmount,
} from '../model/subscription';
import { createSeedSubscriptions, toSubscriptionId } from './subscription-seed';

type Store = { subscriptions: Subscription[], ledger: SubscriptionLedger };

declare module '../../../lib/mock-store.server' {
  interface MockStores {
    subscriptions: Store
  }
}

const TRIAL_DAYS = 14;
const MS_PER_DAY = 86_400_000;

function computeSeedTotals(subscriptions: readonly Subscription[], now: number): SubscriptionTotals {
  const seedPlans = createSeedPlans(now);
  const findSeedPlan = (id: string): Plan | undefined => seedPlans.find((plan) => plan.id === id);
  return computeTotals(subscriptions, findSeedPlan);
}

function seedStore(): Store {
  const now = Date.now();
  const subscriptions = createSeedSubscriptions(now);
  // The sample history comes from the seed records and the seed prices, so a price changed before the first read
  // cannot move it. The first live entry uses the prices as they are now.
  const seed = computeSeedTotals(subscriptions, now);
  const live = computeTotals(subscriptions, findPlan);
  const firstDay = toUtcDay(now);
  return {
    subscriptions,
    ledger: { firstDay, seed, entries: recordEntry([], firstDay, { ...live, created: 0, canceled: 0 }) },
  };
}

function getStore(): Store {
  return getMockStore('subscriptions', seedStore);
}

/**
 * D7: writes today's ledger entry from the records as they are now, with the flows of the write that calls it. Every
 * write that changes a subscription calls it in the same synchronous step as the change.
 */
function record(now: number, flows: LedgerFlows): void {
  const store = getStore();
  const totals = computeTotals(store.subscriptions, findPlan);
  store.ledger = {
    ...store.ledger,
    entries: recordEntry(store.ledger.entries, toUtcDay(now), { ...totals, ...flows }),
  };
}

/** The plan `planId` names, if it can be chosen: it exists and is not archived (D8). */
function requireChoosablePlan(planId: string): Plan {
  const plan = findPlan(planId);
  if (plan === undefined) {
    throw new RuleError('Choose a plan.', { planId: 'This plan does not exist.' });
  }
  if (plan.status === 'archived') {
    throw new RuleError('Choose a plan.', { planId: 'This plan is archived and cannot be chosen.' });
  }
  return plan;
}

/**
 * Checks that `planId` can be chosen and returns the trial subscription an organization starts with. Nothing is
 * written, so a caller can validate everything before its own write (D6, D8).
 */
export function prepareSubscription(orgId: string, planId: string, interval: Subscription['interval']): Subscription {
  requireChoosablePlan(planId);
  return {
    id: toSubscriptionId(orgId),
    orgId,
    planId,
    interval,
    status: 'trialing',
    currentPeriodEnd: new Date(Date.now() + TRIAL_DAYS * MS_PER_DAY).toISOString(),
    canceledAt: null,
  };
}

/** Stores a subscription made by {@link prepareSubscription}. A plain insert, so it cannot fail. */
export function commitSubscription(subscription: Subscription): void {
  const store = getStore();
  store.subscriptions.push(subscription);
  record(Date.now(), { created: 1, canceled: 0 });
}

/** The subscription of each organization in `orgIds`, by organization id. */
export function findSubscriptionsForOrgs(orgIds: readonly string[]): ReadonlyMap<string, Subscription> {
  const wanted = new Set(orgIds);
  const found = new Map<string, Subscription>();
  for (const subscription of getStore().subscriptions) {
    if (wanted.has(subscription.orgId)) {
      found.set(subscription.orgId, subscription);
    }
  }
  return found;
}

/** The subscribers of each plan (D10). */
export function getSubscriberCounts(): ReadonlyMap<string, number> {
  return countSubscribersByPlan(getStore().subscriptions);
}

/** The subscription with this id, or a rule error: another operator may have changed things since the page loaded. */
function requireSubscription(id: string): Subscription {
  const found = getStore().subscriptions.find((subscription) => subscription.id === id);
  if (found === undefined) {
    throw new RuleError(`Subscription ${id} no longer exists.`);
  }
  return found;
}

function replaceSubscription(updated: Subscription, now: number, flows: LedgerFlows): void {
  const store = getStore();
  store.subscriptions = store.subscriptions.map(
    (subscription) => (subscription.id === updated.id ? updated : subscription),
  );
  record(now, flows);
}

function isSameTerms(current: PlanTerms, expected: PlanTerms): boolean {
  return current.planId === expected.planId
    && current.interval === expected.interval
    && current.status === expected.status;
}

/**
 * Moves a subscription to another plan or billing interval. A canceled subscription cannot be changed (AC6). With
 * `expected`, the write is refused when the plan, interval or status is not that one at the moment of the write, before
 * any other rule, so a change made meanwhile is never overwritten (AC10).
 */
export async function changeSubscription(
  id: string,
  next: Pick<PlanTerms, 'planId' | 'interval'>,
  expected?: PlanTerms,
): Promise<Subscription> {
  await simulateLatency();
  const current = requireSubscription(id);
  if (expected !== undefined && !isSameTerms(current, expected)) {
    throw new RuleError(CHANGED_SINCE_PROPOSED);
  }
  if (current.status === 'canceled') {
    throw new RuleError('A canceled subscription cannot be changed.');
  }
  requireChoosablePlan(next.planId);
  const updated: Subscription = { ...current, planId: next.planId, interval: next.interval };
  replaceSubscription(updated, Date.now(), { created: 0, canceled: 0 });
  return updated;
}

/**
 * Cancels a subscription. With `expected`, the write is refused when the plan, interval or status is not that one at
 * the moment of the write, before any other rule, so a change made meanwhile is never overwritten (AC10).
 */
export async function cancelSubscription(id: string, expected?: PlanTerms): Promise<Subscription> {
  await simulateLatency();
  const current = requireSubscription(id);
  if (expected !== undefined && !isSameTerms(current, expected)) {
    throw new RuleError(CHANGED_SINCE_PROPOSED);
  }
  if (current.status === 'canceled') {
    throw new RuleError('This subscription is already canceled.');
  }
  const now = Date.now();
  const updated: Subscription = { ...current, status: 'canceled', canceledAt: new Date(now).toISOString() };
  replaceSubscription(updated, now, { created: 0, canceled: 1 });
  return updated;
}

/** One page of subscriptions. `orgNames` is the loader's join, since billing does not read organizations (D6). */
export async function listSubscriptions(
  query: BillingQuery,
  orgNames: ReadonlyMap<string, string>,
): Promise<ListPage<SubscriptionRow>> {
  await simulateLatency();
  const page = querySubscriptions(getStore().subscriptions, query, orgNames);
  return {
    ...page,
    rows: page.rows.map((subscription) => {
      const plan = findPlan(subscription.planId);
      if (plan === undefined) {
        throw new Error(`Subscription ${subscription.id} references missing plan ${subscription.planId}.`);
      }
      return {
        ...subscription,
        orgName: orgNames.get(subscription.orgId) ?? 'Unknown organization',
        planName: plan.name,
        amount: toAmount(subscription, plan),
      };
    }),
  };
}

export function getBillingStats(): BillingStats {
  return computeBillingStats(getStore().subscriptions, findPlan);
}

/** Every subscription. Reads without waiting, like `listAllPlans`. */
export function listAllSubscriptions(): readonly Subscription[] {
  return getStore().subscriptions;
}

/** The daily record of the totals and flows, from the day the store was seeded. */
export function getSubscriptionLedger(): SubscriptionLedger {
  return getStore().ledger;
}

/**
 * Records today's totals after a change billing does not own but that moves them, such as a plan price. Plans must
 * not import billing, so the route that runs the plan action calls it.
 */
export function recordBillingTotals(): void {
  record(Date.now(), { created: 0, canceled: 0 });
}
