import { BILLING_INTERVAL_LABELS, computeMrr, type Subscription,SUBSCRIPTION_STATUS_LABELS, toAmount } from '../../billing/model/subscription';
import { listAllSubscriptions } from '../../billing/server/subscription-store.server';
import { type Organization,ORGANIZATION_STATUS_LABELS } from '../../organizations/model/organization';
import { listAllOrganizations } from '../../organizations/server/organization-store.server';
import type { Plan } from '../../plans/model/plan';
import { formatMoney } from '../../plans/model/plan-money';
import { findPlan, listActivePlans, listAllPlans } from '../../plans/server/plan-store.server';
import { STATUS_LABELS as USER_STATUS_LABELS, type User } from '../../users/model/user';
import { listAllUsers } from '../../users/server/user-store.server';
import type { OperationPlan, ProposalArguments } from '../model/proposal';
import type { ToolName } from '../model/responses';
import type { ResultLink } from '../model/tool-result';
import type { Lookup } from './lookups.server';

export const orgLink = (orgId: string): string => `/admin/organizations/${orgId}`;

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

export function describePlan(subscription: Subscription): string {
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
    planChoice: null,
    operations: [{
      id: 'operation-1',
      change: { kind: 'set-org-status', orgId: organization.id, before: 'active', after: 'suspended' },
      target: { label: organization.name, to: orgLink(organization.id) },
      current: ORGANIZATION_STATUS_LABELS.active,
      next: ORGANIZATION_STATUS_LABELS.suspended,
      pricing: null,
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
    planChoice: null,
    operations: [{
      id: 'operation-1',
      change: { kind: 'cancel-subscription', subscriptionId: subscription.id, before: { planId, interval, status } },
      target: { label: organization.name, to: orgLink(organization.id) },
      current: describePlan(subscription),
      next: SUBSCRIPTION_STATUS_LABELS.canceled,
      pricing: null,
    }],
  };
}

const INVITED_USERS_LINK = '/admin/users?status=invited';

/** The users page searched for one email: it stays valid whatever the user's status becomes. */
export const userLink = (email: string): string => `/admin/users?${new URLSearchParams({ q: email })}`;
const BILLING_LINK = '/admin/billing';
const LEGACY_PLAN_NAME = 'Legacy';

function plural(count: number, one: string, many: string): string {
  return `${count} ${count === 1 ? one : many}`;
}

function operationId(index: number): string {
  return `operation-${index + 1}`;
}

/** Active organizations whose subscription is past due, by name. */
function findPastDueOrganizations(): readonly Candidate[] {
  return [...pairOrganizations((organization, subscription) => (
    organization.status === 'active' && subscription.status === 'past_due'
  ))].sort(byName);
}

/** The subscriptions on the Legacy plan that are not canceled, by organization name. */
function findLegacySubscribers(): readonly Candidate[] {
  const legacy = listAllPlans().find((plan) => plan.name === LEGACY_PLAN_NAME);
  if (legacy === undefined) {
    return [];
  }
  return [...pairOrganizations((_, subscription) => (
    subscription.planId === legacy.id && subscription.status !== 'canceled'
  ))].sort(byName);
}

function findPendingInvitations(): readonly User[] {
  return listAllUsers().filter((user) => user.status === 'invited').sort((left, right) => left.name.localeCompare(right.name));
}

type RecordsSpec = Readonly<{ name: ToolName, title: string, link: ResultLink }>;

function toCandidatesLookup(
  candidates: readonly Candidate[],
  spec: RecordsSpec,
  detail: (found: Candidate) => string,
): Lookup {
  return {
    name: spec.name,
    args: {},
    result: {
      type: 'records',
      title: spec.title,
      records: candidates.map((candidate) => ({
        id: candidate.organization.id,
        title: candidate.organization.name,
        detail: detail(candidate),
        to: orgLink(candidate.organization.id),
      })),
      link: spec.link,
    },
  };
}

const ORGANIZATIONS_LINK: ResultLink = { label: 'All organizations', to: '/admin/organizations' };

export function lookupPastDueOrganizations(): Lookup {
  return toCandidatesLookup(
    findPastDueOrganizations(),
    { name: 'find_past_due_organizations', title: 'Organizations to suspend', link: ORGANIZATIONS_LINK },
    ({ subscription }) => describePlan(subscription),
  );
}

export function lookupLegacySubscribers(): Lookup {
  return toCandidatesLookup(
    findLegacySubscribers(),
    { name: 'find_legacy_subscribers', title: 'Legacy subscribers', link: { label: 'Open subscriptions', to: BILLING_LINK } },
    ({ subscription }) => describePlan(subscription),
  );
}

export function lookupPendingInvitationUsers(): Lookup {
  return {
    name: 'find_pending_invitations',
    args: { status: 'invited' },
    result: {
      type: 'records',
      title: 'Invitations to disable',
      records: findPendingInvitations().map((user) => (
        { id: user.id, title: user.name, detail: user.email, to: userLink(user.email) }
      )),
      link: { label: 'Open users', to: INVITED_USERS_LINK },
    },
  };
}

/** The proposal to suspend every active organization that is past due, or `null` when there is none. */
export function proposeBulkSuspension(): ProposalArguments | null {
  const candidates = findPastDueOrganizations();
  if (candidates.length === 0) {
    return null;
  }
  return {
    title: `Suspend ${plural(candidates.length, 'organization', 'organizations')}`,
    warning: null,
    isDestructive: false,
    planChoice: null,
    operations: candidates.map(({ organization }, index) => ({
      id: operationId(index),
      change: { kind: 'set-org-status', orgId: organization.id, before: 'active', after: 'suspended' },
      target: { label: organization.name, to: orgLink(organization.id) },
      current: ORGANIZATION_STATUS_LABELS.active,
      next: ORGANIZATION_STATUS_LABELS.suspended,
      pricing: null,
    })),
  };
}

function toMovePlan({ organization, subscription }: Candidate, index: number, targets: readonly Plan[]): OperationPlan {
  const { planId, interval, status } = subscription;
  const current = findPlan(planId);
  return {
    id: operationId(index),
    change: { kind: 'change-plan', subscriptionId: subscription.id, before: { planId, interval, status } },
    target: { label: organization.name, to: orgLink(organization.id) },
    current: describePlan(subscription),
    next: 'Pick a plan below',
    pricing: {
      interval,
      current: current === undefined ? 0 : toAmount(subscription, current),
      byPlan: Object.fromEntries(targets.map((plan) => [plan.id, toAmount(subscription, plan)])),
    },
  };
}

/** The proposal to move the Legacy subscribers to a plan the admin picks, or `null` when there are none. */
export function proposeLegacyMove(): ProposalArguments | null {
  const subscribers = findLegacySubscribers();
  const targets: readonly Plan[] = listActivePlans();
  if (subscribers.length === 0 || targets.length === 0) {
    return null;
  }
  return {
    title: `Move ${plural(subscribers.length, 'Legacy subscriber', 'Legacy subscribers')} to a current plan`,
    warning: null,
    isDestructive: false,
    planChoice: targets.map((plan) => ({ id: plan.id, name: plan.name })),
    operations: subscribers.map((candidate, index) => toMovePlan(candidate, index, targets)),
  };
}

/** The proposal to disable every user who has not accepted their invitation, or `null` when there is none. */
export function proposeInvitationsDisabled(): ProposalArguments | null {
  const users = findPendingInvitations();
  if (users.length === 0) {
    return null;
  }
  return {
    title: `Disable ${plural(users.length, 'pending invitation', 'pending invitations')}`,
    warning: null,
    isDestructive: false,
    planChoice: null,
    operations: users.map((user, index) => ({
      id: operationId(index),
      change: { kind: 'set-user-status', userId: user.id, before: 'invited', after: 'disabled' },
      target: { label: user.name, to: userLink(user.email) },
      current: USER_STATUS_LABELS.invited,
      next: USER_STATUS_LABELS.disabled,
      pricing: null,
    })),
  };
}
