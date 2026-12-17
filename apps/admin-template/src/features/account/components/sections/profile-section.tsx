import { Badge } from '@workspace/ds/badge';
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { useMediaQuery } from '@workspace/ds/media-query';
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
import { ProfileRow, ProfileValue } from './profile/profile-row';

/** The width below which the settings dialog is full screen. */
const MOBILE_QUERY = '(width < 40rem)';

type ProfileGroup = 'profile' | 'phones' | 'connections';

/** The row that a change belongs to, which is the row its popover opens over. */
const EDIT_GROUP = {
  'update-profile': 'profile',
  'add-phone': 'phones',
  'remove-phone': 'phones',
  'connect': 'connections',
  'disconnect': 'connections',
} as const satisfies Record<ProfileEdit['kind'], ProfileGroup>;

export function ProfileSection({ user }: { user: User }): React.JSX.Element {
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const [edit, setEdit] = React.useState<ProfileEdit | null>(null);
  const close = React.useCallback(() => setEdit(null), []);

  function renderGroup(group: ProfileGroup, row: React.ReactNode): React.ReactNode {
    const groupEdit = edit !== null && EDIT_GROUP[edit.kind] === group ? edit : null;
    return <ProfilePopover edit={groupEdit} user={user} onClose={close}>{row}</ProfilePopover>;
  }

  return (
    <Stack gap="0">
      {renderGroup('profile', (
        <ProfileRow label="Profile" isMobile={isMobile}>
          <ProfileValue
            action={isMobile ? undefined : <UpdateButton onClick={() => setEdit({ kind: 'update-profile' })} />}
          >
            <UserAvatar user={user} size="lg" />
            <Text variant="body" overflow="break">{user.name}</Text>
          </ProfileValue>
          {isMobile && (
            <ProfileValue>
              <UpdateButton isFlush onClick={() => setEdit({ kind: 'update-profile' })} />
            </ProfileValue>
          )}
        </ProfileRow>
      ))}
      <Separator orientation="horizontal" />
      <ProfileRow label="Email address" isMobile={isMobile}>
        <ProfileValue>
          <Text variant="body" overflow="break">{user.email}</Text>
          <Badge variant="primary">Primary</Badge>
        </ProfileValue>
      </ProfileRow>
      <Separator orientation="horizontal" />
      {renderGroup('phones', <PhoneRow phones={user.phones} isMobile={isMobile} onEdit={setEdit} />)}
      <Separator orientation="horizontal" />
      {renderGroup('connections', (
        <ConnectionsRow accounts={user.connectedAccounts} isMobile={isMobile} onEdit={setEdit} />
      ))}
    </Stack>
  );
}

function UpdateButton({ isFlush = false, onClick }: { isFlush?: boolean, onClick: () => void }): React.JSX.Element {
  return (
    <Button variant="subtle" flush={isFlush ? 'start' : undefined} onClick={onClick}>
      Update profile
      <Icon name="edit" />
    </Button>
  );
}
