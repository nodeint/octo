import { expect, test } from 'vitest';

import { getPlaceholderCount, getRowsState } from './rowsState';

test.each([
  { isLoading: true, rowCount: 0, state: 'placeholder' },
  { isLoading: false, rowCount: 0, state: 'empty' },
  { isLoading: false, rowCount: 1, state: 'rows' },
  { isLoading: true, rowCount: 1, state: 'refreshing' },
])('shows $state when loading is $isLoading with $rowCount rows', ({ isLoading, rowCount, state }) => {
  expect(getRowsState(isLoading, rowCount)).toBe(state);
});

test.each([
  { pageSize: 10, count: 10 },
  { pageSize: 11, count: 10 },
  { pageSize: 9, count: 9 },
])('draws $count placeholders for a page size of $pageSize', ({ pageSize, count }) => {
  expect(getPlaceholderCount(pageSize)).toBe(count);
});
