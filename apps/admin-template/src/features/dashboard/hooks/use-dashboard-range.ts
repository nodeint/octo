import * as React from 'react';
import { useSearchParams } from 'react-router';

import { type DashboardRange, serializeDashboardRange } from '../model/range';

/**
 * Moves the URL to another range. It keeps the scroll position, and a back press returns to the range before.
 * The page reads the range from its loader, so nothing here parses the URL.
 */
export function useSelectRange(): (range: DashboardRange) => void {
  const [, setSearchParams] = useSearchParams();
  return React.useCallback((range: DashboardRange) => {
    setSearchParams(serializeDashboardRange(range), { preventScrollReset: true });
  }, [setSearchParams]);
}
