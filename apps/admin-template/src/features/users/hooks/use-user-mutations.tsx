import { Button } from '@workspace/ds/button';
import { Toast } from '@workspace/ds/toast';
import * as React from 'react';
import { useFetcher } from 'react-router';

import type { StatusEntry, UserActionResult } from '../model/user-action';
import type { DraftErrors } from '../model/user-rules';

type ToastData = { readonly action?: React.ReactNode };

type Fields = Readonly<Record<string, string | readonly string[]>>;

function toFormData(fields: Fields): FormData {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    for (const item of typeof value === 'string' ? [value] : value) {
      body.append(key, item);
    }
  }
  return body;
}

type UserMutationsOptions = {
  /** Runs after a change went through, so the page can close what started it. */
  onSucceeded: () => void
};

export type UserMutations = Readonly<{
  submit: (fields: Fields) => void
  setStatuses: (entries: readonly StatusEntry[]) => void
  removeUsers: (ids: readonly string[]) => void
  formErrors: DraftErrors
  setFormErrors: (errors: DraftErrors) => void
  isSubmitting: boolean
}>;

/** Sends changes to the route action and reports each outcome as a toast, or as errors on the open form. */
export function useUserMutations({ onSucceeded }: UserMutationsOptions): UserMutations {
  const fetcher = useFetcher<UserActionResult>();
  const toast = Toast.useToastManager<ToastData>();
  const [formErrors, setFormErrors] = React.useState<DraftErrors>({});

  const submit = React.useCallback((fields: Fields) => {
    void fetcher.submit(toFormData(fields), { method: 'post' });
  }, [fetcher]);

  const setStatuses = React.useCallback((entries: readonly StatusEntry[]) => {
    submit({ intent: 'set-status', entries: JSON.stringify(entries) });
  }, [submit]);

  const restoreStatuses = React.useCallback((entries: readonly StatusEntry[]) => {
    submit({ intent: 'restore-status', entries: JSON.stringify(entries) });
  }, [submit]);

  const removeUsers = React.useCallback((ids: readonly string[]) => {
    submit({ intent: 'delete', id: ids });
  }, [submit]);

  const announce = React.useEffectEvent((result: UserActionResult) => {
    if (!result.ok) {
      setFormErrors(result.fieldErrors);
      if (Object.keys(result.fieldErrors).length === 0) {
        toast.add({ type: 'error', title: result.message });
      }
      return;
    }
    onSucceeded();
    const { undo } = result;
    const action = undo === undefined
      ? undefined
      : <Button size="sm" variant="outline" onClick={() => restoreStatuses(undo)}>Undo</Button>;
    toast.add({ type: 'success', title: result.message, data: { action } });
  });

  React.useEffect(() => {
    if (fetcher.data !== undefined) {
      announce(fetcher.data);
    }
  }, [fetcher.data]);

  return {
    submit,
    setStatuses,
    removeUsers,
    formErrors,
    setFormErrors,
    isSubmitting: fetcher.state !== 'idle',
  };
}
