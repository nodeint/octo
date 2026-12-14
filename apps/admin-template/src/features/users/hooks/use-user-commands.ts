import * as React from 'react';

import type { UserFormValues } from '../components/dialogs/user-form-dialog';
import type { User } from '../model/user';
import { validateUserDraft } from '../model/user-rules';
import type { UserCommand } from '../shared/user-actions';
import type { UserDialogs } from './use-user-dialogs';
import type { UserMutations } from './use-user-mutations';

export type UserCommands = Readonly<{
  startForm: (user: User | null) => void
  handleCommand: (command: UserCommand, user: User) => void
  submitForm: (values: UserFormValues) => void
}>;

/** What the row menus, the drawer and the form do: open the right dialog, or send the change. */
export function useUserCommands(dialogs: UserDialogs, mutations: UserMutations): UserCommands {
  const { openForm, openDetail, openRemoval, closeDetail, form } = dialogs;
  const { submit, setStatuses, setFormErrors } = mutations;

  const startForm = React.useCallback((user: User | null) => {
    setFormErrors({});
    openForm(user);
  }, [openForm, setFormErrors]);

  const handleCommand = React.useCallback((command: UserCommand, user: User) => {
    if (command === 'view') {
      openDetail(user);
      return;
    }
    closeDetail();
    if (command === 'edit') {
      startForm(user);
    } else if (command === 'delete') {
      openRemoval([user.id], user.name);
    } else {
      setStatuses([{ id: user.id, status: user.status === 'disabled' ? 'active' : 'disabled' }]);
    }
  }, [closeDetail, openDetail, openRemoval, setStatuses, startForm]);

  /** Checks the form here first, so an obvious mistake does not wait for a round trip. */
  const submitForm = React.useCallback((values: UserFormValues) => {
    const errors = validateUserDraft(
      { name: values.name.trim(), email: values.email.trim().toLowerCase(), role: values.role },
      [],
    );
    setFormErrors(errors);
    if (Object.keys(errors).length === 0) {
      submit({
        intent: form.user === null ? 'create' : 'update',
        id: form.user?.id ?? '',
        name: values.name,
        email: values.email,
        role: values.role,
      });
    }
  }, [form.user, setFormErrors, submit]);

  return { startForm, handleCommand, submitForm };
}
