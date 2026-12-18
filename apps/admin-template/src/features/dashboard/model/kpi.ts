import { daysBetween, shiftUtcDay, type UtcDay } from '../../../lib/utc-day';
import { HISTORY_DAYS, type HistoryPoint } from './history';
import type { DashboardRange } from './range';
import { precedingRange } from './range';

/** Churn is a monthly rate, so spans of different lengths compare (D6). */
const CHURN_DAYS = 30;
const PERCENT = 100;
/** A change that rounds to zero at this many decimals is shown as no change. */
const CHANGE_DECIMALS = 1;

export type TrendPoint = Readonly<{ date: UtcDay, value: number | null }>;

/** How a KPI moved against the preceding span. `null` means there is nothing to compare with. */
export type KpiChange = Readonly<{ unit: 'percent' | 'points', amount: number }> | null;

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

/** The percent of subscribers that cancel per 30 days over `points`, or `null` when no day had a subscriber. */
function churnRate(points: readonly HistoryPoint[]): number | null {
  const subscriberDays = sum(points, (point) => point.subscribers);
  return subscriberDays === 0 ? null : (PERCENT * CHURN_DAYS * sum(points, (point) => point.canceled)) / subscriberDays;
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

/** The points of the history from one day to another, both included. */
type SpanReader = (from: UtcDay, to: UtcDay) => readonly HistoryPoint[];

/** Reads spans of `history`, which ends on `today`. */
function createSpanReader(history: readonly HistoryPoint[], today: UtcDay): SpanReader {
  const indexOf = (day: UtcDay): number => HISTORY_DAYS - 1 - daysBetween(day, today);
  return (from, to) => history.slice(indexOf(from), indexOf(to) + 1);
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
  let running = 0;
  return {
    value,
    change: percentChange(value, sum(preceding, (point) => point.created)),
    trend: span.map((point) => {
      running += point.created;
      return { date: point.date, value: running };
    }),
  };
}

function churnKpi(readSpan: SpanReader, span: readonly HistoryPoint[], preceding: readonly HistoryPoint[]): Kpi {
  const value = churnRate(span);
  const previous = churnRate(preceding);
  return {
    value,
    change: value === null || previous === null ? null : { unit: 'points', amount: value - previous },
    // The 30 days that end on each day always lie inside the history: a span starts at most 364 days before today.
    trend: span.map((point) => ({
      date: point.date,
      value: churnRate(readSpan(shiftUtcDay(point.date, 1 - CHURN_DAYS), point.date)),
    })),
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
    churn: churnKpi(readSpan, span, preceding),
  };
}
