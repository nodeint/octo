import { TextButton } from '@workspace/ds';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Media } from '@workspace/ds/media';
import { Text } from '@workspace/ds/text';

import { type ConnectedAccount, CONNECTION_PROVIDERS, PROVIDER_LABELS } from '../../../../users/model/user';
import { RowMenu } from '../shared/row-menu';
import { SectionRow, SectionValue } from '../shared/section-row';
import type { ProfileEdit } from './profile-editor';

type ConnectionsRowProps = Readonly<{
  accounts: readonly ConnectedAccount[]
  isMobile: boolean
  onEdit: (edit: ProfileEdit) => void
}>;

export function ConnectionsRow({ accounts, isMobile, onEdit }: ConnectionsRowProps): React.JSX.Element {
  const connected = new Set(accounts.map((account) => account.provider));
  const available = CONNECTION_PROVIDERS.filter((provider) => !connected.has(provider));

  return (
    <SectionRow label="Connected accounts" isMobile={isMobile}>
      {accounts.map(({ provider, email }) => (
        <SectionValue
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
        </SectionValue>
      ))}
      {available.length > 0 && (
        <SectionValue>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger
              render={<TextButton variant="subtle" />}
            >
              + Connect account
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
        </SectionValue>
      )}
    </SectionRow>
  );
}
