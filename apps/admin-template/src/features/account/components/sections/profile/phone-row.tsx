import { Badge } from '@workspace/ds/badge';
import { Button } from '@workspace/ds/button';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { Text } from '@workspace/ds/text';

import type { ProfileEdit } from './profile-editor';
import { ProfileRow, ProfileValue } from './profile-row';
import { RowMenu } from './row-menu';
import { PROFILE_ACTION_PATH, useProfileSubmit } from './use-profile-submit';

type PhoneRowProps = Readonly<{
  phones: readonly string[]
  isMobile: boolean
  onEdit: (edit: ProfileEdit) => void
}>;

export function PhoneRow({ phones, isMobile, onEdit }: PhoneRowProps): React.JSX.Element {
  const fetcher = useProfileSubmit();

  function setPrimary(phone: string): void {
    void fetcher.submit({ intent: 'set-primary-phone', phone }, { method: 'post', action: PROFILE_ACTION_PATH });
  }

  return (
    <ProfileRow label="Phone numbers" isMobile={isMobile}>
      {phones.map((phone, index) => (
        <ProfileValue
          key={phone}
          action={(
            <RowMenu label={`Actions for ${phone}`}>
              {index > 0 && (
                <DropdownMenu.Item disabled={fetcher.state !== 'idle'} onClick={() => setPrimary(phone)}>
                  Set as primary
                </DropdownMenu.Item>
              )}
              <DropdownMenu.Item variant="destructive" onClick={() => onEdit({ kind: 'remove-phone', phone })}>
                Remove phone number
              </DropdownMenu.Item>
            </RowMenu>
          )}
        >
          <Text variant="body" numeric>{phone}</Text>
          {index === 0 && <Badge>Primary</Badge>}
        </ProfileValue>
      ))}
      <ProfileValue>
        <Button variant="ghost" size="sm" flush="start" onClick={() => onEdit({ kind: 'add-phone' })}>
          <Icon name="plus" />
          Add phone number
        </Button>
      </ProfileValue>
    </ProfileRow>
  );
}
