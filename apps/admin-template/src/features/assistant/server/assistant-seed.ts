import { CHANGED_SINCE_PROPOSED } from '../../../lib/action';
import { listAllSubscriptions } from '../../billing/server/subscription-store.server';
import { type Organization, ORGANIZATION_STATUS_LABELS } from '../../organizations/model/organization';
import { listAllOrganizations } from '../../organizations/server/organization-store.server';
import { STATUS_LABELS as USER_STATUS_LABELS, type User } from '../../users/model/user';
import { findCurrentUser, listAllUsers } from '../../users/server/user-store.server';
import { type ActivityEntry, type ActivityState, toActivityEntry } from '../model/activity';
import { type Conversation, toConversationId, type Turn } from '../model/conversation';
import {
  createProposal,
  type OperationPlan,
  type OperationStatus,
  type Proposal,
  type ProposalArguments,
  PROPOSE_CHANGES,
  toOutput,
} from '../model/proposal';
import type { FunctionCallItem, MessageItem, ToolCallItem, ToolName } from '../model/responses';
import { findScript, type ScriptId } from '../model/scripts';
import type { ResultLink } from '../model/tool-result';
import { describePlan, orgLink, userLink } from './proposals.server';
import { buildAnswer } from './scripted-answers.server';

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = 60_000;
const MS_PER_HOUR = 3_600_000;
const PAST_DUE_MINUTES_AGO = 25;
const MRR_HOURS_AGO = 5;
const INVITATIONS_HOURS_AGO = 30;
const SUSPENSION_HOURS_AGO = 2;
const REJECTION_HOURS_AGO = 7;
const DISABLING_HOURS_AGO = 50;
const RUN_SECONDS = 4;

type Sample = Readonly<{ scriptId: ScriptId, ageMs: number }>;

/** Each conversation holds one finished lookup, taken from the records as they are at the seed. */
const LOOKUP_SAMPLES: readonly Sample[] = [
  { scriptId: 'past-due', ageMs: PAST_DUE_MINUTES_AGO * MS_PER_MINUTE },
  { scriptId: 'mrr-by-plan', ageMs: MRR_HOURS_AGO * MS_PER_HOUR },
  { scriptId: 'pending-invitations', ageMs: INVITATIONS_HOURS_AGO * MS_PER_HOUR },
];

function toLookupConversation({ scriptId, ageMs }: Sample, number: number, now: number): Conversation {
  const { label } = findScript(scriptId);
  const id = toConversationId(number);
  const turn: Turn = {
    id: `${id}-turn-1`,
    message: label,
    scriptId,
    answer: { status: 'completed', items: buildAnswer(scriptId) },
  };
  return { id, title: label, updatedAt: new Date(now - ageMs).toISOString(), turns: [turn], proposals: [] };
}

/** What happened to one operation of a seeded proposal. */
type Outcome = Readonly<{ operation: OperationPlan, status: Extract<OperationStatus, 'done' | 'failed' | 'rejected'>, error: string | null }>;

/** The lookup step that found what the proposal is about. */
type SampleLookup = Readonly<{
  name: ToolName
  args: Readonly<Record<string, string>>
  title: string
  link: ResultLink
  records: readonly Readonly<{ id: string, title: string, detail: string, to: string }>[]
}>;

type ProposalSample = Readonly<{
  scriptId: ScriptId
  lookup: SampleLookup
  ageMs: number
  text: string
  title: string
  outcomes: readonly Outcome[]
}>;

const ACTIVITY_STATES: Readonly<Record<Outcome['status'], ActivityState>> = {
  done: 'done',
  failed: 'failed',
  rejected: 'rejected',
};

function toArguments(title: string, outcomes: readonly Outcome[]): ProposalArguments {
  return {
    title,
    warning: null,
    isDestructive: false,
    planChoice: null,
    operations: outcomes.map(({ operation }) => operation),
  };
}

