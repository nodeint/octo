import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { Sidebar } from '@workspace/ds/sidebar';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { Link } from 'react-router';

import { RowActionsMenu } from '../../../components/row-actions-menu';
import { formatRelative } from '../../users/model/user-time';
import type { ConversationSummary } from '../model/conversation';
import { type ConversationGroup, groupConversations } from '../model/conversation-groups';
import { CONVERSATION_PATH, NEW_CHAT_PATH } from '../model/paths';

type ConversationListProps = Readonly<{
  conversations: readonly ConversationSummary[]
  /** The conversation on the page, or `null` for a new chat. */
  currentId: string | null
  now: number
  onRename: (conversation: ConversationSummary) => void
  onDelete: (conversation: ConversationSummary) => void
}>;

type RowProps = Readonly<{
  conversation: ConversationSummary
  isCurrent: boolean
  now: number
  onRename: (conversation: ConversationSummary) => void
  onDelete: (conversation: ConversationSummary) => void
}>;

function ConversationRow({ conversation, isCurrent, now, onRename, onDelete }: RowProps): React.JSX.Element {
  return (
    <Sidebar.MenuItem selected={isCurrent}>
      <Sidebar.Button>
        <List.ItemContent>
          <List.ItemTitle>
            <Sidebar.ButtonTrigger
              aria-current={isCurrent ? 'page' : undefined}
              title={`${conversation.title} · ${formatRelative(conversation.updatedAt, now)}`}
              render={<Link to={`${CONVERSATION_PATH}/${conversation.id}`} />}
            >
              <Sidebar.ButtonLabel>{conversation.title}</Sidebar.ButtonLabel>
            </Sidebar.ButtonTrigger>
          </List.ItemTitle>
        </List.ItemContent>
        <Sidebar.ButtonAddon revealOnHover>
          <RowActionsMenu
            subject={conversation.title}
            actions={[
              { label: 'Rename', onSelect: () => onRename(conversation) },
              { label: 'Delete', onSelect: () => onDelete(conversation) },
            ]}
          />
        </Sidebar.ButtonAddon>
      </Sidebar.Button>
    </Sidebar.MenuItem>
  );
}

type GroupSectionProps = Readonly<Omit<RowProps, 'conversation' | 'isCurrent'> & {
  group: ConversationGroup
  currentId: string | null
}>;

function ConversationGroupSection({ group, currentId, ...actions }: GroupSectionProps): React.JSX.Element {
  const labelId = `conversation-group-${group.id}`;
  return (
    <Sidebar.Group aria-labelledby={labelId}>
      <Sidebar.GroupHeader>
        <Sidebar.GroupLabel id={labelId}>{group.label}</Sidebar.GroupLabel>
      </Sidebar.GroupHeader>
      <Sidebar.Menu aria-label={group.label}>
        {group.conversations.map((conversation) => (
          <ConversationRow
            key={conversation.id}
            conversation={conversation}
            isCurrent={conversation.id === currentId}
            {...actions}
          />
        ))}
      </Sidebar.Menu>
    </Sidebar.Group>
  );
}

/**
 * The saved conversations, the latest first and grouped by age, in a sidebar of their own beside the thread, with a
 * link to start a new chat. Below `lg` the sidebar is a drawer that `Sidebar.Trigger` opens.
 */
export function ConversationList(props: ConversationListProps): React.JSX.Element {
  const { conversations, currentId, now, onRename, onDelete } = props;
  return (
    <Sidebar.Root label="Conversations">
      <Sidebar.Content>
        <Stack gap="md">
          <Sidebar.Menu aria-label="Chat">
            <Sidebar.MenuItem>
              <Sidebar.Button>
                <List.ItemContent>
                  <List.ItemTitle>
                    <Sidebar.ButtonTrigger render={<Link to={NEW_CHAT_PATH} />}>
                      <Sidebar.ButtonLabel>New chat</Sidebar.ButtonLabel>
                    </Sidebar.ButtonTrigger>
                  </List.ItemTitle>
                </List.ItemContent>
                <Sidebar.ButtonAddon>
                  <Icon name="plus" />
                </Sidebar.ButtonAddon>
              </Sidebar.Button>
            </Sidebar.MenuItem>
          </Sidebar.Menu>
          {conversations.length === 0
            ? <Text variant="body-sm" emphasis="muted">No conversations yet.</Text>
            : (
                <>
                  {groupConversations(conversations, now).map((group) => (
                    <ConversationGroupSection
                      key={group.id}
                      group={group}
                      currentId={currentId}
                      now={now}
                      onRename={onRename}
                      onDelete={onDelete}
                    />
                  ))}
                </>
              )}
        </Stack>
      </Sidebar.Content>
      <Sidebar.Rail />
    </Sidebar.Root>
  );
}
