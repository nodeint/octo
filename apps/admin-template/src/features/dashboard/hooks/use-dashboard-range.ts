import * as React from 'react';
import { useSearchParams } from 'react-router';

import { type DashboardRange, serializeDashboardRange } from '../model/range';

function toRangeUpdate(range: DashboardRange): (previous: URLSearchParams) => URLSearchParams {
  return (previous) => {
    const next = serializeDashboardRange(range);
    const metric = previous.get('metric');
    if (metric !== null) {
      next.set('metric', metric);
    }
    return next;
  };
}

/**
 * Moves the URL to another range. It keeps the metric and the scroll position, and a back press returns to the
 * range before. The page reads the range from its loader, so nothing here parses the URL.
 */
export function useSelectRange(): (range: DashboardRange) => void {
  const [, setSearchParams] = useSearchParams();
  return React.useCallback((range: DashboardRange) => {
    setSearchParams(toRangeUpdate(range), { preventScrollReset: true });
  }, [setSearchParams]);
}
