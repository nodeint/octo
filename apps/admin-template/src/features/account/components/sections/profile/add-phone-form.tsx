import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { InlineForm } from '../shared/inline-form';
import { PROFILE_ACTION_PATH } from './use-profile-submit';

type AddPhoneFormProps = Readonly<{
  onClose: () => void
}>;

/** The inline form that adds a phone number. It closes itself once the number is saved. */
export function AddPhoneForm({ onClose }: AddPhoneFormProps): React.JSX.Element {
  return (
    <InlineForm actionPath={PROFILE_ACTION_PATH} submitLabel="Add" onClose={onClose}>
      {(errors) => (
        <>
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
        </>
      )}
    </InlineForm>
  );
}
