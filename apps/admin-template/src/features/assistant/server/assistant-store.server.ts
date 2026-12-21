import { getMockStore } from '../../../lib/mock-store.server';
import { AnswerRefusal, type AnswerRequest } from '../model/answer-request';
import {
  type Answer,
  type Conversation,
  type ConversationSummary,
  isAnswering,
  toConversationId,
  toTitle,
  type Turn,
} from '../model/conversation';
import { createSeedConversations } from './assistant-seed';

type Store = { conversations: Conversation[], nextNumber: number };

declare module '../../../lib/mock-store.server' {
  interface MockStores {
    assistant: Store
  }
}

function getStore(): Store {
  return getMockStore('assistant', () => {
    const conversations = createSeedConversations(Date.now());
    return { conversations, nextNumber: conversations.length + 1 };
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
    store.conversations.unshift({ id, title: toTitle(message), updatedAt, turns: [turn] });
  } else {
    replaceConversation({ ...existing, updatedAt, turns: [...existing.turns, turn] });
  }
  return { conversationId: id, turnId: turn.id };
}

/** Saves the answer of a turn. A conversation that no longer exists is skipped: nobody is left to read it. */
export function saveAnswer(turn: StartedTurn, answer: Answer, now: number): void {
  const { conversationId, turnId } = turn;
  const conversation = findConversation(conversationId);
  if (conversation === undefined) {
    return;
  }
  replaceConversation({
    ...conversation,
    updatedAt: new Date(now).toISOString(),
    turns: conversation.turns.map((turn) => (turn.id === turnId ? { ...turn, answer } : turn)),
  });
}
