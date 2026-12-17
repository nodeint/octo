import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';

import { InlineForm } from '../shared/inline-form';
import { SECURITY_ACTION_PATH } from './security-card';

/** The inline form that adds a passkey. It closes itself once the passkey is saved. */
export function AddPasskeyForm({ onClose }: { onClose: () => void }): React.JSX.Element {
  return (
    <InlineForm actionPath={SECURITY_ACTION_PATH} submitLabel="Add" onClose={onClose}>
      {(errors) => (
        <>
          <Input type="hidden" name="intent" value="add-passkey" />
          <Field.Root invalid={errors.name !== undefined}>
            <Field.Label>Passkey name</Field.Label>
            <Input name="name" placeholder="Chrome on Mac" autoFocus />
            <Field.Error>{errors.name}</Field.Error>
          </Field.Root>
        </>
      )}
    </InlineForm>
  );
}
