import * as React from 'react';
import { useNavigate, useRevalidator } from 'react-router';

import { NEW_CHAT_PATH } from '../model/paths';
import { postAction } from './post-action';

export type ConversationActions = Readonly<{
  isBusy: boolean
  /** Each returns the reason it was refused, or `null` when it was done. */
  rename: (conversationId: string, title: string) => Promise<string | null>
  remove: (conversationId: string) => Promise<string | null>
}>;

/**
 * Renames and deletes conversations. Deleting the open one leads to a new chat; the list is read again after each
 * change, so it shows the result.
 */
export function useConversationActions(currentId: string | null): ConversationActions {
  const { revalidate } = useRevalidator();
  const navigate = useNavigate();
  const [isBusy, setBusy] = React.useState(false);

  const send = React.useCallback(async (fields: Record<string, string>): Promise<string | null> => {
    setBusy(true);
    const outcome = await postAction(fields);
    setBusy(false);
    if (outcome.ok && fields.intent === 'delete' && fields.conversationId === currentId) {
      await navigate(NEW_CHAT_PATH, { replace: true });
    }
    await revalidate();
    return outcome.ok ? null : outcome.message;
  }, [currentId, navigate, revalidate]);

  const rename = React.useCallback(
    (conversationId: string, title: string) => send({ intent: 'rename', conversationId, title }),
    [send],
  );
  const remove = React.useCallback(
    (conversationId: string) => send({ intent: 'delete', conversationId }),
    [send],
  );
  return { isBusy, rename, remove };
}
