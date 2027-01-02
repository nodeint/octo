import { AppShell } from '@workspace/ds/app-shell';
import { Sidebar } from '@workspace/ds/sidebar';

import { PageHeader } from '../../components/page-header';
import { ChatHistorySidebar } from '../../features/chat-history';

export default function Chat(): React.ReactElement {
  return (
    <Sidebar.Provider mobileBelow="lg">
      <AppShell.Root fit="parent">
        <AppShell.Body>
          <ChatHistorySidebar />
          <AppShell.Page>
            <PageHeader />
            <AppShell.Main align="center" padding="lg" />
          </AppShell.Page>
        </AppShell.Body>
      </AppShell.Root>
    </Sidebar.Provider>
  );
}
