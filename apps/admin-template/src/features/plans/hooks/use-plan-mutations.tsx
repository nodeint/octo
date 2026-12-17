import * as React from 'react';

import { type ActionFetcher, useActionFetcher } from '../../../lib/use-action-fetcher';
import type { PlanDraftField } from '../model/plan';
import type { PlanIntent } from '../model/plan-action';

type PlanMutationsOptions = {
  /** Runs after a change went through, so the page can close what started it. */
  onSucceeded: () => void
};

export type PlanMutations = ActionFetcher<PlanDraftField> & Readonly<{
  setArchived: (id: string, isArchived: boolean) => void
}>;

/** Sends changes to the route action and reports each outcome as a toast, or as errors on the open form. */
export function usePlanMutations(options: PlanMutationsOptions): PlanMutations {
  const fetcher = useActionFetcher<PlanIntent, PlanDraftField>(options);
  const { submit } = fetcher;

  const setArchived = React.useCallback((id: string, isArchived: boolean) => {
    submit({ intent: isArchived ? 'archive' : 'unarchive', id });
  }, [submit]);

  return { ...fetcher, setArchived };
}
