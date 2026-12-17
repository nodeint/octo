import { RuleError } from '../../../lib/action';
import { getMockStore } from '../../../lib/mock-store.server';
import { findPlan } from '../../plans/server/plan-store.server';
import { countSubscribersByPlan, type Subscription } from '../model/subscription';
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

/**
 * Checks that `planId` can be chosen and returns the trial subscription an organization starts with. Nothing is
 * written, so a caller can validate everything before its own write (D6, D8).
 */
export function prepareSubscription(orgId: string, planId: string, interval: Subscription['interval']): Subscription {
  const plan = findPlan(planId);
  if (plan === undefined) {
    throw new RuleError('Choose a plan.', { planId: 'This plan does not exist.' });
  }
  if (plan.status === 'archived') {
    throw new RuleError('Choose a plan.', { planId: 'This plan is archived and cannot be chosen.' });
  }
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
