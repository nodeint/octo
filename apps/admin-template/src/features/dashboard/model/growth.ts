import type { UtcDay } from '../../../lib/utc-day';
import type { HistoryPoint } from './history';

/** Up to this many days a bucket is one day. */
const DAILY_MAX_DAYS = 14;
/** Up to this many days a bucket is one week; longer spans use calendar months. */
const WEEKLY_MAX_DAYS = 183;
const DAYS_PER_WEEK = 7;
const MONTH_LENGTH = 'YYYY-MM'.length;

/** What one bucket covers. */
export type GrowthUnit = 'day' | 'week' | 'month';

export type Growth = Readonly<{ unit: GrowthUnit, buckets: readonly GrowthBucket[] }>;

/** The starts and cancellations of a run of days, both ends included. The first or last may be partial. */
export type GrowthBucket = Readonly<{
  from: UtcDay
  to: UtcDay
  created: number
  canceled: number
}>;

function toBucket(points: readonly HistoryPoint[]): GrowthBucket {
  return {
    from: points[0].date,
    to: points[points.length - 1].date,
    created: points.reduce((total, point) => total + point.created, 0),
    canceled: points.reduce((total, point) => total + point.canceled, 0),
  };
}

/** Runs of 7 days counted back from the end, so only the first may be shorter. */
function groupWeeks(span: readonly HistoryPoint[]): HistoryPoint[][] {
  const groups: HistoryPoint[][] = [];
  for (let end = span.length; end > 0; end -= DAYS_PER_WEEK) {
    groups.unshift(span.slice(Math.max(0, end - DAYS_PER_WEEK), end));
  }
  return groups;
}

function groupMonths(span: readonly HistoryPoint[]): HistoryPoint[][] {
  const groups: HistoryPoint[][] = [];
  for (const point of span) {
    const last = groups.at(-1);
    if (last?.[0].date.slice(0, MONTH_LENGTH) === point.date.slice(0, MONTH_LENGTH)) {
      last.push(point);
    } else {
      groups.push([point]);
    }
  }
  return groups;
}

/**
 * Buckets the days of a span (D9): days up to 14 days, weeks counted back from the end up to 183 days, then calendar
 * months. The buckets add up to the `created` and `canceled` of the span.
 */
export function bucketGrowth(span: readonly HistoryPoint[]): Growth {
  if (span.length <= DAILY_MAX_DAYS) {
    return { unit: 'day', buckets: span.map((point) => toBucket([point])) };
  }
  if (span.length <= WEEKLY_MAX_DAYS) {
    return { unit: 'week', buckets: groupWeeks(span).map(toBucket) };
  }
  return { unit: 'month', buckets: groupMonths(span).map(toBucket) };
}
