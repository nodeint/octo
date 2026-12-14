import type { RowSelectionState } from '@tanstack/react-table';
import * as React from 'react';
import { useSearchParams } from 'react-router';

import type { UsersView } from '../components/filters/users-toolbar';
import { parseUserQuery, serializeUserQuery, type UserQuery } from '../model/user-query';

function toggleKey(selection: RowSelectionState, id: string, isSelected: boolean): RowSelectionState {
  const others = Object.entries(selection).filter(([key]) => key !== id);
  return Object.fromEntries(isSelected ? [...others, [id, true]] : others);
}

function toggler(id: string, isSelected: boolean): (selection: RowSelectionState) => RowSelectionState {
  return (selection) => toggleKey(selection, id, isSelected);
}

function isPageOnlyChange(patch: Partial<UserQuery>): boolean {
  return Object.keys(patch).every((key) => key === 'page' || key === 'pageSize');
}

export type UsersList = Readonly<{
  query: UserQuery
  view: UsersView
  setView: (view: UsersView) => void
  selection: RowSelectionState
  setSelection: (selection: RowSelectionState) => void
  clearSelection: () => void
  toggleSelected: (id: string, isSelected: boolean) => void
  updateQuery: (patch: Partial<UserQuery>) => void
  clearFilters: () => void
}>;

/** The query kept in the URL, plus what is only on screen: the view and the selected rows. */
export function useUsersList(): UsersList {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = React.useMemo(() => parseUserQuery(searchParams), [searchParams]);
  const [view, setView] = React.useState<UsersView>('table');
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

  const toggleSelected = React.useCallback((id: string, isSelected: boolean) => {
    setSelection(toggler(id, isSelected));
  }, []);

  return { query, view, setView, selection, setSelection, clearSelection, toggleSelected, updateQuery, clearFilters };
}
