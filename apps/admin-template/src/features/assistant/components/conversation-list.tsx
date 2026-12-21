import { Icon } from '@workspace/ds/icon';
import { LinkButton } from '@workspace/ds/link-button';
import { List } from '@workspace/ds/list';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { Link } from 'react-router';

import { RowActionsMenu } from '../../../components/row-actions-menu';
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
  onRename: (conversation: ConversationSummary) => void
  onDelete: (conversation: ConversationSummary) => void
}>;

/** The saved conversations, the latest first, with a link to start a new chat. */
export function ConversationList(props: ConversationListProps): React.JSX.Element {
  const { conversations, currentId, now, onNavigate, onRename, onDelete } = props;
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
                <List.Item key={conversation.id} active={conversation.id === currentId}>
                  <List.ItemContent>
                    <List.ItemTitle>
                      <List.ItemTrigger render={<Link to={`${CONVERSATION_PATH}/${conversation.id}`} onClick={onNavigate} />}>
                        {conversation.title}
                      </List.ItemTrigger>
                    </List.ItemTitle>
                    <List.ItemDescription>{formatRelative(conversation.updatedAt, now)}</List.ItemDescription>
                  </List.ItemContent>
                  <List.ItemAddon>
                    <RowActionsMenu
                      subject={conversation.title}
                      actions={[
                        { label: 'Rename', onSelect: () => onRename(conversation) },
                        { label: 'Delete', onSelect: () => onDelete(conversation) },
                      ]}
                    />
                  </List.ItemAddon>
                </List.Item>
              ))}
            </List.Root>
          )}
    </Stack>
  );
}
