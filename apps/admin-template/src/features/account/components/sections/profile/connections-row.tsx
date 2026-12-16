import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { Media } from '@workspace/ds/media';
import { Text } from '@workspace/ds/text';

import { type ConnectedAccount, CONNECTION_PROVIDERS, PROVIDER_LABELS } from '../../../../users/model/user';
import type { ProfileEdit } from './profile-editor';
import { ProfileRow, ProfileValue } from './profile-row';
import { RowMenu } from './row-menu';

type ConnectionsRowProps = Readonly<{
  accounts: readonly ConnectedAccount[]
  isMobile: boolean
  onEdit: (edit: ProfileEdit) => void
}>;

export function ConnectionsRow({ accounts, isMobile, onEdit }: ConnectionsRowProps): React.JSX.Element {
  const connected = new Set(accounts.map((account) => account.provider));
  const available = CONNECTION_PROVIDERS.filter((provider) => !connected.has(provider));

  return (
    <ProfileRow label="Connected accounts" isMobile={isMobile}>
      {accounts.map(({ provider, email }) => (
        <ProfileValue
          key={provider}
          action={(
            <RowMenu label={`Actions for ${PROVIDER_LABELS[provider]}`}>
              <DropdownMenu.Item variant="destructive" onClick={() => onEdit({ kind: 'disconnect', provider })}>
                Disconnect
              </DropdownMenu.Item>
            </RowMenu>
          )}
        >
          <Media size="sm" radius="adaptive" aria-hidden>
            <Text variant="label-sm">{PROVIDER_LABELS[provider].charAt(0)}</Text>
          </Media>
          <Text variant="body">{PROVIDER_LABELS[provider]}</Text>
          <Text variant="body" emphasis="muted" overflow="break">{email}</Text>
        </ProfileValue>
      ))}
      {available.length > 0 && (
        <ProfileValue>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger variant="ghost" size="sm" flush="start">
              <Icon name="plus" />
              Connect account
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Positioner>
                <DropdownMenu.Popup>
                  <DropdownMenu.Content>
                    {available.map((provider) => (
                      <DropdownMenu.Item key={provider} onClick={() => onEdit({ kind: 'connect', provider })}>
                        {PROVIDER_LABELS[provider]}
                      </DropdownMenu.Item>
                    ))}
                  </DropdownMenu.Content>
                </DropdownMenu.Popup>
              </DropdownMenu.Positioner>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </ProfileValue>
      )}
    </ProfileRow>
  );
}
