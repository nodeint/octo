import { Button } from '@workspace/ds/button';

import { SettingsRow } from '../settings-dialog/settings-row';
import { SettingsSection } from '../settings-dialog/settings-section';

export function SecuritySection(): React.JSX.Element {
  return (
    <SettingsSection title="Security">
      <SettingsRow
        label="Password"
        value="••••••••••"
        action={<Button variant="outline" size="sm" disabled>Change</Button>}
      />
      <SettingsRow label="Active sessions" value="This device" />
    </SettingsSection>
  );
}
