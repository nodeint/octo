import { Button } from '@workspace/ds/button';
import { Dialog } from '@workspace/ds/dialog';
import { Field } from '@workspace/ds/field';
import { Float } from '@workspace/ds/float';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { Spinner } from '@workspace/ds/spinner';
import { Switch } from '@workspace/ds/switch';
import * as React from 'react';

import { ROLE_LABELS, type User, USER_ROLES, type UserRole } from '../../model/user';
import type { DraftErrors } from '../../model/user-rules';
import { OptionSelect } from '../../shared/option-select';

const EDIT_HINT = 'Change the name or role of this user.';
const ADD_HINT = 'They get an invitation and can sign in once they accept it.';

const ROLE_OPTIONS = USER_ROLES.map((role) => ({ label: ROLE_LABELS[role], value: role }));

export type UserFormValues = Readonly<{ name: string, email: string, role: UserRole, sendInvite: boolean }>;

type UserFormDialogProps = {
  /** The user being edited, or `null` to create one. */
  user: User | null
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  errors: DraftErrors
  isSubmitting: boolean
  onSubmit: (values: UserFormValues) => void
};

/** The create and edit form in a dialog. Its fields start over each time the dialog opens. */
export function UserFormDialog(props: UserFormDialogProps): React.JSX.Element {
  const { user, isOpen, onOpenChange, errors, isSubmitting, onSubmit } = props;
  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Content width="md">
            <UserFormBody user={user} errors={errors} isSubmitting={isSubmitting} onSubmit={onSubmit} />
            <Float placement="top-end" inside offset="sm">
              <Dialog.CloseButton><Icon name="x" /></Dialog.CloseButton>
            </Float>
          </Dialog.Content>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

type UserFormBodyProps = Pick<UserFormDialogProps, 'user' | 'errors' | 'isSubmitting' | 'onSubmit'>;

type UserFormFieldsProps = Readonly<{
  isEditing: boolean
  errors: DraftErrors
  values: UserFormValues
  onChange: (values: UserFormValues) => void
  onEnter: () => void
}>;

function UserFormFields({ isEditing, errors, values, onChange, onEnter }: UserFormFieldsProps): React.JSX.Element {
  function submitOnEnter(event: React.KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      onEnter();
    }
  }

  return (
    <Field.Group>
      <Field.Root invalid={errors.name !== undefined}>
        <Field.Label htmlFor="user-form-name">Name</Field.Label>
        <Input
          id="user-form-name"
          value={values.name}
          onValueChange={(name) => onChange({ ...values, name })}
          onKeyDown={submitOnEnter}
          placeholder="Ada Lovelace"
          autoComplete="off"
        />
        <Field.Error>{errors.name}</Field.Error>
      </Field.Root>
      <Field.Root invalid={errors.email !== undefined}>
        <Field.Label htmlFor="user-form-email">Email</Field.Label>
        <Input
          id="user-form-email"
          type="email"
          value={values.email}
          onValueChange={(email) => onChange({ ...values, email })}
          onKeyDown={submitOnEnter}
          placeholder="ada@acme.test"
          autoComplete="off"
          readOnly={isEditing}
        />
        {isEditing ? <Field.Description>The email of an existing user cannot be changed.</Field.Description> : null}
        <Field.Error>{errors.email}</Field.Error>
      </Field.Root>
      <Field.Root invalid={errors.role !== undefined}>
        <Field.Label htmlFor="user-form-role">Role</Field.Label>
        <OptionSelect
          id="user-form-role"
          options={ROLE_OPTIONS}
          value={values.role}
          onValueChange={(role) => onChange({ ...values, role })}
          width="full"
        />
        <Field.Error>{errors.role}</Field.Error>
      </Field.Root>
      {isEditing ? null : <InviteSwitch values={values} onChange={onChange} />}
    </Field.Group>
  );
}

function InviteSwitch({ values, onChange }: Pick<UserFormFieldsProps, 'values' | 'onChange'>): React.JSX.Element {
  return (
    <Field.Root orientation="horizontal">
      <Field.Header>
        <Field.Label htmlFor="user-form-invite">Send invitation email</Field.Label>
        <Field.Description>Turn off to add the user without notifying them.</Field.Description>
      </Field.Header>
      <Switch.Root
        id="user-form-invite"
        checked={values.sendInvite}
        onCheckedChange={(sendInvite) => onChange({ ...values, sendInvite })}
      />
    </Field.Root>
  );
}

function UserFormBody({ user, errors, isSubmitting, onSubmit }: UserFormBodyProps): React.JSX.Element {
  const isEditing = user !== null;
  const [values, setValues] = React.useState<UserFormValues>({
    name: user?.name ?? '',
    email: user?.email ?? '',
    role: user?.role ?? 'viewer',
    sendInvite: true,
  });

  function submit(): void {
    if (!isSubmitting) {
      onSubmit(values);
    }
  }

  return (
    <>
      <Dialog.Header>
        <Dialog.HeaderContent>
          <Dialog.Title>{isEditing ? 'Edit user' : 'Add user'}</Dialog.Title>
          <Dialog.Description>
            {isEditing ? EDIT_HINT : ADD_HINT}
          </Dialog.Description>
        </Dialog.HeaderContent>
      </Dialog.Header>
      <Dialog.Body>
        <UserFormFields isEditing={isEditing} errors={errors} values={values} onChange={setValues} onEnter={submit} />
      </Dialog.Body>
      <Dialog.Footer>
        <Dialog.Close>Cancel</Dialog.Close>
        <Button disabled={isSubmitting} onClick={submit}>
          {isSubmitting ? <Spinner /> : null}
          {isEditing ? 'Save changes' : 'Add user'}
        </Button>
      </Dialog.Footer>
    </>
  );
}
