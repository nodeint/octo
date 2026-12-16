import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { Text } from '@workspace/ds/text';

import { type ConnectionProvider, PROVIDER_LABELS, type User } from '../../../../users/model/user';
import { ProfileCard } from './profile-card';
import { UpdateProfileCard } from './update-profile-card';

/** What is being changed. One card is open at a time. */
export type ProfileEdit =
  | Readonly<{ kind: 'update-profile' }>
  | Readonly<{ kind: 'add-phone' }>
  | Readonly<{ kind: 'remove-phone', phone: string }>
  | Readonly<{ kind: 'connect', provider: ConnectionProvider }>
  | Readonly<{ kind: 'disconnect', provider: ConnectionProvider }>;

type ProfileEditorProps = Readonly<{
  edit: ProfileEdit
  user: User
  onClose: () => void
}>;

/** The card for one change to the profile. */
export function ProfileEditor({ edit, user, onClose }: ProfileEditorProps): React.JSX.Element {
  switch (edit.kind) {
    case 'update-profile': {
      return <UpdateProfileCard user={user} onClose={onClose} />;
    }
    case 'add-phone': {
      return (
        <ProfileCard title="Add phone number" submitLabel="Add" onClose={onClose}>
          {(errors) => (
            <>
              <Input type="hidden" name="intent" value="add-phone" />
              <Field.Root invalid={errors.phone !== undefined}>
                <Field.Label>Phone number</Field.Label>
                <Input name="phone" type="tel" placeholder="+84 912 345 678" autoComplete="tel" autoFocus />
                <Field.Error>{errors.phone}</Field.Error>
              </Field.Root>
            </>
          )}
        </ProfileCard>
      );
    }
    case 'remove-phone': {
      return (
        <ProfileCard title="Remove phone number" submitLabel="Remove" isDestructive onClose={onClose}>
          {() => (
            <>
              <Input type="hidden" name="intent" value="remove-phone" />
              <Input type="hidden" name="phone" value={edit.phone} />
              <Text variant="description">{edit.phone} will be removed from your account.</Text>
            </>
          )}
        </ProfileCard>
      );
    }
    case 'connect':
    case 'disconnect': {
      return <ConnectionCard edit={edit} onClose={onClose} />;
    }
    default: {
      const unreachable: never = edit;
      throw new Error(`Unhandled profile edit: ${JSON.stringify(unreachable)}`);
    }
  }
}

type ConnectionCardProps = Readonly<{
  edit: Extract<ProfileEdit, { provider: ConnectionProvider }>
  onClose: () => void
}>;

function ConnectionCard({ edit, onClose }: ConnectionCardProps): React.JSX.Element {
  const label = PROVIDER_LABELS[edit.provider];
  const isConnecting = edit.kind === 'connect';
  const verb = isConnecting ? 'Connect' : 'Disconnect';
  return (
    <ProfileCard title={`${verb} ${label}`} submitLabel={verb} isDestructive={!isConnecting} onClose={onClose}>
      {() => (
        <>
          <Input type="hidden" name="intent" value={edit.kind} />
          <Input type="hidden" name="provider" value={edit.provider} />
          <Text variant="description">
            You will {isConnecting ? 'be able to' : 'no longer be able to'} sign in with your {label} account.
          </Text>
        </>
      )}
    </ProfileCard>
  );
}
