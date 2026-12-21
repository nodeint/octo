import { randomUUID } from 'node:crypto';

import { formatMoney } from '../../plans/model/plan-money';
import { type ProposalArguments, PROPOSE_CHANGES } from '../model/proposal';
import type { FunctionCallItem, MessageItem, OutputItem, ToolCallItem } from '../model/responses';
import { GENERAL_REPLY, type ScriptId } from '../model/scripts';
import type { ToolResult } from '../model/tool-result';
import {
  type Lookup,
  lookupAttentionOrganizations,
  lookupAttentionSummary,
  lookupMrrByPlan,
  lookupOpenInvoices,
  lookupPastDueSubscriptions,
  lookupPendingInvitations,
} from './lookups.server';
import {
  lookupCancellationCandidate,
  lookupSuspensionCandidate,
  proposeCancellation,
  proposeSuspension,
} from './proposals.server';

type ScriptPlan = Readonly<{
  /** Runs when the answer is built, so each answer reads the stores as they are then. */
  lookups: readonly (() => Lookup)[]
  /** The text of the answer, from what the lookups found. */
  reply: (results: readonly ToolResult[]) => string
  /** Runs right after the lookups, in the same step, so the proposal is made from what they read. */
  propose?: () => ProposalArguments | null
}>;

const ID_HEX_LENGTH = 24;

function newId(prefix: string): string {
  return `${prefix}_${randomUUID().replaceAll('-', '').slice(0, ID_HEX_LENGTH)}`;
}

function isResultOf<Type extends ToolResult['type']>(
  result: ToolResult | undefined,
  type: Type,
): result is Extract<ToolResult, { type: Type }> {
  return result?.type === type;
}

function requireResult<Type extends ToolResult['type']>(
  results: readonly ToolResult[],
  index: number,
  type: Type,
): Extract<ToolResult, { type: Type }> {
  const result = results.at(index);
  if (!isResultOf(result, type)) {
    throw new Error(`The script expected a ${type} result at step ${index + 1}.`);
  }
  return result;
}

function plural(count: number, one: string, many: string): string {
  return `${count} ${count === 1 ? one : many}`;
}

function replyForAttention(results: readonly ToolResult[]): string {
  const [pastDue, trialing, suspended] = requireResult(results, 0, 'figures').figures.map((figure) => Number(figure.value));
  if (pastDue + suspended === 0) {
    return `Nothing is past due or suspended. ${plural(trialing, 'trial is', 'trials are')} running.`;
  }
  return `${plural(pastDue, 'subscription is', 'subscriptions are')} past due, `
    + `${plural(suspended, 'organization is', 'organizations are')} suspended and `
    + `${plural(trialing, 'trial is', 'trials are')} running. These organizations need a look first.`;
}

function replyForPastDue(results: readonly ToolResult[]): string {
  const { total } = requireResult(results, 0, 'table');
  if (total === 0) {
    return 'No subscriptions are past due.';
  }
  return `${plural(total, 'subscription is', 'subscriptions are')} past due. They are listed below.`;
}

function replyForMrr(results: readonly ToolResult[]): string {
  const { points, total } = requireResult(results, 0, 'chart');
  const largest = points.at(0);
  if (largest === undefined) {
    return 'No plan has recurring revenue yet.';
  }
  return `MRR is ${formatMoney(total)} a month across ${plural(points.length, 'plan', 'plans')}. `
    + `${largest.label} is the largest at ${formatMoney(largest.value)}.`;
}

function replyForInvoices(results: readonly ToolResult[]): string {
  const { total } = requireResult(results, 0, 'table');
  return total === 0 ? 'No invoices are open.' : `${plural(total, 'invoice is', 'invoices are')} open.`;
}

function replyForInvitations(results: readonly ToolResult[]): string {
  const { total } = requireResult(results, 0, 'table');
  return total === 0
    ? 'Everyone has accepted their invitation.'
    : `${plural(total, 'person has', 'people have')} not accepted their invitation yet.`;
}

function replyForSuspension(results: readonly ToolResult[]): string {
  const record = requireResult(results, 0, 'records').records.at(0);
  return record === undefined
    ? 'No active organization is past due, so there is nothing to suspend.'
    : `${record.title} is past due and has the highest MRR (${record.detail}). I propose suspending it. `
      + 'Nothing changes until you approve.';
}

function replyForCancellation(results: readonly ToolResult[]): string {
  const record = requireResult(results, 0, 'records').records.at(0);
  return record === undefined
    ? 'No suspended organization has a subscription left to cancel.'
    : `${record.title} is suspended and still has a subscription (${record.detail}). I propose canceling it. `
      + 'Nothing changes until you approve.';
}

const PLANS: Readonly<Record<ScriptId, ScriptPlan>> = {
  attention: { lookups: [lookupAttentionSummary, lookupAttentionOrganizations], reply: replyForAttention },
  'past-due': { lookups: [lookupPastDueSubscriptions], reply: replyForPastDue },
  'mrr-by-plan': { lookups: [lookupMrrByPlan], reply: replyForMrr },
  'open-invoices': { lookups: [lookupOpenInvoices], reply: replyForInvoices },
  'pending-invitations': { lookups: [lookupPendingInvitations], reply: replyForInvitations },
  'suspend-top-mrr': { lookups: [lookupSuspensionCandidate], reply: replyForSuspension, propose: proposeSuspension },
  'cancel-suspended': { lookups: [lookupCancellationCandidate], reply: replyForCancellation, propose: proposeCancellation },
};

function toToolCall(lookup: Lookup): ToolCallItem {
  return {
    type: 'octo:tool_call',
    id: newId('call'),
    name: lookup.name,
    arguments: JSON.stringify(lookup.args),
    status: 'completed',
    result: lookup.result,
  };
}

function toMessage(text: string): MessageItem {
  return { type: 'message', id: newId('msg'), role: 'assistant', status: 'completed', content: [{ type: 'output_text', text, annotations: [], logprobs: [] }] };
}

function toFunctionCall(plan: ProposalArguments): FunctionCallItem {
  return {
    type: 'function_call',
    id: newId('fc'),
    call_id: newId('call'),
    name: PROPOSE_CHANGES,
    arguments: JSON.stringify(plan),
    status: 'completed',
  };
}

/**
 * The finished answer to a script, or the general reply for `null`. It reads the stores now. The responder reveals
 * these items one event at a time.
 */
export function buildAnswer(scriptId: ScriptId | null): readonly OutputItem[] {
  if (scriptId === null) {
    return [toMessage(GENERAL_REPLY)];
  }
  const plan = PLANS[scriptId];
  const calls = plan.lookups.map((lookup) => toToolCall(lookup()));
  const results = calls.flatMap((call) => (call.result === null ? [] : [call.result]));
  const proposal = plan.propose?.() ?? null;
  return [...calls, toMessage(plan.reply(results)), ...(proposal === null ? [] : [toFunctionCall(proposal)])];
}
