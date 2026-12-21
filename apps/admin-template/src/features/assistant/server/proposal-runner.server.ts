import { RuleError } from '../../../lib/action';
import { cancelSubscription, changeSubscription } from '../../billing/server/subscription-store.server';
import { setOrganizationStatus } from '../../organizations/server/organization-store.server';
import { findPlan } from '../../plans/server/plan-store.server';
import { setUserStatuses } from '../../users/server/user-store.server';
import {
  approvePicked,
  type Change,
  findOperation,
  isDecided,
  isSettled,
  type OperationState,
  parseProposalArguments,
  type Proposal,
  rejectAll,
  setOperation,
  toOutput,
} from '../model/proposal';
import type { FunctionCallItem } from '../model/responses';
import { findProposal, type ProposalRecord, saveProposal } from './assistant-store.server';

const GENERAL_FAILURE = 'This change could not be made. Try again.';

function requireProposal(conversationId: string, callId: string): ProposalRecord {
  const found = findProposal(conversationId, callId);
  if (found === undefined) {
    // No proposal exists for an answer that was stopped or failed, or for an unknown call.
    throw new RuleError('This proposal cannot be decided.');
  }
  return found;
}

/** Saves the proposal, with its `function_call_output` once nothing is left to run. */
function save(conversationId: string, proposal: Proposal): void {
  const isFinal = isSettled(proposal) && proposal.output === null;
  saveProposal(conversationId, isFinal ? { ...proposal, output: toOutput(proposal, `fco_${crypto.randomUUID()}`) } : proposal);
}

export type Decision =
  | Readonly<{ kind: 'reject' }>
  | Readonly<{ kind: 'approve', picked: ReadonlySet<string>, planId: string | null }>;

/**
 * Turns the pending operations of a proposal to their decided states. It reads and writes in one synchronous step, so
 * two requests cannot both decide the same proposal.
 */
export function decideProposal(conversationId: string, callId: string, decision: Decision): void {
  const { proposal, callItem } = requireProposal(conversationId, callId);
  if (isDecided(proposal)) {
    throw new RuleError('This proposal has already been decided.');
  }
  if (decision.kind === 'reject') {
    save(conversationId, rejectAll(proposal));
    return;
  }
  const { picked, planId } = decision;
  if (picked.size === 0) {
    throw new RuleError('Pick at least one change to approve.');
  }
  if (![...picked].every((id) => findOperation(proposal, id) !== undefined)) {
    throw new RuleError('This proposal has no such change.');
  }
  requireChoice(callItem, planId);
  save(conversationId, approvePicked(proposal, picked, planId));
}

/** A proposal with a plan choice needs one of the plans it offered, and one that can still be chosen now. */
function requireChoice(callItem: FunctionCallItem, planId: string | null): void {
  const { planChoice } = parseProposalArguments(callItem.arguments) ?? { planChoice: null };
  if (planChoice === null) {
    if (planId !== null) {
      throw new RuleError('This proposal has no plan to pick.');
    }
    return;
  }
  if (planId === null) {
    throw new RuleError('Pick a plan.');
  }
  if (!planChoice.some((option) => option.id === planId) || findPlan(planId)?.status !== 'active') {
    throw new RuleError('This plan cannot be picked.');
  }
}

function apply(change: Change, planId: string | null): Promise<unknown> {
  switch (change.kind) {
    case 'set-org-status':
      return setOrganizationStatus(change.orgId, change.after, change.before);
    case 'cancel-subscription':
      return cancelSubscription(change.subscriptionId, change.before);
    case 'change-plan':
      if (planId === null) {
        throw new RuleError('No plan was picked.');
      }
      return changeSubscription(change.subscriptionId, { planId, interval: change.before.interval }, change.before);
    case 'set-user-status':
      return setUserStatuses(
        [{ id: change.userId, status: change.after }],
        [{ id: change.userId, status: change.before }],
      );
    default: {
      const unreachable: never = change;
      throw new Error(`Unknown change ${JSON.stringify(unreachable)}.`);
    }
  }
}

function toFailure(error: unknown): string {
  if (error instanceof RuleError) {
    return error.message;
  }
  console.error('An approved change failed.', error);
  return GENERAL_FAILURE;
}

function requireChange(record: ProposalRecord, operationId: string): Change {
  const plan = parseProposalArguments(record.callItem.arguments);
  const operation = plan?.operations.find((candidate) => candidate.id === operationId);
  if (operation === undefined) {
    throw new RuleError('This proposal has no such change.');
  }
  return operation.change;
}

/**
 * Runs one approved operation with the values saved in the proposal. It turns to `running` before its first wait, so a
 * second request for it is refused. A failure is the operation's final state and does not stop the others.
 */
export async function runOperation(conversationId: string, callId: string, operationId: string): Promise<void> {
  const record = requireProposal(conversationId, callId);
  const operation = findOperation(record.proposal, operationId);
  if (operation?.status !== 'approved') {
    throw new RuleError('This change is not waiting to run.');
  }
  const change = requireChange(record, operationId);
  const running: OperationState = { ...operation, status: 'running' };
  save(conversationId, setOperation(record.proposal, running));
  let finished: OperationState;
  try {
    await apply(change, operation.planId);
    finished = { ...running, status: 'done' };
  } catch (error) {
    finished = { ...running, status: 'failed', error: toFailure(error) };
  }
  // The proposal is read again: other operations may have finished during the wait.
  const latest = findProposal(conversationId, callId);
  if (latest !== undefined) {
    save(conversationId, setOperation(latest.proposal, finished));
  }
}
