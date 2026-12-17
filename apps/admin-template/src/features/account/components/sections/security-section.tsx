import { Separator } from '@workspace/ds/separator';
import { Stack } from '@workspace/ds/stack';
import * as React from 'react';

import type { User } from '../../../users/model/user';
import { DevicesRow } from './security/devices-row';
import { PasskeyRow } from './security/passkey-row';
import { PasswordRow } from './security/password-row';
import { type SecurityEdit, SecurityEditor } from './security/security-editor';
import { TwoStepRow } from './security/two-step-row';
import { RowPopover } from './shared/row-popover';
import { useIsMobile } from './shared/use-is-mobile';

type SecurityGroup = 'password' | 'passkeys' | 'two-step' | 'devices';

/** The row that a change belongs to, which is the row its popover opens over. */
const EDIT_GROUP = {
  'update-password': 'password',
  'rename-passkey': 'passkeys',
  'remove-passkey': 'passkeys',
  'remove-two-step': 'two-step',
  'sign-out-device': 'devices',
} as const satisfies Record<SecurityEdit['kind'], SecurityGroup>;

export function SecuritySection({ user }: { user: User }): React.JSX.Element {
  const isMobile = useIsMobile();
  const { security } = user;
  const [edit, setEdit] = React.useState<SecurityEdit | null>(null);
  const close = React.useCallback(() => setEdit(null), []);

  function renderGroup(group: SecurityGroup, row: React.ReactNode): React.ReactNode {
    const groupEdit = edit !== null && EDIT_GROUP[edit.kind] === group ? edit : null;
    return (
      <RowPopover
        edit={groupEdit}
        onClose={close}
        renderEdit={(shown) => <SecurityEditor edit={shown} onClose={close} />}
      >
        {row}
      </RowPopover>
    );
  }

  return (
    <Stack gap="0">
      {renderGroup('password', <PasswordRow isMobile={isMobile} onEdit={setEdit} />)}
      <Separator orientation="horizontal" />
      {renderGroup('passkeys', <PasskeyRow passkeys={security.passkeys} isMobile={isMobile} onEdit={setEdit} />)}
      <Separator orientation="horizontal" />
      {renderGroup('two-step', (
        <TwoStepRow isEnabled={security.isTwoStepEnabled} isMobile={isMobile} onEdit={setEdit} />
      ))}
      <Separator orientation="horizontal" />
      {renderGroup('devices', <DevicesRow devices={security.devices} isMobile={isMobile} onEdit={setEdit} />)}
    </Stack>
  );
}
