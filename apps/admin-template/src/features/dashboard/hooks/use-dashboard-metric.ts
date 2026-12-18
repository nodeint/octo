import * as React from 'react';
import { useSearchParams } from 'react-router';

import { type Metric, parseMetric, withMetric } from '../model/metric';

function toMetricUpdate(metric: Metric): (previous: URLSearchParams) => URLSearchParams {
  return (previous) => withMetric(previous, metric);
}

/**
 * The metric of the main chart, from the URL, and a way to change it. A change replaces the history entry and keeps
 * the scroll position. The route does not reload data for it.
 */
export function useDashboardMetric(): readonly [Metric, (metric: Metric) => void] {
  const [searchParams, setSearchParams] = useSearchParams();
  const select = React.useCallback((metric: Metric) => {
    setSearchParams(toMetricUpdate(metric), { replace: true, preventScrollReset: true });
  }, [setSearchParams]);
  return [parseMetric(searchParams), select] as const;
}
