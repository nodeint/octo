import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { Spinner } from '@workspace/ds/spinner';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { toErrors } from './profile-card';
import { PROFILE_ACTION_PATH, useProfileSubmit } from './use-profile-submit';

type AddPhoneFormProps = Readonly<{
  onClose: () => void
}>;

/** The inline form that adds a phone number. It closes itself once the number is saved. */
export function AddPhoneForm({ onClose }: AddPhoneFormProps): React.JSX.Element {
  const fetcher = useProfileSubmit(onClose);
  const isSaving = fetcher.state !== 'idle';
  const errors = toErrors(fetcher.data);

  return (
    <Box pt="xs">
      <Stack<'form'> render={<fetcher.Form method="post" action={PROFILE_ACTION_PATH} />} bordered radius="lg" p="lg" gap="md">
        <Stack gap="xs">
          <Text variant="label">Add phone number</Text>
          <Text variant="description">
            A text message containing a verification code will be sent to this phone number.
            Message and data rates may apply.
          </Text>
        </Stack>
        <Input type="hidden" name="intent" value="add-phone" />
        <Field.Root invalid={errors.phone !== undefined}>
          <Field.Label>Phone number</Field.Label>
          <Input name="phone" type="tel" placeholder="+84 912 345 678" autoComplete="tel" autoFocus />
          <Field.Error>{errors.phone}</Field.Error>
        </Field.Root>
        <Stack orientation="horizontal" gap="sm" style={{ justifyContent: 'flex-end' }}>
          <Button variant="ghost" disabled={isSaving} onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contrast" disabled={isSaving}>
            {isSaving ? <Spinner /> : null}
            Add
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
