import * as React from 'react';
import { useSearchParams } from 'react-router';

import { type InvoiceQuery, parseInvoiceQuery, serializeInvoiceQuery } from '../model/invoice-query';

export type InvoicesList = Readonly<{
  query: InvoiceQuery
  hasFilters: boolean
  updateQuery: (patch: Partial<InvoiceQuery>) => void
  clearFilters: () => void
}>;

/** The query kept in the URL. A change of filter goes back to the first page. */
export function useInvoicesList(): InvoicesList {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = React.useMemo(() => parseInvoiceQuery(searchParams), [searchParams]);

  const updateQuery = React.useCallback((patch: Partial<InvoiceQuery>) => {
    setSearchParams(serializeInvoiceQuery({ ...query, page: 1, ...patch }), { preventScrollReset: true });
  }, [query, setSearchParams]);

  const clearFilters = React.useCallback(() => updateQuery({ status: null }), [updateQuery]);

  return { query, hasFilters: query.status !== null, updateQuery, clearFilters };
}
