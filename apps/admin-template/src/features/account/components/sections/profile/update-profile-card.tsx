import { Button } from '@workspace/ds/button';
import { Field } from '@workspace/ds/field';
import { Grid } from '@workspace/ds/grid';
import { Input } from '@workspace/ds/input';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';

import type { User } from '../../../../users/model/user';
import { UserAvatar } from '../../../../users/shared/user-identity';
import { ProfileCard } from './profile-card';
import { AvatarFileError, readAvatarFile } from './read-avatar-file';

type PictureState = Readonly<{
  avatarUrl: string | null
  isReading: boolean
  error: string | null
  pick: (file: File) => Promise<void>
  remove: () => void
}>;

/** The picture as it will be saved. Upload and Remove change only this until the form is submitted. */
function usePicture(initialUrl: string | null): PictureState {
  const [avatarUrl, setAvatarUrl] = React.useState(initialUrl);
  const [isReading, setIsReading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function pick(file: File): Promise<void> {
    setIsReading(true);
    setError(null);
    try {
      setAvatarUrl(await readAvatarFile(file));
    } catch (cause) {
      setError(cause instanceof AvatarFileError ? cause.message : 'The picture could not be processed. Try again.');
    } finally {
      setIsReading(false);
    }
  }

  function remove(): void {
    setAvatarUrl(null);
    setError(null);
  }

  return { avatarUrl, isReading, error, pick, remove };
}

function PictureField({ user, picture, error }: {
  user: User
  picture: PictureState
  error: string | undefined
}): React.JSX.Element {
  const inputRef = React.useRef<HTMLInputElement>(null);

  function onFileChange(): void {
    const input = inputRef.current;
    const file = input?.files?.[0];
    // Cleared, so picking the same file again after Remove still fires a change.
    if (input !== null) {
      input.value = '';
    }
    if (file !== undefined) {
      void picture.pick(file);
    }
  }

  return (
    <Field.Root invalid={error !== undefined}>
      <Stack orientation="horizontal" align="center" gap="md">
        <UserAvatar key={picture.avatarUrl} user={{ ...user, avatarUrl: picture.avatarUrl }} size="lg" />
        <Stack gap="xs" align="start">
          <Stack orientation="horizontal" gap="sm">
            <Button variant="outline" size="sm" disabled={picture.isReading} onClick={() => inputRef.current?.click()}>
              Upload
            </Button>
            {picture.avatarUrl === null ? null : (
              <Button tone="destructive" emphasis="control-ghost" size="sm" disabled={picture.isReading} onClick={picture.remove}>
                Remove
              </Button>
            )}
          </Stack>
          <Text variant="description">Recommended size 1:1, up to 10MB</Text>
        </Stack>
      </Stack>
      <Input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={onFileChange} />
      <Field.Error>{error}</Field.Error>
    </Field.Root>
  );
}

export function UpdateProfileCard({ user, onClose }: { user: User, onClose: () => void }): React.JSX.Element {
  const picture = usePicture(user.avatarUrl);
  return (
    <ProfileCard title="Update profile" submitLabel="Save" isBusy={picture.isReading} onClose={onClose}>
      {(errors) => (
        <>
          <Input type="hidden" name="intent" value="update-profile" />
          {/* Outside the field: inside one, Base UI treats it as the field's control and its value is lost. */}
          <Input type="hidden" name="avatar" value={picture.avatarUrl ?? ''} />
          <PictureField user={user} picture={picture} error={picture.error ?? errors.avatar} />
          <Grid columns={{ base: 1, sm: 2 }} gap="md">
            <Field.Root invalid={errors.firstName !== undefined}>
              <Field.Label>First name</Field.Label>
              <Input name="firstName" defaultValue={user.firstName} autoComplete="given-name" autoFocus />
              <Field.Error>{errors.firstName}</Field.Error>
            </Field.Root>
            <Field.Root>
              <Field.Label>Last name</Field.Label>
              <Input name="lastName" defaultValue={user.lastName} autoComplete="family-name" />
            </Field.Root>
          </Grid>
        </>
      )}
    </ProfileCard>
  );
}
