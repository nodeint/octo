import type { RowSelectionState } from '@tanstack/react-table';
import * as React from 'react';
import { useSearchParams } from 'react-router';

import { parseUserQuery, serializeUserQuery, type UserQuery } from '../model/user-query';
import { parseUsersView, type UsersView, withUsersView } from '../model/user-view';

function isPageOnlyChange(patch: Partial<UserQuery>): boolean {
  return Object.keys(patch).every((key) => key === 'page' || key === 'pageSize');
}

export type UsersList = Readonly<{
  query: UserQuery
  /** The view kept in the URL, so the server renders it and a link keeps it. */
  view: UsersView
  setView: (view: UsersView) => void
  selection: RowSelectionState
  setSelection: (selection: RowSelectionState) => void
  clearSelection: () => void
  updateQuery: (patch: Partial<UserQuery>) => void
  clearFilters: () => void
}>;

/** The query and the view kept in the URL, plus what is only on screen: the selected rows. */
export function useUsersList(): UsersList {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = React.useMemo(() => parseUserQuery(searchParams), [searchParams]);
  const view = React.useMemo(() => parseUsersView(searchParams), [searchParams]);
  const [selection, setSelection] = React.useState<RowSelectionState>({});

  const updateQuery = React.useCallback((patch: Partial<UserQuery>) => {
    if (!isPageOnlyChange(patch)) {
      setSelection({});
    }
    setSearchParams(
      withUsersView(serializeUserQuery({ ...query, page: 1, ...patch }), view),
      { preventScrollReset: true, replace: patch.search !== undefined },
    );
  }, [query, view, setSearchParams]);

  const setView = React.useCallback((next: UsersView) => {
    setSearchParams(withUsersView(serializeUserQuery(query), next), { preventScrollReset: true, replace: true });
  }, [query, setSearchParams]);

  const clearFilters = React.useCallback(() => {
    updateQuery({ search: '', role: null, status: null });
  }, [updateQuery]);

  const clearSelection = React.useCallback(() => setSelection({}), []);

  return {
    query, view, setView, selection, setSelection, clearSelection, updateQuery, clearFilters,
  };
}
