import type { RowSelectionState } from '@tanstack/react-table';
import type { DataTable } from '@workspace/ds/data-table';
import { useMediaQuery } from '@workspace/ds/media-query';
import * as React from 'react';
import { useSearchParams } from 'react-router';

import { parseUserQuery, serializeUserQuery, type UserQuery } from '../model/user-query';

/** The design system's mobile width. Below it the table has no room for its columns, so the list is a grid of cards. */
const NARROW_QUERY = '(max-width: 39.999rem)';

function isPageOnlyChange(patch: Partial<UserQuery>): boolean {
  return Object.keys(patch).every((key) => key === 'page' || key === 'pageSize');
}

export type UsersList = Readonly<{
  query: UserQuery
  /** The view on screen: `grid` on a narrow viewport whatever was chosen. */
  view: DataTable.View
  /** Whether the viewport is too narrow for the table, so the view is not the user's to choose. */
  isNarrow: boolean
  setView: (view: DataTable.View) => void
  selection: RowSelectionState
  setSelection: (selection: RowSelectionState) => void
  clearSelection: () => void
  updateQuery: (patch: Partial<UserQuery>) => void
  clearFilters: () => void
}>;

/** The query kept in the URL, plus what is only on screen: the view and the selected rows. */
export function useUsersList(): UsersList {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = React.useMemo(() => parseUserQuery(searchParams), [searchParams]);
  const [chosenView, setView] = React.useState<DataTable.View>('table');
  const isNarrow = useMediaQuery(NARROW_QUERY);
  const view = isNarrow ? 'grid' : chosenView;
  const [selection, setSelection] = React.useState<RowSelectionState>({});

  const updateQuery = React.useCallback((patch: Partial<UserQuery>) => {
    if (!isPageOnlyChange(patch)) {
      setSelection({});
    }
    setSearchParams(
      serializeUserQuery({ ...query, page: 1, ...patch }),
      { preventScrollReset: true, replace: patch.search !== undefined },
    );
  }, [query, setSearchParams]);

  const clearFilters = React.useCallback(() => {
    updateQuery({ search: '', role: null, status: null });
  }, [updateQuery]);

  const clearSelection = React.useCallback(() => setSelection({}), []);

  return {
    query, view, isNarrow, setView, selection, setSelection, clearSelection, updateQuery, clearFilters,
  };
}