function toMessage(id: string, text: string): MessageItem {
  return {
    type: 'message',
    id,
    role: 'assistant',
    status: 'completed',
    content: [{ type: 'output_text', text, annotations: [], logprobs: [] }],
  };
}

function toLookupCall(number: number, { name, args, title, link, records }: SampleLookup): ToolCallItem {
  return {
    type: 'octo:tool_call',
    id: `call_seed_lookup_${number}`,
    name,
    arguments: JSON.stringify(args),
    status: 'completed',
    result: { type: 'records', title, records, link },
  };
}

type Seeded = Readonly<{ conversation: Conversation, activity: readonly ActivityEntry[] }>;

/** A finished conversation with one decided proposal, and the activity entries of its decision. */
function toProposalConversation(sample: ProposalSample, number: number, now: number): Seeded {
  const { scriptId, ageMs, text, title, outcomes, lookup } = sample;
  const id = toConversationId(number);
  const callId = `call_seed_${number}`;
  const plan = toArguments(title, outcomes);
  const call: FunctionCallItem = {
    type: 'function_call',
    id: `fc_seed_${number}`,
    call_id: callId,
    name: PROPOSE_CHANGES,
    arguments: JSON.stringify(plan),
    status: 'completed',
  };
  const created = createProposal(callId, plan);
  const operations = created.operations.map((operation, index) => ({
    ...operation,
    status: outcomes[index].status,
    error: outcomes[index].error,
  }));
  const proposal: Proposal = { ...created, operations, output: toOutput({ ...created, operations }, `fco_seed_${number}`) };
  const { label } = findScript(scriptId);
  const decidedAt = new Date(now - ageMs).toISOString();
  const turn: Turn = {
    id: `${id}-turn-1`,
    message: label,
    scriptId,
    answer: { status: 'completed', items: [toLookupCall(number, lookup), toMessage(`msg_seed_${number}`, text), call] },
  };
  const finishedAt = new Date(now - ageMs + RUN_SECONDS * MS_PER_SECOND).toISOString();
  const approver = findCurrentUser().name;
  const activity = outcomes.map((outcome): ActivityEntry => {
    const decision = { callId, conversationId: id, approver, decidedAt, state: 'waiting' } as const;
    const entry = toActivityEntry(decision, outcome.operation, null);
    return {
      ...entry,
      state: ACTIVITY_STATES[outcome.status],
      error: outcome.error,
      finishedAt: outcome.status === 'rejected' ? null : finishedAt,
    };
  });
  return { conversation: { id, title: label, updatedAt: decidedAt, turns: [turn], proposals: [proposal] }, activity };
}

function byName(left: { name: string }, right: { name: string }): number {
  return left.name.localeCompare(right.name);
}

function toSuspension(organization: Organization): OperationPlan {
  return {
    id: 'operation-1',
    change: { kind: 'set-org-status', orgId: organization.id, before: 'active', after: 'suspended' },
    target: { label: organization.name, to: orgLink(organization.id) },
    current: ORGANIZATION_STATUS_LABELS.active,
    next: ORGANIZATION_STATUS_LABELS.suspended,
    pricing: null,
  };
}

function toDisabling(user: User, index: number): OperationPlan {
  return {
    id: `operation-${index + 1}`,
    change: { kind: 'set-user-status', userId: user.id, before: 'invited', after: 'disabled' },
    target: { label: user.name, to: userLink(user.email) },
    current: USER_STATUS_LABELS.invited,
    next: USER_STATUS_LABELS.disabled,
    pricing: null,
  };
}

const ORGANIZATIONS_LINK: ResultLink = { label: 'All organizations', to: '/admin/organizations' };
const INVITED_USERS_LINK: ResultLink = { label: 'Open users', to: '/admin/users?status=invited' };

function toOrganizationRecord(organization: Organization): SampleLookup['records'][number] {
  const subscription = listAllSubscriptions().find(({ orgId }) => orgId === organization.id);
  const plan = subscription === undefined ? 'No subscription' : describePlan(subscription);
  return { id: organization.id, title: organization.name, detail: plan, to: orgLink(organization.id) };
}

