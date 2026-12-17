import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { OtpField } from '@workspace/ds/otp-field';
import { Spinner } from '@workspace/ds/spinner';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { TextButton } from '@workspace/ds/text-button';

import { toErrors } from './profile-card';
import { PROFILE_ACTION_PATH, useProfileSubmit } from './use-profile-submit';

const CODE_LENGTH = 6;
const SLOTS = Array.from({ length: CODE_LENGTH }, (_, index) => index);

type VerifyPhoneFormProps = Readonly<{
  phone: string
  onClose: () => void
}>;

/** The inline form that verifies a phone number with the code sent to it. It closes itself once verified. */
export function VerifyPhoneForm({ phone, onClose }: VerifyPhoneFormProps): React.JSX.Element {
  const fetcher = useProfileSubmit(onClose);
  const resendFetcher = useProfileSubmit();
  const isSaving = fetcher.state !== 'idle';
  const errors = toErrors(fetcher.data);

  function resend(): void {
    void resendFetcher.submit({ intent: 'resend-phone-code', phone }, { method: 'post', action: PROFILE_ACTION_PATH });
  }

  return (
    <Box pt="xs">
      <Stack<'form'> render={<fetcher.Form method="post" action={PROFILE_ACTION_PATH} />} bordered radius="lg" p="lg" gap="md">
        <Input type="hidden" name="intent" value="verify-phone" />
        <Input type="hidden" name="phone" value={phone} />
        <Field.Root invalid={errors.code !== undefined}>
          <Field.Header>
            <Field.Label>Verify phone number</Field.Label>
            <Field.Description>Enter the verification code sent to {phone}</Field.Description>
          </Field.Header>
          <OtpField.Root name="code" length={CODE_LENGTH} autoFocus>
            <OtpField.Group>
              {SLOTS.map((slot) => <OtpField.Input key={slot} />)}
            </OtpField.Group>
          </OtpField.Root>
          <Field.Error>{errors.code}</Field.Error>
        </Field.Root>
        <Text variant="description">
          Didn&apos;t receive code?{' '}
          <TextButton variant="muted" underline="hover" disabled={resendFetcher.state !== 'idle'} onClick={resend}>
            Resend
          </TextButton>
        </Text>
        <Stack orientation="horizontal" gap="sm" style={{ justifyContent: 'flex-end' }}>
          <Button variant="ghost" disabled={isSaving} onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contrast" disabled={isSaving}>
            {isSaving ? <Spinner /> : null}
            Verify
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
