import { Field } from '@workspace/ds/field';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { InputGroup } from '@workspace/ds/input-group';
import { SensitiveInput } from '@workspace/ds/sensitive-input';

type PasswordFieldProps = {
  id: string;
  name: string;
  label: string;
  autoComplete: 'current-password' | 'new-password';
  description?: string;
  /** Shown at the end of the label row, such as a "Forgot your password?" link. */
  labelAction?: React.ReactNode;
};

/** A labelled password input with a show/hide toggle. */
export function PasswordField({
  id,
  name,
  label,
  autoComplete,
  description,
  labelAction,
}: PasswordFieldProps): React.ReactElement {
  return (
    <Field.Root>
      <Flex.Root align="center" justify="space-between">
        <Field.Label htmlFor={id}>{label}</Field.Label>
        {labelAction}
      </Flex.Root>
      <SensitiveInput.Root>
        <SensitiveInput.Input id={id} name={name} autoComplete={autoComplete} required />
        <InputGroup.Addon align="inline-end">
          <SensitiveInput.Toggle aria-label="Show password">
            {({ isRevealed }) => <Icon name={isRevealed ? 'eye-off' : 'eye'} />}
          </SensitiveInput.Toggle>
        </InputGroup.Addon>
      </SensitiveInput.Root>
      {description && <Field.Description>{description}</Field.Description>}
    </Field.Root>
  );
}
