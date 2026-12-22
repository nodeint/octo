import { Collapsible } from '@workspace/ds/collapsible';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { TextButton } from '@workspace/ds/text-button';
import * as React from 'react';

import type { Passkey } from '../../../../users/model/user';
import { RowMenu } from '../shared/row-menu';
import { SectionRow, SectionValue } from '../shared/section-row';
import { AddPasskeyForm } from './add-passkey-form';
import { formatTime } from './format-time';
import type { SecurityEdit } from './security-editor';

type PasskeyRowProps = Readonly<{
  passkeys: readonly Passkey[]
  isMobile: boolean
  onEdit: (edit: SecurityEdit) => void
}>;

export function PasskeyRow({ passkeys, isMobile, onEdit }: PasskeyRowProps): React.JSX.Element {
  const [isAdding, setIsAdding] = React.useState(false);

  return (
    <SectionRow label="Passkey" isMobile={isMobile}>
      {passkeys.map((passkey) => (
        <SectionValue
          key={passkey.id}
          action={(
            <RowMenu label={`Actions for ${passkey.name}`}>
              <DropdownMenu.Item onClick={() => onEdit({ kind: 'rename-passkey', passkey })}>Rename</DropdownMenu.Item>
              <DropdownMenu.Item variant="destructive" onClick={() => onEdit({ kind: 'remove-passkey', passkey })}>
                Remove passkey
              </DropdownMenu.Item>
            </RowMenu>
          )}
        >
          <Stack gap="0">
            <Text variant="body-sm">{passkey.name}</Text>
            <Text variant="body-sm" emphasis="muted">Created: {formatTime(passkey.createdAt)}</Text>
            <Text variant="body-sm" emphasis="muted">
              Last used: {passkey.lastUsedAt === null ? 'Never' : formatTime(passkey.lastUsedAt)}
            </Text>
          </Stack>
        </SectionValue>
      ))}
      <Collapsible.Root open={isAdding} onOpenChange={setIsAdding}>
        <SectionValue>
          <Collapsible.Trigger render={<TextButton variant="subtle" />}>
            + Add a passkey
          </Collapsible.Trigger>
        </SectionValue>
        <Collapsible.Panel>
          <AddPasskeyForm onClose={() => setIsAdding(false)} />
        </Collapsible.Panel>
      </Collapsible.Root>
    </SectionRow>
  );
}
