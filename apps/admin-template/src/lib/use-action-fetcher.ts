import { Toast } from '@workspace/ds/toast';
import * as React from 'react';
import { useFetcher } from 'react-router';

import type { ActionResult, FieldErrors } from './action';
import { type FormFields, toFormData } from './form-data';

const NO_FIELD_ERRORS: FieldErrors<never> = {};

export type ActionFetcherOptions = {
  /** Runs after a change went through, so the page can close what started it. */
  onSucceeded: () => void
  /** Sent with every submission, for a route action that serves more than one feature. */
  baseFields?: FormFields
};

export type ActionFetcher<Field extends string> = Readonly<{
  submit: (fields: FormFields) => void
  formErrors: FieldErrors<Field>
  setFormErrors: (errors: FieldErrors<Field>) => void
  isSubmitting: boolean
}>;

/** Sends changes to the route action and reports each outcome as a toast, or as errors on the open form. */
export function useActionFetcher<Intent extends string, Field extends string>(
  { onSucceeded, baseFields }: ActionFetcherOptions,
): ActionFetcher<Field> {
  const fetcher = useFetcher<ActionResult<Intent, Field>>();
  const toast = Toast.useToastManager();
  const [formErrors, setFormErrors] = React.useState<FieldErrors<Field>>(NO_FIELD_ERRORS);

  const submit = React.useCallback((fields: FormFields) => {
    void fetcher.submit(toFormData({ ...baseFields, ...fields }), { method: 'post' });
  }, [fetcher, baseFields]);

  const announce = React.useEffectEvent((result: ActionResult<Intent, Field>) => {
    if (!result.ok) {
      setFormErrors(result.fieldErrors);
      if (Object.keys(result.fieldErrors).length === 0) {
        toast.add({ type: 'error', title: result.message });
      }
      return;
    }
    onSucceeded();
    toast.add({ type: 'success', title: result.message });
  });

  React.useEffect(() => {
    if (fetcher.data !== undefined) {
      announce(fetcher.data);
    }
  }, [fetcher.data]);

  return { submit, formErrors, setFormErrors, isSubmitting: fetcher.state !== 'idle' };
}
