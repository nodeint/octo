import type { UtcDay } from '../../../lib/utc-day';
import { createSpanReader, type HistoryPoint } from './history';
import type { DashboardRange } from './range';
import { precedingRange } from './range';

const PERCENT = 100;
/** A change that rounds to zero at this many decimals is shown as no change. */
const CHANGE_DECIMALS = 1;

export type TrendPoint = Readonly<{ date: UtcDay, value: number | null }>;

/** How a KPI moved against the preceding span. `null` means there is nothing to compare with. */
export type KpiChange = Readonly<{
  unit: 'percent' | 'points'
  amount: number
  /** For a count, how many more or fewer than before: a percent of a handful alone misleads. */
  difference?: number
}> | null;

export type Kpi = Readonly<{
  /** Cents for MRR and a percent for churn. `null` when there is nothing to divide by. */
  value: number | null
  change: KpiChange
  trend: readonly TrendPoint[]
}>;

export type KpiSet = Readonly<{ mrr: Kpi, active: Kpi, newCustomers: Kpi, churn: Kpi }>;

function sum(points: readonly HistoryPoint[], read: (point: HistoryPoint) => number): number {
  return points.reduce((total, point) => total + read(point), 0);
}

/** The subscribers a span started with: those at the end of its first day, minus its starts, plus its cancellations. */
function openingSubscribers(span: readonly HistoryPoint[]): number {
  const [first] = span;
  return first.subscribers - first.created + first.canceled;
}

/**
 * The percent of the subscribers a span started with that canceled during it, or `null` when it started with none.
 * `canceledSoFar` is the cancellations counted up to the day shown.
 */
function churnPercent(canceledSoFar: number, opening: number): number | null {
  return opening === 0 ? null : (PERCENT * canceledSoFar) / opening;
}

function percentChange(current: number, previous: number): KpiChange {
  return previous === 0 ? null : { unit: 'percent', amount: ((current - previous) / previous) * PERCENT };
}

/** Whether a change is a rise, a fall, or too small to show. `null` for no change to show. */
export function getChangeDirection(change: KpiChange): 'up' | 'down' | 'flat' | null {
  if (change === null) {
    return null;
  }
  const rounded = Number(change.amount.toFixed(CHANGE_DECIMALS));
  if (rounded === 0) {
    return 'flat';
  }
  return rounded > 0 ? 'up' : 'down';
}

function lastOf(points: readonly HistoryPoint[]): HistoryPoint {
  const last = points.at(-1);
  if (last === undefined) {
    throw new Error('A span of the history has no days.');
  }
  return last;
}

function stockKpi(
  span: readonly HistoryPoint[],
  preceding: readonly HistoryPoint[],
  read: (point: HistoryPoint) => number,
): Kpi {
  const value = read(lastOf(span));
  return {
    value,
    change: percentChange(value, read(lastOf(preceding))),
    trend: span.map((point) => ({ date: point.date, value: read(point) })),
  };
}

function newCustomersKpi(span: readonly HistoryPoint[], preceding: readonly HistoryPoint[]): Kpi {
  const value = sum(span, (point) => point.created);
  const previous = sum(preceding, (point) => point.created);
  const change = percentChange(value, previous);
  let running = 0;
  return {
    value,
    change: change === null ? null : { ...change, difference: value - previous },
    trend: span.map((point) => {
      running += point.created;
      return { date: point.date, value: running };
    }),
  };
}

/** Churn is the share of the opening subscribers that canceled in the span. The trend adds up day by day to it. */
function churnKpi(span: readonly HistoryPoint[], preceding: readonly HistoryPoint[]): Kpi {
  const opening = openingSubscribers(span);
  const value = churnPercent(sum(span, (point) => point.canceled), opening);
  const previous = churnPercent(sum(preceding, (point) => point.canceled), openingSubscribers(preceding));
  let canceled = 0;
  return {
    value,
    change: value === null || previous === null ? null : { unit: 'points', amount: value - previous },
    trend: span.map((point) => {
      canceled += point.canceled;
      return { date: point.date, value: churnPercent(canceled, opening) };
    }),
  };
}

/**
 * The four KPI cards for `range`, each against the span of equal length before it. `history` is the 730 days that end
 * on `today`.
 */
export function computeKpis(history: readonly HistoryPoint[], range: DashboardRange, today: UtcDay): KpiSet {
  const before = precedingRange(range);
  const readSpan = createSpanReader(history, today);
  const span = readSpan(range.from, range.to);
  const preceding = readSpan(before.from, before.to);
  return {
    mrr: stockKpi(span, preceding, (point) => point.mrr),
    active: stockKpi(span, preceding, (point) => point.active),
    newCustomers: newCustomersKpi(span, preceding),
    churn: churnKpi(span, preceding),
  };
}
