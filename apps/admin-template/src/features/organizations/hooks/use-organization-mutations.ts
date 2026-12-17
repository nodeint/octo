import * as React from 'react';

import { type ActionFetcher, type ActionFetcherOptions, useActionFetcher } from '../../../lib/use-action-fetcher';
import type { OrganizationField, OrganizationStatus } from '../model/organization';
import type { OrganizationIntent } from '../model/organization-action';

export type OrganizationMutations = ActionFetcher<OrganizationField> & Readonly<{
  setStatus: (id: string, status: OrganizationStatus) => void
}>;

/** Sends changes to the route action and reports each outcome as a toast, or as errors on the open form. */
export function useOrganizationMutations(options: ActionFetcherOptions): OrganizationMutations {
  const fetcher = useActionFetcher<OrganizationIntent, OrganizationField>(options);
  const { submit } = fetcher;
  const setStatus = React.useCallback((id: string, status: OrganizationStatus) => {
    submit({ intent: 'set-status', id, status });
  }, [submit]);
  return { ...fetcher, setStatus };
}
