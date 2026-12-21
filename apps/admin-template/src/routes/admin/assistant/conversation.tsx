import { data } from 'react-router';

import type { Conversation } from '../../../features/assistant/model/conversation';
import { findConversation } from '../../../features/assistant/server/assistant-store.server';
import type { Route } from './+types/conversation';

const OK = 200;
const NOT_FOUND = 404;

export type ConversationData = Readonly<{ conversation: Conversation | null }>;

/** A saved conversation. An unknown id gives `null` with status 404, and the chat shows its not-found state. */
export function loader({ params }: Route.LoaderArgs): ReturnType<typeof data<ConversationData>> {
  const conversation = findConversation(params.conversationId);
  return data({ conversation: conversation ?? null }, { status: conversation === undefined ? NOT_FOUND : OK });
}

/** The chat route draws the page; this route only gives its path a match. */
export default function ConversationRoute(): null {
  return null;
}
