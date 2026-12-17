import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { OtpField } from '@workspace/ds/otp-field';

import { InlineForm } from '../shared/inline-form';
import { SECURITY_ACTION_PATH } from './security-card';

const CODE_LENGTH = 6;
const SLOTS = Array.from({ length: CODE_LENGTH }, (_, index) => index);

/** The inline form that turns on two-step verification with a code. It closes itself once it is on. */
export function AddTwoStepForm({ onClose }: { onClose: () => void }): React.JSX.Element {
  return (
    <InlineForm actionPath={SECURITY_ACTION_PATH} submitLabel="Turn on" onClose={onClose}>
      {(errors) => (
        <>
          <Input type="hidden" name="intent" value="add-two-step" />
          <Field.Root invalid={errors.code !== undefined}>
            <Field.Header>
              <Field.Label>Add two-step verification</Field.Label>
              <Field.Description>Enter the code from your authenticator app.</Field.Description>
            </Field.Header>
            <OtpField.Root name="code" length={CODE_LENGTH} autoFocus>
              <OtpField.Group>
                {SLOTS.map((slot) => <OtpField.Input key={slot} />)}
              </OtpField.Group>
            </OtpField.Root>
            <Field.Error>{errors.code}</Field.Error>
          </Field.Root>
        </>
      )}
    </InlineForm>
  );
}
