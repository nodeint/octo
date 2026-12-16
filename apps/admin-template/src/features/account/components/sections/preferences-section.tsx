import { Button } from '@workspace/ds/button';

import { SettingsRow } from '../settings-dialog/settings-row';
import { SettingsSection } from '../settings-dialog/settings-section';

export function PreferencesSection(): React.JSX.Element {
  return (
    <SettingsSection title="Preferences">
      <SettingsRow
        label="Theme"
        value="System"
        action={<Button variant="outline" size="sm" disabled>Change</Button>}
      />
    </SettingsSection>
  );
}
