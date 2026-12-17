import { toPlanId } from '../../plans/server/plan-seed';
import type { BillingInterval, Subscription, SubscriptionStatus } from '../model/subscription';

/** Billing owns the seed organization ids: the organizations seed builds its records on them. */
export const SEED_ORGANIZATION_COUNT = 40;

const ID_DIGITS = 3;
const MS_PER_DAY = 86_400_000;
const PERIOD_SPREAD_DAYS = 27;
const PERIOD_STRIDE = 7;
const CANCELED_AGO_DAYS = 12;

/** Plans by their number in the plan seed; the archived plan, Legacy, still has subscribers. */
const FREE = 1;
const STARTER = 2;
const BUSINESS = 3;
const LEGACY = 4;
const PLAN_NUMBER_CYCLE = [
  STARTER, BUSINESS, FREE, STARTER, LEGACY, STARTER, BUSINESS, FREE, STARTER, BUSINESS,
] as const;
const STATUS_CYCLE: readonly SubscriptionStatus[] = [
  'active', 'active', 'trialing', 'active', 'past_due', 'active', 'canceled', 'active', 'trialing', 'active',
];
const INTERVAL_CYCLE: readonly BillingInterval[] = ['month', 'month', 'year', 'month', 'year'];

/** The id of the organization with this 1-based number. */
export function toOrganizationId(number: number): string {
  return `org-${String(number).padStart(ID_DIGITS, '0')}`;
}

/** An organization has one subscription, so its id follows from the organization's. */
export function toSubscriptionId(orgId: string): string {
  return orgId.replace(/^org-/u, 'sub-');
}

/** One subscription per seed organization, in a mix of plans, intervals and statuses. */
export function createSeedSubscriptions(now: number): Subscription[] {
  return Array.from({ length: SEED_ORGANIZATION_COUNT }, (_, index) => {
    const status = STATUS_CYCLE[index % STATUS_CYCLE.length];
    const orgId = toOrganizationId(index + 1);
    const isCanceled = status === 'canceled';
    const daysAhead = ((index * PERIOD_STRIDE) % PERIOD_SPREAD_DAYS) + 1;
    return {
      id: toSubscriptionId(orgId),
      orgId,
      planId: toPlanId(PLAN_NUMBER_CYCLE[index % PLAN_NUMBER_CYCLE.length]),
      interval: INTERVAL_CYCLE[index % INTERVAL_CYCLE.length],
      status,
      currentPeriodEnd: new Date(now + (isCanceled ? -CANCELED_AGO_DAYS : daysAhead) * MS_PER_DAY).toISOString(),
      canceledAt: isCanceled ? new Date(now - CANCELED_AGO_DAYS * MS_PER_DAY).toISOString() : null,
    };
  });
}
