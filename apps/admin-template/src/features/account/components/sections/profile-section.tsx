import { Button } from '@workspace/ds/button';

import { ROLE_LABELS, type User } from '../../../users/model/user';
import { UserAvatar } from '../../../users/shared/user-identity';
import { SettingsRow } from '../settings-dialog/settings-row';
import { SettingsSection } from '../settings-dialog/settings-section';

export function ProfileSection({ user }: { user: User }): React.JSX.Element {
  return (
    <SettingsSection title="Profile">
      <SettingsRow
        label="Name"
        value={user.name}
        media={<UserAvatar user={user} />}
        action={<Button variant="outline" size="sm" disabled>Edit</Button>}
      />
      <SettingsRow label="Email" value={user.email} />
      <SettingsRow label="Role" value={ROLE_LABELS[user.role]} />
    </SettingsSection>
  );
}
