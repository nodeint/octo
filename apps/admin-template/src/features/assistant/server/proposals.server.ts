import { BILLING_INTERVAL_LABELS, computeMrr, type Subscription,SUBSCRIPTION_STATUS_LABELS } from '../../billing/model/subscription';
import { listAllSubscriptions } from '../../billing/server/subscription-store.server';
import { type Organization,ORGANIZATION_STATUS_LABELS } from '../../organizations/model/organization';
import { listAllOrganizations } from '../../organizations/server/organization-store.server';
import { formatMoney } from '../../plans/model/plan-money';
import { findPlan } from '../../plans/server/plan-store.server';
import type { ProposalArguments } from '../model/proposal';
import type { ToolName } from '../model/responses';
import type { Lookup } from './lookups.server';

const orgLink = (orgId: string): string => `/admin/organizations/${orgId}`;

type Candidate = Readonly<{ organization: Organization, subscription: Subscription }>;

function byName(left: Candidate, right: Candidate): number {
  return left.organization.name.localeCompare(right.organization.name);
}

type Wanted = (organization: Organization, subscription: Subscription) => boolean;

function pairOrganizations(isWanted: Wanted): readonly Candidate[] {
  const subscriptions = new Map(listAllSubscriptions().map((subscription) => [subscription.orgId, subscription]));
  return listAllOrganizations().flatMap((organization) => {
    const subscription = subscriptions.get(organization.id);
    return subscription !== undefined && isWanted(organization, subscription) ? [{ organization, subscription }] : [];
  });
}

const monthlyOf = (subscription: Subscription): number => computeMrr([subscription], findPlan);

/**
 * The active organization whose subscription is past due and has the highest MRR. Several can tie, as in the seed,
 * and then the first by name wins, as in {@link findCancellationCandidate}.
 */
function findSuspensionCandidate(): Candidate | null {
  const matching = pairOrganizations((organization, subscription) => (
    organization.status === 'active' && subscription.status === 'past_due'
  ));
  const byMrr = (left: Candidate, right: Candidate): number => (
    monthlyOf(right.subscription) - monthlyOf(left.subscription) || byName(left, right)
  );
  const sorted = [...matching].sort(byMrr);
  return sorted.at(0) ?? null;
}

/** The first suspended organization by name whose subscription is not canceled. */
function findCancellationCandidate(): Candidate | null {
  const matching = pairOrganizations((organization, subscription) => (
    organization.status === 'suspended' && subscription.status !== 'canceled'
  ));
  return [...matching].sort(byName).at(0) ?? null;
}

function describePlan(subscription: Subscription): string {
  const plan = findPlan(subscription.planId);
  const { interval, status } = subscription;
  return [plan?.name ?? 'Unknown plan', BILLING_INTERVAL_LABELS[interval], SUBSCRIPTION_STATUS_LABELS[status]].join(' · ');
}

type LookupSpec = Readonly<{ name: ToolName, title: string, detail: (found: Candidate) => string }>;

function toLookup(candidate: Candidate | null, { name, title, detail }: LookupSpec): Lookup {
  const records = candidate === null
    ? []
    : [{
        id: candidate.organization.id,
        title: candidate.organization.name,
        detail: detail(candidate),
        to: orgLink(candidate.organization.id),
      }];
  return {
    name,
    args: {},
    result: { type: 'records', title, records, link: { label: 'All organizations', to: '/admin/organizations' } },
  };
}

/** The step that finds the organization to suspend. It reads the same records as {@link proposeSuspension}. */
export function lookupSuspensionCandidate(): Lookup {
  return toLookup(findSuspensionCandidate(), {
    name: 'find_suspension_candidate',
    title: 'Organization to suspend',
    detail: ({ subscription }) => `${describePlan(subscription)} · ${formatMoney(monthlyOf(subscription))} MRR`,
  });
}

export function lookupCancellationCandidate(): Lookup {
  return toLookup(findCancellationCandidate(), {
    name: 'find_cancellation_candidate',
    title: 'Subscription to cancel',
    detail: ({ subscription }) => describePlan(subscription),
  });
}

/** The proposal to suspend the candidate, or `null` when there is none. */
export function proposeSuspension(): ProposalArguments | null {
  const candidate = findSuspensionCandidate();
  if (candidate === null) {
    return null;
  }
  const { organization } = candidate;
  return {
    title: `Suspend ${organization.name}`,
    warning: null,
    isDestructive: false,
    operations: [{
      id: 'operation-1',
      change: { kind: 'set-org-status', orgId: organization.id, before: 'active', after: 'suspended' },
      target: { label: organization.name, to: orgLink(organization.id) },
      current: ORGANIZATION_STATUS_LABELS.active,
      next: ORGANIZATION_STATUS_LABELS.suspended,
    }],
  };
}

/** The proposal to cancel the candidate's subscription, or `null` when there is none. */
export function proposeCancellation(): ProposalArguments | null {
  const candidate = findCancellationCandidate();
  if (candidate === null) {
    return null;
  }
  const { organization, subscription } = candidate;
  const { planId, interval, status } = subscription;
  return {
    title: `Cancel the subscription of ${organization.name}`,
    warning: 'A canceled subscription cannot be undone.',
    isDestructive: true,
    operations: [{
      id: 'operation-1',
      change: { kind: 'cancel-subscription', subscriptionId: subscription.id, before: { planId, interval, status } },
      target: { label: organization.name, to: orgLink(organization.id) },
      current: describePlan(subscription),
      next: SUBSCRIPTION_STATUS_LABELS.canceled,
    }],
  };
}
