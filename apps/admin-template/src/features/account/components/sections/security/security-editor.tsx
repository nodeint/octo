import { Field } from '@workspace/ds/field';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { InputGroup } from '@workspace/ds/input-group';
import { SensitiveInput } from '@workspace/ds/sensitive-input';
import { Text } from '@workspace/ds/text';

import type { ActiveDevice, Passkey } from '../../../../users/model/user';
import { SecurityCard } from './security-card';


/** What is being changed. One card is open at a time. */
export type SecurityEdit =
  | Readonly<{ kind: 'update-password' }>
  | Readonly<{ kind: 'rename-passkey', passkey: Passkey }>
  | Readonly<{ kind: 'remove-passkey', passkey: Passkey }>
  | Readonly<{ kind: 'remove-two-step' }>
  | Readonly<{ kind: 'sign-out-device', device: ActiveDevice }>;

type SecurityEditorProps = Readonly<{
  edit: SecurityEdit
  onClose: () => void
}>;

/** The card for one change to the account's security. */
export function SecurityEditor({ edit, onClose }: SecurityEditorProps): React.JSX.Element {
  switch (edit.kind) {
    case 'update-password': {
      return <UpdatePasswordCard onClose={onClose} />;
    }
    case 'rename-passkey': {
      return (
        <SecurityCard title="Rename passkey" submitLabel="Save" onClose={onClose}>
          {(errors) => (
            <>
              <Input type="hidden" name="intent" value="rename-passkey" />
              <Input type="hidden" name="id" value={edit.passkey.id} />
              <NameField defaultValue={edit.passkey.name} error={errors.name} />
            </>
          )}
        </SecurityCard>
      );
    }
    case 'remove-passkey': {
      return (
        <SecurityCard title="Remove passkey" submitLabel="Remove" isDestructive onClose={onClose}>
          {() => (
            <>
              <Input type="hidden" name="intent" value="remove-passkey" />
              <Input type="hidden" name="id" value={edit.passkey.id} />
              <Text variant="description">{edit.passkey.name} will no longer sign in to your account.</Text>
            </>
          )}
        </SecurityCard>
      );
    }
    case 'remove-two-step': {
      return (
        <SecurityCard title="Remove two-step verification" submitLabel="Remove" isDestructive onClose={onClose}>
          {() => (
            <>
              <Input type="hidden" name="intent" value="remove-two-step" />
              <Text variant="description">Your account will be protected by your password and passkeys only.</Text>
            </>
          )}
        </SecurityCard>
      );
    }
    case 'sign-out-device': {
      return (
        <SecurityCard title="Sign out of device" submitLabel="Sign out" isDestructive onClose={onClose}>
          {() => (
            <>
              <Input type="hidden" name="intent" value="sign-out-device" />
              <Input type="hidden" name="id" value={edit.device.id} />
              <Text variant="description">
                {edit.device.name} ({edit.device.client}) will be signed out of your account.
              </Text>
            </>
          )}
        </SecurityCard>
      );
    }
    default: {
      const unreachable: never = edit;
      throw new Error(`Unhandled security edit: ${JSON.stringify(unreachable)}`);
    }
  }
}

function UpdatePasswordCard({ onClose }: { onClose: () => void }): React.JSX.Element {
  return (
    <SecurityCard title="Update password" submitLabel="Update" onClose={onClose}>
      {(errors) => (
        <>
          <Input type="hidden" name="intent" value="update-password" />
          <PasswordField label="Current password" name="currentPassword" autoComplete="current-password" error={errors.currentPassword} autoFocus />
          <PasswordField label="New password" name="newPassword" autoComplete="new-password" error={errors.newPassword} />
          <PasswordField label="Confirm password" name="confirmPassword" autoComplete="new-password" error={errors.confirmPassword} />
        </>
      )}
    </SecurityCard>
  );
}

type PasswordFieldProps = Readonly<{
  label: string
  name: string
  autoComplete: 'current-password' | 'new-password'
  error: string | undefined
  autoFocus?: boolean
}>;

function PasswordField({ label, name, autoComplete, error, autoFocus }: PasswordFieldProps): React.JSX.Element {
  return (
    <Field.Root invalid={error !== undefined}>
      <Field.Label>{label}</Field.Label>
      <SensitiveInput.Root>
        <SensitiveInput.Input name={name} autoComplete={autoComplete} autoFocus={autoFocus} />
        <InputGroup.Addon align="inline-end">
          <SensitiveInput.Toggle aria-label="Show password">
            {({ isRevealed }) => <Icon name={isRevealed ? 'eye-off' : 'eye'} />}
          </SensitiveInput.Toggle>
        </InputGroup.Addon>
      </SensitiveInput.Root>
      <Field.Error>{error}</Field.Error>
    </Field.Root>
  );
}

function NameField({ defaultValue, error }: { defaultValue?: string, error: string | undefined }): React.JSX.Element {
  return (
    <Field.Root invalid={error !== undefined}>
      <Field.Label>Passkey name</Field.Label>
      <Input name="name" defaultValue={defaultValue} placeholder="Chrome on Mac" autoFocus />
      <Field.Error>{error}</Field.Error>
    </Field.Root>
  );
}
