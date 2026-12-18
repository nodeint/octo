import { shiftUtcDay, toUtcDay, type UtcDay } from '../../../lib/utc-day';

/** A span of UTC days the operator can pick from the calendar in one press. */
export type SpanPreset = Readonly<{
  id: string
  label: string
  span: (today: UtcDay) => Readonly<{ from: UtcDay, to: UtcDay }>
}>;

const FIRST_OF_MONTH = 1;
const MONTHS_PER_QUARTER = 3;
const LAST_WEEK_DAYS = 7;

function monthStart(today: UtcDay, monthDelta: number): UtcDay {
  const [year, month] = today.split('-').map(Number);
  return toUtcDay(Date.UTC(year, month - 1 + monthDelta, FIRST_OF_MONTH));
}

function quarterStart(today: UtcDay): UtcDay {
  const month = Number(today.slice('YYYY-'.length, 'YYYY-MM'.length)) - 1;
  const quarterMonthDelta = -(month % MONTHS_PER_QUARTER);
  return monthStart(today, quarterMonthDelta);
}

/**
 * The spans the calendar offers beside the 30 day, 90 day and 12 month buttons. Each ends on a day the dashboard can
 * show; the picker disables one that the span rules refuse, such as a month that has just begun.
 */
export const SPAN_PRESETS: readonly SpanPreset[] = [
  { id: 'last-7-days', label: 'Last 7 days', span: (today) => ({ from: shiftUtcDay(today, 1 - LAST_WEEK_DAYS), to: today }) },
  { id: 'this-month', label: 'This month', span: (today) => ({ from: monthStart(today, 0), to: today }) },
  {
    id: 'last-month',
    label: 'Last month',
    span: (today) => ({ from: monthStart(today, -1), to: shiftUtcDay(monthStart(today, 0), -1) }),
  },
  { id: 'this-quarter', label: 'This quarter', span: (today) => ({ from: quarterStart(today), to: today }) },
];
