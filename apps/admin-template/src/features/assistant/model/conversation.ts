import type { Proposal } from './proposal';
import type { OutputItem } from './responses';
import type { ScriptId } from './scripts';

/**
 * - `in_progress`: streaming.
 * - `completed`: fully received.
 * - `cancelled`: stopped, or the browser went away. Keeps what was sent so far.
 * - `failed`: the script threw, or the connection dropped.
 */
export type Answer =
  | Readonly<{ status: 'in_progress' | 'completed' | 'cancelled', items: readonly OutputItem[] }>
  | Readonly<{ status: 'failed', items: readonly OutputItem[], reason: string }>;

/** One message of the admin and the answer to it. */
export type Turn = Readonly<{
  id: string
  message: string
  /** `null` for text from the field. */
  scriptId: ScriptId | null
  answer: Answer
}>;

export type Conversation = Readonly<{
  id: string
  title: string
  /** ISO time of the last change; the list sorts by it. */
  updatedAt: string
  turns: readonly Turn[]
  /** The decisions on the proposals in the answers, one per `propose_changes` call of a completed answer. */
  proposals: readonly Proposal[]
}>;

export type ConversationSummary = Readonly<Pick<Conversation, 'id' | 'title' | 'updatedAt'>>;

/** The most recent answer, or `undefined` for a conversation without turns. */
export function findLastTurn(conversation: Conversation): Turn | undefined {
  return conversation.turns.at(-1);
}

/** Whether the conversation is waiting for an answer to finish. */
export function isAnswering(conversation: Conversation): boolean {
  return findLastTurn(conversation)?.answer.status === 'in_progress';
}

const ID_DIGITS = 3;

/** The id of the conversation with this number: `conversation-001`. */
export function toConversationId(number: number): string {
  return `conversation-${String(number).padStart(ID_DIGITS, '0')}`;
}

const TITLE_LENGTH = 48;

/** The title a conversation starts with: its first message, cut to fit the list. */
export function toTitle(message: string): string {
  const text = message.replaceAll(/\s+/gu, ' ').trim();
  return text.length > TITLE_LENGTH ? `${text.slice(0, TITLE_LENGTH - 1).trimEnd()}…` : text;
}

export const MAX_TITLE_LENGTH = 80;

/** The title as the list shows it: one line, with no spaces at its ends. */
export function normalizeTitle(text: string): string {
  return text.replaceAll(/\s+/gu, ' ').trim();
}

/** Why a normalized title cannot be used, or `null` when it can. */
export function explainTitle(title: string): string | null {
  if (title === '') {
    return 'Give the conversation a title.';
  }
  return title.length > MAX_TITLE_LENGTH ? `Keep the title to ${MAX_TITLE_LENGTH} characters or fewer.` : null;
}
