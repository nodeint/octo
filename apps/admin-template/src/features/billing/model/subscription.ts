import type { Plan } from '../../plans/model/plan';

export const SUBSCRIPTION_STATUSES = ['trialing', 'active', 'past_due', 'canceled'] as const;
export type SubscriptionStatus = (typeof SUBSCRIPTION_STATUSES)[number];

export const SUBSCRIPTION_STATUS_LABELS: Readonly<Record<SubscriptionStatus, string>> = {
  trialing: 'Trialing',
  active: 'Active',
  past_due: 'Past due',
  canceled: 'Canceled',
};

export type BillingInterval = 'month' | 'year';

/** What one organization pays for. Each organization has exactly one, which may be canceled. */
export type Subscription = Readonly<{
  id: string
  orgId: string
  planId: string
  interval: BillingInterval
  status: SubscriptionStatus
  currentPeriodEnd: string
  /** `null` until the subscription is canceled. */
  canceledAt: string | null
}>;

/** The part of a subscription that a caller saw and agreed to change. */
export type PlanTerms = Readonly<Pick<Subscription, 'planId' | 'interval' | 'status'>>;

export function isBillingInterval(value: unknown): value is BillingInterval {
  return value === 'month' || value === 'year';
}

export const BILLING_INTERVAL_LABELS: Readonly<Record<BillingInterval, string>> = { month: 'Monthly', year: 'Yearly' };

/** D10: a subscriber has access, so a canceled subscription does not count. */
function isSubscribed(subscription: Subscription): boolean {
  return subscription.status !== 'canceled';
}

/** How many subscribers there are in all (D10). */
export function countSubscribers(subscriptions: readonly Subscription[]): number {
  return subscriptions.filter(isSubscribed).length;
}

/** How many subscribers each plan has; a plan without any is absent. */
export function countSubscribersByPlan(subscriptions: readonly Subscription[]): ReadonlyMap<string, number> {
  const counts = new Map<string, number>();
  for (const subscription of subscriptions) {
    if (isSubscribed(subscription)) {
      counts.set(subscription.planId, (counts.get(subscription.planId) ?? 0) + 1);
    }
  }
  return counts;
}

/** What `subscription` pays per billing period, in cents. */
export function toAmount(subscription: Subscription, plan: Plan): number {
  return subscription.interval === 'year' ? plan.yearlyPrice : plan.monthlyPrice;
}

const MONTHS_PER_YEAR = 12;

/** D7: the monthly recurring revenue of the active and past-due subscriptions, rounded to whole cents. */
export function computeMrr(
  subscriptions: readonly Subscription[],
  findPlan: (planId: string) => Plan | undefined,
): number {
  let total = 0;
  for (const subscription of subscriptions) {
    const plan = findPlan(subscription.planId);
    if (plan !== undefined && (subscription.status === 'active' || subscription.status === 'past_due')) {
      total += subscription.interval === 'year' ? plan.yearlyPrice / MONTHS_PER_YEAR : plan.monthlyPrice;
    }
  }
  return Math.round(total);
}

export type BillingStats = Readonly<{
  /** Cents. */
  mrr: number
  active: number
  trialing: number
  pastDue: number
}>;

export function computeBillingStats(
  subscriptions: readonly Subscription[],
  findPlan: (planId: string) => Plan | undefined,
): BillingStats {
  const count = (status: SubscriptionStatus): number => (
    subscriptions.filter((subscription) => subscription.status === status).length
  );
  return {
    mrr: computeMrr(subscriptions, findPlan),
    active: count('active'),
    trialing: count('trialing'),
    pastDue: count('past_due'),
  };
}
