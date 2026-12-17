import { Badge } from '@workspace/ds/badge';
import { Separator } from '@workspace/ds/separator';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';

import type { User } from '../../../users/model/user';
import { UserAvatar } from '../../../users/shared/user-identity';
import { ConnectionsRow } from './profile/connections-row';
import { PhoneRow } from './profile/phone-row';
import type { ProfileEdit } from './profile/profile-editor';
import { ProfilePopover } from './profile/profile-popover';
import { SectionActionValue } from './shared/section-action-value';
import { SectionRow, SectionValue } from './shared/section-row';
import { useIsMobile } from './shared/use-is-mobile';

type ProfileGroup = 'profile' | 'phones' | 'connections';

/** The row that a change belongs to, which is the row its popover opens over. */
const EDIT_GROUP = {
  'update-profile': 'profile',
  'remove-phone': 'phones',
  'connect': 'connections',
  'disconnect': 'connections',
} as const satisfies Record<ProfileEdit['kind'], ProfileGroup>;

export function ProfileSection({ user }: { user: User }): React.JSX.Element {
  const isMobile = useIsMobile();
  const [edit, setEdit] = React.useState<ProfileEdit | null>(null);
  const close = React.useCallback(() => setEdit(null), []);

  function renderGroup(group: ProfileGroup, row: React.ReactNode): React.ReactNode {
    const groupEdit = edit !== null && EDIT_GROUP[edit.kind] === group ? edit : null;
    return <ProfilePopover edit={groupEdit} user={user} onClose={close}>{row}</ProfilePopover>;
  }

  return (
    <Stack gap="0">
      {renderGroup('profile', (
        <SectionRow label="Profile" isMobile={isMobile}>
          <SectionActionValue
            isMobile={isMobile}
            actionLabel="Update profile"
            actionIcon="edit"
            onAction={() => setEdit({ kind: 'update-profile' })}
          >
            <UserAvatar user={user} size="lg" />
            <Text variant="body" overflow="break">{user.name}</Text>
          </SectionActionValue>
        </SectionRow>
      ))}
      <Separator orientation="horizontal" />
      <SectionRow label="Email address" isMobile={isMobile}>
        <SectionValue>
          <Text variant="body" overflow="break">{user.email}</Text>
          <Badge variant="primary">Primary</Badge>
        </SectionValue>
      </SectionRow>
      <Separator orientation="horizontal" />
      {renderGroup('phones', <PhoneRow phones={user.phones} isMobile={isMobile} onEdit={setEdit} />)}
      <Separator orientation="horizontal" />
      {renderGroup('connections', (
        <ConnectionsRow accounts={user.connectedAccounts} isMobile={isMobile} onEdit={setEdit} />
      ))}
    </Stack>
  );
}
