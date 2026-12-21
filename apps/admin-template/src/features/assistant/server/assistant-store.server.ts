import { RuleError } from '../../../lib/action';
import { getMockStore } from '../../../lib/mock-store.server';
import type { ActivityEntry } from '../model/activity';
import { AnswerRefusal, type AnswerRequest } from '../model/answer-request';
import {
  type Answer,
  type Conversation,
  type ConversationSummary,
  explainTitle,
  isAnswering,
  normalizeTitle,
  toConversationId,
  toTitle,
  type Turn,
} from '../model/conversation';
import { createProposal, parseProposalArguments, type Proposal } from '../model/proposal';
import type { FunctionCallItem } from '../model/responses';
import { createSeedAssistant } from './assistant-seed';

type Store = { conversations: Conversation[], nextNumber: number, activity: ActivityEntry[] };

declare module '../../../lib/mock-store.server' {
  interface MockStores {
    assistant: Store
  }
}

function getStore(): Store {
  return getMockStore('assistant', () => {
    const { conversations, activity } = createSeedAssistant(Date.now());
    return { conversations, nextNumber: conversations.length + 1, activity };
  });
}

function replaceConversation(updated: Conversation): void {
  const store = getStore();
  store.conversations = store.conversations.map(
    (conversation) => (conversation.id === updated.id ? updated : conversation),
  );
}

/** Every conversation, the most recently changed first. Reads without waiting. */
export function listConversations(): readonly ConversationSummary[] {
  return getStore().conversations
    .map(({ id, title, updatedAt }) => ({ id, title, updatedAt }))
    .sort((left, right) => Date.parse(right.updatedAt) - Date.parse(left.updatedAt));
}

/** The conversation with this id, or `undefined`. */
export function findConversation(id: string): Conversation | undefined {
  return getStore().conversations.find((conversation) => conversation.id === id);
}

export type StartedTurn = Readonly<{ conversationId: string, turnId: string }>;

/**
 * Adds the admin's message with an answer that is `in_progress`, in a new conversation when `conversationId` is
 * `null`. The checks and the write share one synchronous step, so two requests cannot both start an answer in the
 * same conversation.
 */
export function startTurn(request: AnswerRequest, now: number): StartedTurn {
  const { conversationId, input: message, scriptId } = request;
  const store = getStore();
  const existing = conversationId === null ? undefined : findConversation(conversationId);
  if (conversationId !== null && existing === undefined) {
    throw AnswerRefusal.notFound({
      code: 'conversation_not_found',
      message: `There is no conversation "${conversationId}".`,
      param: 'conversation',
    });
  }
  if (existing !== undefined && isAnswering(existing)) {
    throw AnswerRefusal.conflict({
      code: 'answer_in_progress',
      message: 'Another answer is still streaming in this conversation.',
      param: 'conversation',
    });
  }
  const id = existing?.id ?? toConversationId(store.nextNumber);
  const turn: Turn = {
    id: `${id}-turn-${(existing?.turns.length ?? 0) + 1}`,
    message,
    scriptId,
    answer: { status: 'in_progress', items: [] },
  };
  const updatedAt = new Date(now).toISOString();
  if (existing === undefined) {
    store.nextNumber += 1;
    store.conversations.unshift({ id, title: toTitle(message), updatedAt, turns: [turn], proposals: [] });
  } else {
    replaceConversation({ ...existing, updatedAt, turns: [...existing.turns, turn] });
  }
  return { conversationId: id, turnId: turn.id };
}

/** The proposals of a completed answer: one for each `propose_changes` call whose arguments make a proposal. */
function toProposals(items: Answer['items']): readonly Proposal[] {
  return items.flatMap((item) => {
    const plan = item.type === 'function_call' ? parseProposalArguments(item.arguments) : null;
    return item.type === 'function_call' && plan !== null ? [createProposal(item.call_id, plan)] : [];
  });
}

