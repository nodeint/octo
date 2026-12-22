import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { OtpField } from '@workspace/ds/otp-field';
import { Text } from '@workspace/ds/text';
import { TextButton } from '@workspace/ds/text-button';

import { InlineForm } from '../shared/inline-form';
import { PROFILE_ACTION_PATH, useProfileSubmit } from './use-profile-submit';

const CODE_LENGTH = 6;
const SLOTS = Array.from({ length: CODE_LENGTH }, (_, index) => index);

type VerifyPhoneFormProps = Readonly<{
  phone: string
  onClose: () => void
}>;

/** The inline form that verifies a phone number with the code sent to it. It closes itself once verified. */
export function VerifyPhoneForm({ phone, onClose }: VerifyPhoneFormProps): React.JSX.Element {
  const resendFetcher = useProfileSubmit();

  function resend(): void {
    void resendFetcher.submit({ intent: 'resend-phone-code', phone }, { method: 'post', action: PROFILE_ACTION_PATH });
  }

  return (
    <InlineForm actionPath={PROFILE_ACTION_PATH} submitLabel="Verify" onClose={onClose}>
      {(errors) => (
        <>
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
            <TextButton variant="subtle" underline="hover" disabled={resendFetcher.state !== 'idle'} onClick={resend}>
              Resend
            </TextButton>
          </Text>
        </>
      )}
    </InlineForm>
  );
}
