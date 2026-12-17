import { Button } from '@workspace/ds/button';
import { Popover } from '@workspace/ds/popover';
import { Spinner } from '@workspace/ds/spinner';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import type { ProfileActionResult } from '../../../model/profile';
import { PROFILE_ACTION_PATH, useProfileSubmit } from './use-profile-submit';

type ProfileCardProps = Readonly<{
  title: string
  submitLabel: string
  isDestructive?: boolean
  /** Holds the submit back while the form is not ready, such as while a picture is being read. */
  isBusy?: boolean
  onClose: () => void
  /** The fields of the form. It gets the errors of the last submit. */
  children: (errors: ProfileErrors) => React.ReactNode
}>;

type ProfileErrors = Extract<ProfileActionResult, { ok: false }>['fieldErrors'];

export function toErrors(result: ProfileActionResult | undefined): ProfileErrors {
  return result?.ok === false ? result.fieldErrors : {};
}

/** The form inside a row's popover. It closes itself once the change is saved. */
export function ProfileCard(props: ProfileCardProps): React.JSX.Element {
  const { title, submitLabel, isDestructive = false, isBusy = false, onClose, children } = props;
  const fetcher = useProfileSubmit(onClose);
  const isSaving = fetcher.state !== 'idle';

  return (
    <Stack<'form'> render={<fetcher.Form method="post" action={PROFILE_ACTION_PATH} />} gap="md">
      <Popover.Title render={<Text variant="label" />}>{title}</Popover.Title>
      {children(toErrors(fetcher.data))}
      <Stack orientation="horizontal" gap="sm" style={{ justifyContent: 'flex-end' }}>
        <Button variant="ghost" disabled={isSaving} onClick={onClose}>Cancel</Button>
        <Button type="submit" variant={isDestructive ? 'destructive' : 'contrast'} disabled={isSaving || isBusy}>
          {isSaving ? <Spinner /> : null}
          {submitLabel}
        </Button>
      </Stack>
    </Stack>
  );
}
