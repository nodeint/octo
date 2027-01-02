import { Button } from '@workspace/ds/button';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { InputGroup } from '@workspace/ds/input-group';
import { Kbd } from '@workspace/ds/kbd';
import { Sidebar } from '@workspace/ds/sidebar';
import { Stack } from '@workspace/ds/stack';
import { useState } from 'react';

import { CHAT_HISTORY_GROUPS, type ChatHistoryGroup } from '../model/chat-history-groups';

const DEFAULT_CHAT_ID = 'q4-revenue';

type GroupSectionProps = {
  group: ChatHistoryGroup;
  selectedId: string;
  onSelect: (id: string) => void;
};

type ChatItemActionsProps = {
  chatTitle: string;
  onOpen: () => void;
};

function ChatItemActions({ chatTitle, onOpen }: ChatItemActionsProps): React.ReactElement {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger variant="ghost" shape="icon" size="sm" aria-label={`Actions for ${chatTitle}`}>
        <Icon name="more-horizontal" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Positioner side="right" align="start">
          <DropdownMenu.Popup>
            <DropdownMenu.Content>
              <DropdownMenu.Item onClick={onOpen}>Open</DropdownMenu.Item>
              <DropdownMenu.Item>Edit</DropdownMenu.Item>
              <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
              <DropdownMenu.Item>Copy link</DropdownMenu.Item>
              <DropdownMenu.Item>Archive</DropdownMenu.Item>
              <DropdownMenu.Separator />
              <DropdownMenu.Item variant="destructive">Delete</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Popup>
        </DropdownMenu.Positioner>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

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
                <Sidebar.ButtonAddon align="end" revealOnHover>
                  <ChatItemActions chatTitle={item.title} onOpen={() => onSelect(item.id)} />
                </Sidebar.ButtonAddon>
              </Sidebar.Button>
            </Sidebar.MenuItem>
          );
        })}
      </Sidebar.Menu>
    </Sidebar.Group>
  );
}

/**
 * The chats of the signed-in user, grouped by age. It reads the sidebar state of the `Sidebar.Provider` above it,
 * so the page that renders it (the `/chat` route) owns its open and closed state.
 */
export function ChatHistorySidebar(): React.ReactElement {
  const [selectedId, setSelectedId] = useState(DEFAULT_CHAT_ID);

  return (
    <Sidebar.Root label="Chat history" size="md" layout="floating" my="lg" bordered>
      <Sidebar.Header overflow="visible">
        <Stack orientation="vertical" width="full">
          <Stack orientation="horizontal" gap="sm" align="center">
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
