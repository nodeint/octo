export type SubscriptionStatus = 'trialing' | 'active' | 'past_due' | 'canceled';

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

/** D10: a subscriber has access, so a canceled subscription does not count. */
function isSubscribed(subscription: Subscription): boolean {
  return subscription.status !== 'canceled';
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
