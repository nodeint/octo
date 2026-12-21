import { Icon } from '@workspace/ds/icon';
import { LinkButton } from '@workspace/ds/link-button';
import { List } from '@workspace/ds/list';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { Link } from 'react-router';

import { formatRelative } from '../../users/model/user-time';
import type { ConversationSummary } from '../model/conversation';
import { CONVERSATION_PATH, NEW_CHAT_PATH } from '../model/paths';

type ConversationListProps = Readonly<{
  conversations: readonly ConversationSummary[]
  /** The conversation on the page, or `null` for a new chat. */
  currentId: string | null
  now: number
  /** Called when a row is pressed, so a drawer can close. */
  onNavigate?: () => void
}>;

/** The saved conversations, the latest first, with a link to start a new chat. */
export function ConversationList(props: ConversationListProps): React.JSX.Element {
  const { conversations, currentId, now, onNavigate } = props;
  return (
    <Stack gap="sm" render={<nav aria-label="Conversations" />}>
      <LinkButton render={<Link to={NEW_CHAT_PATH} onClick={onNavigate} />}>
        <Icon name="plus" /> New chat
      </LinkButton>
      {conversations.length === 0
        ? <Text variant="body-sm" emphasis="muted">No conversations yet.</Text>
        : (
            <List.Root>
              {conversations.map((conversation) => (
                <List.ItemButton
                  key={conversation.id}
                  active={conversation.id === currentId}
                  render={<Link to={`${CONVERSATION_PATH}/${conversation.id}`} onClick={onNavigate} />}
                >
                  <List.ItemContent>
                    <List.ItemTitle>{conversation.title}</List.ItemTitle>
                    <List.ItemDescription>{formatRelative(conversation.updatedAt, now)}</List.ItemDescription>
                  </List.ItemContent>
                </List.ItemButton>
              ))}
            </List.Root>
          )}
    </Stack>
  );
}