/** Saves the answer of a turn. A conversation that no longer exists is skipped: nobody is left to read it. */
export function saveAnswer(turn: StartedTurn, answer: Answer, now: number): void {
  const { conversationId, turnId } = turn;
  const conversation = findConversation(conversationId);
  if (conversation === undefined) {
    return;
  }
  // Only a completed answer has proposals the admin can decide (the design's Answer lifecycle).
  const proposals = answer.status === 'completed' ? [...conversation.proposals, ...toProposals(answer.items)] : conversation.proposals;
  replaceConversation({
    ...conversation,
    updatedAt: new Date(now).toISOString(),
    proposals,
    turns: conversation.turns.map((turn) => (turn.id === turnId ? { ...turn, answer } : turn)),
  });
}

export type ProposalRecord = Readonly<{
  conversation: Conversation
  proposal: Proposal
  /** The answer that holds the call must be complete for the proposal to exist, so this is always a completed one. */
  callItem: FunctionCallItem
}>;

/** The proposal of a `propose_changes` call with the call itself, or `undefined` when there is no such proposal. */
export function findProposal(conversationId: string, callId: string): ProposalRecord | undefined {
  const conversation = findConversation(conversationId);
  const proposal = conversation?.proposals.find((candidate) => candidate.callId === callId);
  const callItem = conversation?.turns
    .flatMap((turn) => turn.answer.items)
    .find((item): item is FunctionCallItem => item.type === 'function_call' && item.call_id === callId);
  return conversation === undefined || proposal === undefined || callItem === undefined
    ? undefined
    : { conversation, proposal, callItem };
}

/** Saves the new state of a proposal. A conversation or proposal that no longer exists is skipped. */
export function saveProposal(conversationId: string, proposal: Proposal): void {
  const conversation = findConversation(conversationId);
  if (conversation === undefined) {
    return;
  }
  replaceConversation({
    ...conversation,
    proposals: conversation.proposals.map((existing) => (existing.callId === proposal.callId ? proposal : existing)),
  });
}

/** Renames a conversation. Its place in the list stays, because nothing was said in it. */
export function renameConversation(id: string, title: string): void {
  const conversation = findConversation(id);
  if (conversation === undefined) {
    throw new RuleError('This conversation no longer exists.');
  }
  const normalized = normalizeTitle(title);
  const problem = explainTitle(normalized);
  if (problem !== null) {
    throw new RuleError(problem);
  }
  replaceConversation({ ...conversation, title: normalized });
}

/**
 * Deletes a conversation. Its activity entries stay without the link, and the ones still waiting become `not-run`:
 * nothing is left to run them. An operation that is already running goes on and updates its entry.
 */
export function deleteConversation(id: string): void {
  const store = getStore();
  if (findConversation(id) === undefined) {
    throw new RuleError('This conversation no longer exists.');
  }
  store.conversations = store.conversations.filter((conversation) => conversation.id !== id);
  store.activity = store.activity.map((entry) => {
    if (entry.conversationId !== id) {
      return entry;
    }
    return { ...entry, conversationId: null, state: entry.state === 'waiting' ? 'not-run' : entry.state };
  });
}

/** Every entry, the latest decision first. Entries of one decision keep the order of their operations. */
export function listActivity(): readonly ActivityEntry[] {
  return [...getStore().activity].sort((left, right) => Date.parse(right.decidedAt) - Date.parse(left.decidedAt));
}

export function addActivity(entries: readonly ActivityEntry[]): void {
  const store = getStore();
  store.activity = [...store.activity, ...entries];
}

export type ActivityProgress = Readonly<Partial<Pick<ActivityEntry, 'state' | 'error' | 'finishedAt'>>>;

/** Updates the entry of one operation. An entry that does not exist is skipped. */
export function updateActivity(callId: string, operationId: string, progress: ActivityProgress): void {
  const store = getStore();
  store.activity = store.activity.map((entry) => (
    entry.callId === callId && entry.operationId === operationId ? { ...entry, ...progress } : entry
  ));
}
