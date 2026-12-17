import { Toast } from '@workspace/ds/toast';
import * as React from 'react';
import { useFetcher } from 'react-router';

import { type FormFields, toFormData } from '../../../lib/form-data';
import type { PlanActionResult } from '../model/plan-action';
import type { PlanErrors } from '../model/plan-rules';

type PlanMutationsOptions = {
  /** Runs after a change went through, so the page can close what started it. */
  onSucceeded: () => void
};

export type PlanMutations = Readonly<{
  submit: (fields: FormFields) => void
  setArchived: (id: string, isArchived: boolean) => void
  formErrors: PlanErrors
  setFormErrors: (errors: PlanErrors) => void
  isSubmitting: boolean
}>;

/** Sends changes to the route action and reports each outcome as a toast, or as errors on the open form. */
export function usePlanMutations({ onSucceeded }: PlanMutationsOptions): PlanMutations {
  const fetcher = useFetcher<PlanActionResult>();
  const toast = Toast.useToastManager();
  const [formErrors, setFormErrors] = React.useState<PlanErrors>({});

  const submit = React.useCallback((fields: FormFields) => {
    void fetcher.submit(toFormData(fields), { method: 'post' });
  }, [fetcher]);

  const setArchived = React.useCallback((id: string, isArchived: boolean) => {
    submit({ intent: isArchived ? 'archive' : 'unarchive', id });
  }, [submit]);

  const announce = React.useEffectEvent((result: PlanActionResult) => {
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

  return { submit, setArchived, formErrors, setFormErrors, isSubmitting: fetcher.state !== 'idle' };
}
