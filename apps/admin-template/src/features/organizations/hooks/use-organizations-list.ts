import * as React from 'react';
import { useSearchParams } from 'react-router';

import {
  hasActiveFilters,
  type OrganizationQuery,
  parseOrganizationQuery,
  serializeOrganizationQuery,
} from '../model/organization-query';

export type OrganizationsList = Readonly<{
  query: OrganizationQuery
  hasFilters: boolean
  updateQuery: (patch: Partial<OrganizationQuery>) => void
  clearFilters: () => void
}>;

/** The query kept in the URL. A change of filter or sort goes back to the first page. */
export function useOrganizationsList(): OrganizationsList {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = React.useMemo(() => parseOrganizationQuery(searchParams), [searchParams]);

  const updateQuery = React.useCallback((patch: Partial<OrganizationQuery>) => {
    setSearchParams(
      serializeOrganizationQuery({ ...query, page: 1, ...patch }),
      { preventScrollReset: true, replace: patch.search !== undefined },
    );
  }, [query, setSearchParams]);

  const clearFilters = React.useCallback(() => updateQuery({ search: '', status: null }), [updateQuery]);

  return { query, hasFilters: hasActiveFilters(query), updateQuery, clearFilters };
}
