import * as React from 'react';
import { useSearchParams } from 'react-router';

import { parsePlanQuery, type PlanFilter, type PlanQuery, serializePlanQuery } from '../model/plan-query';

export type PlanFilterState = Readonly<{
  query: PlanQuery
  setFilter: (filter: PlanFilter) => void
}>;

/** The status filter kept in the URL. */
export function usePlanFilter(): PlanFilterState {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = React.useMemo(() => parsePlanQuery(searchParams), [searchParams]);
  const setFilter = React.useCallback((filter: PlanFilter) => {
    setSearchParams(serializePlanQuery({ filter }), { preventScrollReset: true });
  }, [setSearchParams]);
  return { query, setFilter };
}
