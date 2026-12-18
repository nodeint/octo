export const METRICS = ['mrr', 'active'] as const;
export type Metric = (typeof METRICS)[number];

export const METRIC_LABELS: Readonly<Record<Metric, string>> = { mrr: 'MRR', active: 'Active' };

const DEFAULT_METRIC: Metric = 'mrr';
const PARAM = 'metric';

export function isMetric(value: unknown): value is Metric {
  return METRICS.some((metric) => metric === value);
}

/** The metric of the main chart. Anything that is not one gives MRR. */
export function parseMetric(params: URLSearchParams): Metric {
  const value = params.get(PARAM);
  return isMetric(value) ? value : DEFAULT_METRIC;
}

/** Sets the metric in `params`; the default is left out of the URL. */
export function withMetric(params: URLSearchParams, metric: Metric): URLSearchParams {
  const next = new URLSearchParams(params);
  if (metric === DEFAULT_METRIC) {
    next.delete(PARAM);
  } else {
    next.set(PARAM, metric);
  }
  return next;
}

const DASHBOARD_PATH = '/admin';

function isDashboardPath(pathname: string): boolean {
  return pathname.replace(/\/+$/u, '') === DASHBOARD_PATH;
}

/**
 * Whether going from one dashboard URL to another changes the `metric` text and nothing else, so no data must load,
 * in the dashboard route or in the layout above it.
 */
export function isMetricOnlyChange(current: URL, next: URL): boolean {
  if (
    !isDashboardPath(current.pathname)
    || !isDashboardPath(next.pathname)
    || current.searchParams.get(PARAM) === next.searchParams.get(PARAM)
  ) {
    return false;
  }
  const rest = (url: URL): string => {
    const params = new URLSearchParams(url.searchParams);
    params.delete(PARAM);
    params.sort();
    return params.toString();
  };
  return rest(current) === rest(next);
}
