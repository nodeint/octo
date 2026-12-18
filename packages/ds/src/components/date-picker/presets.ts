import { type CalendarDate, type DateValue, toCalendarDate } from '@internationalized/date';

/** A span of days, both ends included. */
type PresetRange = { readonly start: DateValue; readonly end: DateValue };

/** A fixed span, or a function of today for a span that moves with the date ("last 7 days"). */
export type PresetValue = PresetRange | ((today: CalendarDate) => PresetRange);

/** What limits the days a picker accepts: the same settings the calendar takes. */
export type PresetLimits = {
  readonly minValue?: DateValue | null;
  readonly maxValue?: DateValue | null;
  readonly isDateUnavailable?: ((date: DateValue) => boolean) | null;
};

/** The span a preset stands for, as calendar days, with `today` given to a function. */
export function resolvePreset(value: PresetValue, today: CalendarDate): { start: CalendarDate; end: CalendarDate } {
  const range = typeof value === 'function' ? value(today) : value;
  return { start: toCalendarDate(range.start), end: toCalendarDate(range.end) };
}

/** Whether `current` is exactly the span of the preset. A half picked or empty value matches nothing. */
export function isActivePreset(
  range: { start: CalendarDate; end: CalendarDate },
  current: { readonly start: DateValue | null; readonly end: DateValue | null } | null,
): boolean {
  if (!current?.start || !current.end) return false;
  const { start, end } = { start: toCalendarDate(current.start), end: toCalendarDate(current.end) };
  return start.compare(range.start) === 0 && end.compare(range.end) === 0;
}

/** A preset is unusable when its span is reversed, leaves the min and max, or holds an unavailable day. */
export function isPresetDisabled(range: { start: CalendarDate; end: CalendarDate }, limits: PresetLimits): boolean {
  if (range.start.compare(range.end) > 0) return true;
  if (limits.minValue && range.start.compare(limits.minValue) < 0) return true;
  if (limits.maxValue && range.end.compare(limits.maxValue) > 0) return true;
  const isUnavailable = limits.isDateUnavailable;
  if (!isUnavailable) return false;
  for (let day = range.start; day.compare(range.end) <= 0; day = day.add({ days: 1 })) {
    if (isUnavailable(day)) return true;
  }
  return false;
}
