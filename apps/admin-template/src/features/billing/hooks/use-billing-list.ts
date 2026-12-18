import * as React from 'react';
import { useSearchParams } from 'react-router';

import {
  type BillingQuery,
  hasSubscriptionFilters,
  parseBillingQuery,
  serializeBillingQuery,
} from '../model/billing-query';

export type BillingList = Readonly<{
  query: BillingQuery
  hasSubscriptionFilters: boolean
  updateQuery: (patch: Partial<BillingQuery>) => void
  clearFilters: () => void
}>;

/** The query kept in the URL. A change of filter goes back to the first page. */
export function useBillingList(): BillingList {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = React.useMemo(() => parseBillingQuery(searchParams), [searchParams]);

  const updateQuery = React.useCallback((patch: Partial<BillingQuery>) => {
    setSearchParams(
      serializeBillingQuery({ ...query, page: 1, ...patch }),
      { preventScrollReset: true, replace: patch.search !== undefined },
    );
  }, [query, setSearchParams]);

  const clearFilters = React.useCallback(
    () => updateQuery({ search: '', status: null, planId: null }),
    [updateQuery],
  );

  return {
    query,
    hasSubscriptionFilters: hasSubscriptionFilters(query),
    updateQuery,
    clearFilters,
  };
}
