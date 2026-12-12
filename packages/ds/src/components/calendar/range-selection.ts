import type { CalendarDate } from '@internationalized/date';

/** A span of days, both ends included, with `start` never after `end`. */
export type DayRange = { readonly start: CalendarDate; readonly end: CalendarDate };

/** A range that is half picked: the day pressed first, and the day the pointer or the keyboard is on. */
export type Draft = { readonly anchor: CalendarDate; readonly hover: CalendarDate };

/** The focused day of each of the two calendars. The month of a day is the month its calendar shows. */
export type Views = { readonly first: CalendarDate; readonly second: CalendarDate };

export type ViewSide = keyof Views;

export type DayPaint = { readonly isStart: boolean; readonly isEnd: boolean };

function orderDays(a: CalendarDate, b: CalendarDate): DayRange {
  return a.compare(b) <= 0 ? { start: a, end: b } : { start: b, end: a };
}

/**
 * Presses a day. The first press starts a draft; the second ends it and gives the range.
 * `range` is `null` while the range is still half picked.
 */
export function pressDay(draft: Draft | null, day: CalendarDate): { draft: Draft | null; range: DayRange | null } {
  if (!draft) return { draft: { anchor: day, hover: day }, range: null };
  return { draft: null, range: orderDays(draft.anchor, day) };
}

/** Moves the free end of a draft to `day`. Without a draft there is nothing to move. */
export function hoverDay(draft: Draft | null, day: CalendarDate): Draft | null {
  if (!draft || draft.hover.compare(day) === 0) return draft;
  return { anchor: draft.anchor, hover: day };
}

/** The range to paint: the draft while one is open, else the range picked. */
export function shownRange(draft: Draft | null, picked: DayRange | null): DayRange | null {
  return draft ? orderDays(draft.anchor, draft.hover) : picked;
}

/** How a day sits in a range: `null` outside it, else whether it is the start or the end (or both for one day). */
export function paintDay(day: CalendarDate, range: DayRange | null): DayPaint | null {
  if (!range || day.compare(range.start) < 0 || day.compare(range.end) > 0) return null;
  return { isStart: day.compare(range.start) === 0, isEnd: day.compare(range.end) === 0 };
}

function monthIndex(day: CalendarDate): number {
  return day.year * day.calendar.getMonthsInYear(day) + day.month;
}

/** The calendars open on the month of the range start, and the month of its end or else the one after. */
export function initialViews(picked: DayRange | null, fallback: CalendarDate): Views {
  const first = picked?.start ?? fallback;
  const following = first.add({ months: 1 });
  const end = picked?.end;
  return { first, second: end && monthIndex(end) > monthIndex(first) ? end : following };
}

/**
 * Moves one calendar to `day`. The calendars are independent, bar one rule: the first stays before the second, so a
 * calendar that reaches the month of the other pushes it one month on.
 */
export function moveView(views: Views, side: ViewSide, day: CalendarDate): Views {
  if (side === 'first') {
    const second = monthIndex(views.second) > monthIndex(day) ? views.second : day.add({ months: 1 });
    return { first: day, second };
  }
  const first = monthIndex(views.first) < monthIndex(day) ? views.first : day.subtract({ months: 1 });
  return { first, second: day };
}
