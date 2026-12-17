import * as React from 'react';
import { useSearchParams } from 'react-router';

import {
  type BillingQuery,
  type BillingTab,
  hasSubscriptionFilters,
  parseBillingQuery,
  serializeBillingQuery,
} from '../model/billing-query';

export type BillingList = Readonly<{
  query: BillingQuery
  hasSubscriptionFilters: boolean
  hasInvoiceFilters: boolean
  updateQuery: (patch: Partial<BillingQuery>) => void
  /** Opens a tab with its filters and page cleared. */
  setTab: (tab: BillingTab) => void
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

  const setTab = React.useCallback((tab: BillingTab) => {
    const fresh = parseBillingQuery(new URLSearchParams());
    setSearchParams(serializeBillingQuery({ ...fresh, tab }), { preventScrollReset: true });
  }, [setSearchParams]);

  const clearFilters = React.useCallback(
    () => updateQuery({ search: '', status: null, planId: null, invoiceStatus: null }),
    [updateQuery],
  );

  return {
    query,
    hasSubscriptionFilters: hasSubscriptionFilters(query),
    hasInvoiceFilters: query.invoiceStatus !== null,
    updateQuery,
    setTab,
    clearFilters,
  };
}
