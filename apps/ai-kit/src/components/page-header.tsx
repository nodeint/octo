import { AppShell } from '@workspace/ds/app-shell';
import { Toolbar } from '@workspace/ds/toolbar';

import { AppearanceButton } from './appearance-button';
import { CreditsButton } from './credits-button';

/** The header of an app page. It needs a `Sidebar.Provider` above it for the appearance button. */
export function PageHeader(): React.ReactElement {
  return (
    <AppShell.Header bordered={false} justify="flex-end" p="md">
      <Toolbar.Root aria-label="Account" tone="base" layout="separated">
        <Toolbar.Group>
          <CreditsButton />
          <AppearanceButton />
        </Toolbar.Group>
      </Toolbar.Root>
    </AppShell.Header>
  );
}
