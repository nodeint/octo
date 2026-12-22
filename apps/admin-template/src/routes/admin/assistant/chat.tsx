import { Outlet, type ShouldRevalidateFunctionArgs, useParams, useRouteLoaderData, useSearchParams } from 'react-router';

import type { ShellHandle } from '../../../components/route-shell';
import { ChatView } from '../../../features/assistant/components/chat-view';
import type { ConversationSummary } from '../../../features/assistant/model/conversation';
import { NEW_CHAT_PATH } from '../../../features/assistant/model/paths';
import { listConversations } from '../../../features/assistant/server/assistant-store.server';
import type { Route } from './+types/chat';
import type { ConversationData } from './conversation';

/** The chat fills the main area and scrolls its thread, so the list and the composer stay in place. */
export const handle = { shell: 'frame' } satisfies ShellHandle;

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Assistant' }];
}

export function loader(): { conversations: readonly ConversationSummary[], now: number } {
  return { conversations: listConversations(), now: Date.now() };
}

/**
 * Moving between chats keeps the list, which the page already holds. A revalidation of the same page, which a finished
 * answer asks for, reloads it so the list shows the new conversation.
 */
export function shouldRevalidate(args: ShouldRevalidateFunctionArgs): boolean {
  const { currentUrl, nextUrl, formMethod, defaultShouldRevalidate } = args;
  const isMovingBetweenChats = currentUrl.pathname !== nextUrl.pathname
    && currentUrl.pathname.startsWith(CHAT_PATH) && nextUrl.pathname.startsWith(CHAT_PATH) && formMethod === undefined;
  return !isMovingBetweenChats && defaultShouldRevalidate;
}

const CHAT_PATH = NEW_CHAT_PATH;
const DEMO_ERROR = 'answer-error';

/** The chat owns the stream, so it stays mounted when a new chat moves to its saved path. */
export default function Chat({ loaderData }: Route.ComponentProps): React.JSX.Element {
  const { conversationId } = useParams();
  const [searchParams] = useSearchParams();
  const child = useRouteLoaderData<ConversationData>('routes/admin/assistant/conversation');
  return (
    <>
      <ChatView
        conversations={loaderData.conversations}
        now={loaderData.now}
        currentId={conversationId ?? null}
        conversation={conversationId === undefined ? undefined : child?.conversation}
        isDemoError={searchParams.get('demo') === DEMO_ERROR}
      />
      <Outlet />
    </>
  );
}
