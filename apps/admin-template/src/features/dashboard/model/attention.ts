import type { SwatchTone } from '@workspace/ds';

import { computeMrr, type Subscription } from '../../billing/model/subscription';
import type { Organization } from '../../organizations/model/organization';
import type { Plan } from '../../plans/model/plan';

/** Rows shown; the footer counts cover every match. */
export const MAX_ATTENTION_ROWS = 6;

const TRIAL_WINDOW_DAYS = 7;
const MS_PER_DAY = 86_400_000;

/** In the order a row lists them, and the order rows rank by their first one. */
const REASONS = ['past_due', 'trial_ending', 'trial_ended', 'suspended'] as const;
export type AttentionReason = (typeof REASONS)[number];

type AttentionRow = Readonly<{
  orgId: string
  name: string
  color: SwatchTone
  /** `null` for an organization without a subscription. */
  planName: string | null
  /** Cents a month. Zero for a trial or a canceled subscription, which pay nothing yet. */
  mrr: number
  /** When the current billing period or trial ends, an ISO time; `null` without a subscription. */
  periodEnd: string | null
  reasons: readonly AttentionReason[]
}>;

export type Attention = Readonly<{
  /** At most {@link MAX_ATTENTION_ROWS}, the most urgent first. */
  rows: readonly AttentionRow[]
  /** Of every match, not just the rows shown: they label the links to the lists. */
  counts: Readonly<{ pastDue: number, trialing: number, suspended: number }>
}>;

function toReasons(organization: Organization, subscription: Subscription | undefined, now: number): AttentionReason[] {
  const reasons: AttentionReason[] = [];
  if (subscription?.status === 'past_due') {
    reasons.push('past_due');
  }
  if (subscription?.status === 'trialing') {
    const end = Date.parse(subscription.currentPeriodEnd);
    if (end <= now) {
      reasons.push('trial_ended');
    } else if (end <= now + TRIAL_WINDOW_DAYS * MS_PER_DAY) {
      reasons.push('trial_ending');
    }
  }
  if (organization.status === 'suspended') {
    reasons.push('suspended');
  }
  return reasons.sort((a, b) => rank(a) - rank(b));
}

/** A trial that ends soon and one that has ended are one group, ordered by their end. */
function rank(reason: AttentionReason): number {
  return reason === 'trial_ended' ? REASONS.indexOf('trial_ending') : REASONS.indexOf(reason);
}

/** Past due first, then trials by their end, then suspended; ties by name. */
function compareRows(
  left: AttentionRow & Readonly<{ trialEnd: number }>,
  right: AttentionRow & Readonly<{ trialEnd: number }>,
): number {
  return rank(left.reasons[0]) - rank(right.reasons[0])
    || left.trialEnd - right.trialEnd
    || left.name.localeCompare(right.name);
}

type AttentionInput = Readonly<{
  organizations: readonly Organization[]
  subscriptions: readonly Subscription[]
  plans: readonly Plan[]
  now: number
}>;

/**
 * The organizations that need an operator: past due, a trial that ends within 7 days or has ended, or suspended.
 * An organization with several reasons is one row. A canceled subscription is not a reason.
 */
export function computeAttention(input: AttentionInput): Attention {
  const { organizations, subscriptions, plans, now } = input;
  const findPlan = (planId: string): Plan | undefined => plans.find((plan) => plan.id === planId);
  const byOrg = new Map(subscriptions.map((subscription) => [subscription.orgId, subscription]));
  const counts = {
    pastDue: subscriptions.filter((subscription) => subscription.status === 'past_due').length,
    trialing: subscriptions.filter((subscription) => subscription.status === 'trialing').length,
    suspended: organizations.filter((organization) => organization.status === 'suspended').length,
  };
  const rows = organizations
    .map((organization) => {
      const subscription = byOrg.get(organization.id);
      const { id: orgId, name, color } = organization;
      return {
        orgId,
        name,
        color,
        planName: subscription === undefined ? null : (findPlan(subscription.planId)?.name ?? null),
        mrr: subscription === undefined ? 0 : computeMrr([subscription], findPlan),
        periodEnd: subscription?.currentPeriodEnd ?? null,
        reasons: toReasons(organization, subscription, now),
        trialEnd: subscription?.status === 'trialing' ? Date.parse(subscription.currentPeriodEnd) : 0,
      };
    })
    .filter((row) => row.reasons.length > 0)
    .sort(compareRows)
    .slice(0, MAX_ATTENTION_ROWS)
    .map(({ trialEnd: _trialEnd, ...row }) => row);
  return { rows, counts };
}
