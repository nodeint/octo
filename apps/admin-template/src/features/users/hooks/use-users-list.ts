import type { RowSelectionState } from '@tanstack/react-table';
import { useMediaQuery } from '@workspace/ds/media-query';
import * as React from 'react';
import { useSearchParams } from 'react-router';

import type { UsersView } from '../components/filters/users-toolbar';
import { parseUserQuery, serializeUserQuery, type UserQuery } from '../model/user-query';

/** Below this width the table has no room for its columns, so the list is cards; the design system's mobile width. */
const NARROW_QUERY = '(max-width: 39.999rem)';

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
  /** The view on screen: `cards` on a narrow viewport whatever was chosen. */
  view: UsersView
  /** Whether the viewport is too narrow for the table, so the view is not the user's to choose. */
  isNarrow: boolean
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
  const [chosenView, setView] = React.useState<UsersView>('table');
  const isNarrow = useMediaQuery(NARROW_QUERY);
  const view = isNarrow ? 'cards' : chosenView;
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

  return {
    query, view, isNarrow, setView, selection, setSelection, clearSelection, toggleSelected, updateQuery, clearFilters,
  };
}
