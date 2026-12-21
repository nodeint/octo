import { Header } from '@workspace/ds/header';
import { Stack } from '@workspace/ds/stack';
import { Tabs } from '@workspace/ds/tabs';
import { Link, useLocation } from 'react-router';

import { ACTIVITY_PATH, findTab, NEW_CHAT_PATH, SCHEDULES_PATH } from '../model/paths';

/** The title and the tabs the assistant pages share. Each tab is a route of its own, so Back returns to the last. */
export function AssistantFrame({ children }: { children: React.ReactNode }): React.JSX.Element {
  const { pathname } = useLocation();
  return (
    <Stack gap="xl">
      <Header.Root size="lg">
        <Header.Content>
          <Header.Title>Assistant</Header.Title>
          <Header.Description>Ask about the business, and approve the changes it proposes.</Header.Description>
        </Header.Content>
      </Header.Root>
      <Tabs.Root value={findTab(pathname)}>
        <Stack gap="lg">
          <Tabs.List variant="line" aria-label="Assistant">
            <Tabs.Indicator />
            <Tabs.Tab value="chat" render={<Link to={NEW_CHAT_PATH} />}>Chat</Tabs.Tab>
            <Tabs.Tab value="activity" render={<Link to={ACTIVITY_PATH} />}>Activity</Tabs.Tab>
            <Tabs.Tab value="schedules" render={<Link to={SCHEDULES_PATH} />}>Schedules</Tabs.Tab>
          </Tabs.List>
          {children}
        </Stack>
      </Tabs.Root>
    </Stack>
  );
}
