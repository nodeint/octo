import { AppShell } from '@workspace/ds/app-shell';
import { Sidebar } from '@workspace/ds/sidebar';

import { PageHeader } from '../../components/page-header';

export default function Home(): React.ReactElement {
  return (
    <Sidebar.Provider mobileBelow="lg">
      <AppShell.Root fit="parent">
        <AppShell.Body>
          <AppShell.Page>
            <PageHeader />
            <AppShell.Main align="center" padding="lg" />
          </AppShell.Page>
        </AppShell.Body>
      </AppShell.Root>
    </Sidebar.Provider>
  );
}
