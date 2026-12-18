import { daysBetween, isRealUtcDay, shiftUtcDay, type UtcDay } from '../../../lib/utc-day';

export const PRESET_KEYS = ['30d', '90d', '12m'] as const;
export type PresetKey = (typeof PRESET_KEYS)[number];
type RangeKey = PresetKey | 'custom';

export const PRESET_LABELS: Readonly<Record<PresetKey, string>> = {
  '30d': '30 days',
  '90d': '90 days',
  '12m': '12 months',
};

const PRESET_DAYS: Readonly<Record<PresetKey, number>> = { '30d': 30, '90d': 90, '12m': 365 };

/** The longest span, and so how far back a custom span may start (D3). */
export const MAX_SPAN_DAYS = 365;
/** One cancellation in a shorter span would give a misleading rate (D6). */
export const MIN_SPAN_DAYS = 7;

const DEFAULT_KEY: PresetKey = '30d';

/** A span of UTC days, both ends included. */
export type DashboardRange = Readonly<{
  key: RangeKey
  from: UtcDay
  to: UtcDay
  days: number
}>;

type SpanProblem = 'invalid' | 'reversed' | 'future' | 'too-old' | 'too-short';

export type SpanCheck =
  | Readonly<{ ok: true, range: DashboardRange }>
  | Readonly<{ ok: false, problem: SpanProblem }>;

export function isPresetKey(value: unknown): value is PresetKey {
  return PRESET_KEYS.some((key) => key === value);
}

export function presetRange(key: PresetKey, today: UtcDay): DashboardRange {
  const days = PRESET_DAYS[key];
  return { key, from: shiftUtcDay(today, 1 - days), to: today, days };
}

/**
 * Whether `from` to `to` is a custom span the dashboard accepts on `today`: both days are real, `from` is not after
 * `to`, `to` is not after today, `from` is at most 364 days before today, and the span lasts at least 7 days. The
 * URL parser and the picker both use it.
 */
export function checkCustomSpan(from: string, to: string, today: UtcDay): SpanCheck {
  if (!isRealUtcDay(from) || !isRealUtcDay(to)) {
    return { ok: false, problem: 'invalid' };
  }
  if (from > to) {
    return { ok: false, problem: 'reversed' };
  }
  if (to > today) {
    return { ok: false, problem: 'future' };
  }
  if (daysBetween(from, today) >= MAX_SPAN_DAYS) {
    return { ok: false, problem: 'too-old' };
  }
  const days = daysBetween(from, to) + 1;
  if (days < MIN_SPAN_DAYS) {
    return { ok: false, problem: 'too-short' };
  }
  return { ok: true, range: { key: 'custom', from, to, days } };
}

/** Turns URL search params into a range. Anything that is not a valid range gives the last 30 days. */
export function parseDashboardRange(params: URLSearchParams, today: UtcDay): DashboardRange {
  const key = params.get('range');
  if (isPresetKey(key)) {
    return presetRange(key, today);
  }
  const from = params.get('from');
  const to = params.get('to');
  if (key === 'custom' && from !== null && to !== null) {
    const check = checkCustomSpan(from, to, today);
    if (check.ok) {
      return check.range;
    }
  }
  return presetRange(DEFAULT_KEY, today);
}

/** The inverse of {@link parseDashboardRange}: the default is left out of the URL. */
export function serializeDashboardRange(range: DashboardRange): URLSearchParams {
  const params = new URLSearchParams();
  if (range.key === 'custom') {
    params.set('range', 'custom');
    params.set('from', range.from);
    params.set('to', range.to);
  } else if (range.key !== DEFAULT_KEY) {
    params.set('range', range.key);
  }
  return params;
}

/** The span of equal length that ends the day before `range` starts. */
export function precedingRange(range: DashboardRange): DashboardRange {
  return {
    key: 'custom',
    from: shiftUtcDay(range.from, -range.days),
    to: shiftUtcDay(range.from, -1),
    days: range.days,
  };
}
