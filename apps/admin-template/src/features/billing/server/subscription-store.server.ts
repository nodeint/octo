import { RuleError } from '../../../lib/action';
import type { ListPage } from '../../../lib/list-query';
import { getMockStore, simulateLatency } from '../../../lib/mock-store.server';
import type { Plan } from '../../plans/model/plan';
import { findPlan } from '../../plans/server/plan-store.server';
import { type BillingQuery, querySubscriptions, type SubscriptionRow } from '../model/billing-query';
import {
  type BillingStats,
  computeBillingStats,
  countSubscribersByPlan,
  type Subscription,
  toAmount,
} from '../model/subscription';
import { createSeedSubscriptions, toSubscriptionId } from './subscription-seed';

type Store = { subscriptions: Subscription[] };

declare module '../../../lib/mock-store.server' {
  interface MockStores {
    subscriptions: Store
  }
}

const TRIAL_DAYS = 14;
const MS_PER_DAY = 86_400_000;

function getStore(): Store {
  return getMockStore('subscriptions', () => ({ subscriptions: createSeedSubscriptions(Date.now()) }));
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
  getStore().subscriptions.push(subscription);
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

function replaceSubscription(updated: Subscription): void {
  const store = getStore();
  store.subscriptions = store.subscriptions.map(
    (subscription) => (subscription.id === updated.id ? updated : subscription),
  );
}

/** Moves a subscription to another plan or billing interval. A canceled subscription cannot be changed (AC6). */
export async function changeSubscription(
  id: string,
  planId: string,
  interval: Subscription['interval'],
): Promise<Subscription> {
  await simulateLatency();
  const current = requireSubscription(id);
  if (current.status === 'canceled') {
    throw new RuleError('A canceled subscription cannot be changed.');
  }
  requireChoosablePlan(planId);
  const updated: Subscription = { ...current, planId, interval };
  replaceSubscription(updated);
  return updated;
}

export async function cancelSubscription(id: string): Promise<Subscription> {
  await simulateLatency();
  const current = requireSubscription(id);
  if (current.status === 'canceled') {
    throw new RuleError('This subscription is already canceled.');
  }
  const updated: Subscription = { ...current, status: 'canceled', canceledAt: new Date().toISOString() };
  replaceSubscription(updated);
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
