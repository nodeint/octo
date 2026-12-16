/** Enough to read as data on its way without a large page size making a very tall placeholder. */
const MAX_PLACEHOLDERS = 10;

/** What a view of the rows shows: placeholders, the empty message, the rows, or the last rows under a spinner. */
type RowsState = 'placeholder' | 'empty' | 'rows' | 'refreshing';

function getRowsState(isLoading: boolean, rowCount: number): RowsState {
  if (rowCount === 0) return isLoading ? 'placeholder' : 'empty';
  return isLoading ? 'refreshing' : 'rows';
}

/** How many placeholders stand in for a page: as many as it will hold, up to a limit. */
function getPlaceholderCount(pageSize: number): number {
  return Math.min(pageSize, MAX_PLACEHOLDERS);
}

export { getPlaceholderCount, getRowsState, type RowsState };
