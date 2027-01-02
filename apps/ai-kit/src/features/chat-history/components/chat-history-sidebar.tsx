import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { InputGroup } from '@workspace/ds/input-group';
import { Kbd } from '@workspace/ds/kbd';
import { Sidebar } from '@workspace/ds/sidebar';
import { useState } from 'react';

import { CHAT_HISTORY_GROUPS, type ChatHistoryGroup } from '../model/chat-history-groups';
import { Flex } from '@workspace/ds/flex';
import { Stack } from '@workspace/ds/stack';

const DEFAULT_CHAT_ID = 'q4-revenue';

type GroupSectionProps = {
  group: ChatHistoryGroup;
  selectedId: string;
  onSelect: (id: string) => void;
};

function ChatHistoryGroupSection({ group, selectedId, onSelect }: GroupSectionProps): React.ReactElement {
  const labelId = `chat-history-${group.id}`;
  return (
    <Sidebar.Group aria-labelledby={labelId}>
      <Sidebar.GroupHeader>
        <Sidebar.GroupLabel id={labelId}>{group.label}</Sidebar.GroupLabel>
      </Sidebar.GroupHeader>
      <Sidebar.Menu aria-label={group.label}>
        {group.items.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <Sidebar.MenuItem key={item.id} selected={isSelected}>
              <Sidebar.Button>
                {group.pinned === true && <Sidebar.MenuIcon name="bookmark" />}
                <Sidebar.ButtonTrigger
                  aria-current={isSelected ? 'page' : undefined}
                  onClick={() => onSelect(item.id)}
                >
                  <Sidebar.ButtonLabel>{item.title}</Sidebar.ButtonLabel>
                </Sidebar.ButtonTrigger>
              </Sidebar.Button>
            </Sidebar.MenuItem>
          );
        })}
      </Sidebar.Menu>
    </Sidebar.Group>
  );
}

/**
 * The chats of the signed-in user, grouped by age, beside the icon rail. It reads the sidebar state of the
 * `Sidebar.Provider` above it, so the rail's History toggle opens and closes it.
 */
export function ChatHistorySidebar(): React.ReactElement {
  const [selectedId, setSelectedId] = useState(DEFAULT_CHAT_ID);

  return (
    <Sidebar.Root label="Chat history" size="lg" layout="floating" my="lg" bordered>
      <Sidebar.Header>
        <Stack orientation="vertical" gap="sm">
          <Stack orientation="horizontal" gap="sm" justify="space-between" align="center">
            <Sidebar.HeaderContent>
              <Sidebar.HeaderTitle>Chats</Sidebar.HeaderTitle>
            </Sidebar.HeaderContent>
            <Sidebar.HeaderAction>
              <Button variant="ghost" shape="icon" aria-label="New chat">
                <Icon name="square-pen" />
              </Button>
            </Sidebar.HeaderAction>
          </Stack>
          <InputGroup.Root variant="field" size="md">
            <Icon name="search" />
            <Input type="search" placeholder="Search chats" aria-label="Search chats" />
            <Kbd.Root>⌘K</Kbd.Root>
          </InputGroup.Root>
        </Stack>
      </Sidebar.Header>

      <Sidebar.Content>
        {CHAT_HISTORY_GROUPS.map((group) => (
          <ChatHistoryGroupSection
            key={group.id}
            group={group}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        ))}
      </Sidebar.Content>
      <Sidebar.Rail />
    </Sidebar.Root>
  );
}