/**
 * The decided proposals of a fresh store. Each is built from records that are in the state its outcome leaves them in,
 * so a done suspension names an organization that is suspended and a rejected one names one that is still active.
 * A sample whose records are missing is left out.
 */
function findProposalSamples(): readonly ProposalSample[] {
  const organizations = [...listAllOrganizations()].sort(byName);
  const pastDueOrgIds = new Set(
    listAllSubscriptions().filter((subscription) => subscription.status === 'past_due').map((subscription) => subscription.orgId),
  );
  const suspended = organizations.find((organization) => organization.status === 'suspended');
  const pastDue = organizations.find((organization) => organization.status === 'active' && pastDueOrgIds.has(organization.id));
  const users = [...listAllUsers()].filter((user) => user.id !== findCurrentUser().id).sort(byName);
  const disabled = users.find((user) => user.status === 'disabled');
  const accepted = users.find((user) => user.status === 'active');
  const samples: ProposalSample[] = [];
  if (suspended !== undefined) {
    samples.push({
      scriptId: 'suspend-top-mrr',
      lookup: {
        name: 'find_suspension_candidate',
        args: {},
        title: 'Organization to suspend',
        link: ORGANIZATIONS_LINK,
        records: [toOrganizationRecord(suspended)],
      },
      ageMs: SUSPENSION_HOURS_AGO * MS_PER_HOUR,
      text: `I proposed suspending ${suspended.name}, and it is suspended now.`,
      title: `Suspend ${suspended.name}`,
      outcomes: [{ operation: toSuspension(suspended), status: 'done', error: null }],
    });
  }
  if (pastDue !== undefined) {
    samples.push({
      scriptId: 'suspend-past-due',
      lookup: {
        name: 'find_past_due_organizations',
        args: {},
        title: 'Organizations to suspend',
        link: ORGANIZATIONS_LINK,
        records: [toOrganizationRecord(pastDue)],
      },
      ageMs: REJECTION_HOURS_AGO * MS_PER_HOUR,
      text: `${pastDue.name} is past due. I proposed suspending it, but the proposal was rejected, so nothing changed.`,
      title: `Suspend ${pastDue.name}`,
      outcomes: [{ operation: toSuspension(pastDue), status: 'rejected', error: null }],
    });
  }
  if (disabled !== undefined && accepted !== undefined) {
    samples.push({
      scriptId: 'disable-invitations',
      lookup: {
        name: 'find_pending_invitations',
        args: { status: 'invited' },
        title: 'Invitations to disable',
        link: INVITED_USERS_LINK,
        records: [disabled, accepted].map((user) => (
          { id: user.id, title: user.name, detail: user.email, to: userLink(user.email) }
        )),
      },
      ageMs: DISABLING_HOURS_AGO * MS_PER_HOUR,
      text: 'Two invitations were pending. I proposed disabling both. One was disabled; the other person accepted '
        + 'meanwhile, so that change was refused.',
      title: 'Disable 2 pending invitations',
      outcomes: [
        { operation: toDisabling(disabled, 0), status: 'done', error: null },
        { operation: toDisabling(accepted, 1), status: 'failed', error: CHANGED_SINCE_PROPOSED },
      ],
    });
  }
  return samples;
}

/** The conversations and activity entries of a fresh store. */
type SeedAssistant = Readonly<{ conversations: Conversation[], activity: ActivityEntry[] }>;

export function createSeedAssistant(now: number): SeedAssistant {
  const lookups = LOOKUP_SAMPLES.map((sample, index) => toLookupConversation(sample, index + 1, now));
  const proposals = findProposalSamples().map((sample, index) => (
    toProposalConversation(sample, lookups.length + index + 1, now)
  ));
  return {
    conversations: [...lookups, ...proposals.map(({ conversation }) => conversation)],
    activity: proposals.flatMap(({ activity }) => activity),
  };
}
