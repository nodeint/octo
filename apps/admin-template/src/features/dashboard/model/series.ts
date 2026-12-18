import type { UtcDay } from '../../../lib/utc-day';
import type { HistoryPoint } from './history';
import type { Metric } from './metric';

/** One day of the span next to the same day number of the preceding span. */
export type SeriesRow = Readonly<{
  date: UtcDay
  previousDate: UtcDay
  mrr: number
  previousMrr: number
  active: number
  previousActive: number
}>;

/** Pairs the days of the two spans by day number. Both hold the same number of days. */
export function buildSeries(span: readonly HistoryPoint[], preceding: readonly HistoryPoint[]): readonly SeriesRow[] {
  return span.map((point, index) => ({
    date: point.date,
    previousDate: preceding[index].date,
    mrr: point.mrr,
    previousMrr: preceding[index].mrr,
    active: point.active,
    previousActive: preceding[index].active,
  }));
}

export type MetricValues = Readonly<{ current: number, previous: number }>;

/** The two values of `row` for `metric`. */
export function readMetric(row: SeriesRow, metric: Metric): MetricValues {
  return metric === 'mrr'
    ? { current: row.mrr, previous: row.previousMrr }
    : { current: row.active, previous: row.previousActive };
}
