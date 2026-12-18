import { CalendarDate } from '@internationalized/date';
import { expect, test } from 'vitest';

import { hoverDay, initialViews, moveView, paintDay, pressDay, rangeKey, shownRange } from './CalendarRangeGroup';

const day = (year: number, month: number, date: number): CalendarDate => new CalendarDate(year, month, date);

test('the first press opens a draft and gives no range', () => {
  const result = pressDay(null, day(2026, 12, 10));
  expect(result.range).toBeNull();
  expect(result.draft?.anchor.toString()).toBe('2026-12-10');
});

test('the second press closes the draft and orders the range, whichever end was pressed first', () => {
  const draft = { anchor: day(2027, 1, 5), hover: day(2027, 1, 5) };
  const result = pressDay(draft, day(2026, 12, 10));
  expect(result.draft).toBeNull();
  expect(result.range?.start.toString()).toBe('2026-12-10');
  expect(result.range?.end.toString()).toBe('2027-01-05');
});

test('hovering moves the free end of a draft and does nothing without one', () => {
  const draft = { anchor: day(2026, 12, 10), hover: day(2026, 12, 10) };
  expect(hoverDay(draft, day(2027, 1, 12))?.hover.toString()).toBe('2027-01-12');
  expect(hoverDay(null, day(2027, 1, 12))).toBeNull();
});

test('the shown range is the draft while one is open, else the range picked', () => {
  const picked = { start: day(2026, 12, 1), end: day(2026, 12, 2) };
  const draft = { anchor: day(2027, 1, 12), hover: day(2026, 12, 20) };
  const shown = shownRange(draft, picked);
  expect(shown?.start.toString()).toBe('2026-12-20');
  expect(shown?.end.toString()).toBe('2027-01-12');
  expect(shownRange(null, picked)).toBe(picked);
});

test('a day outside the range is not painted, and a one day range is both its start and its end', () => {
  const range = { start: day(2026, 12, 10), end: day(2026, 12, 12) };
  expect(paintDay(day(2026, 12, 9), range)).toBeNull();
  expect(paintDay(day(2026, 12, 11), range)).toEqual({ isStart: false, isEnd: false });
  const single = { start: day(2026, 12, 10), end: day(2026, 12, 10) };
  expect(paintDay(day(2026, 12, 10), single)).toEqual({ isStart: true, isEnd: true });
});

test('the calendars open on the month of the start and of the end, or the month after when the end is in the same month', () => {
  const spanning = initialViews({ start: day(2026, 12, 10), end: day(2027, 3, 2) }, day(2020, 1, 1));
  expect(spanning.second.toString()).toBe('2027-03-02');
  const sameMonth = initialViews({ start: day(2026, 12, 10), end: day(2026, 12, 16) }, day(2020, 1, 1));
  expect(sameMonth.second.toString()).toBe('2027-01-10');
  expect(initialViews(null, day(2026, 12, 12)).first.toString()).toBe('2026-12-12');
});

test('a calendar moves without moving the other while they stay in order', () => {
  const views = { first: day(2026, 12, 1), second: day(2027, 3, 1) };
  const moved = moveView(views, 'first', day(2026, 10, 1));
  expect(moved.second).toBe(views.second);
  const movedSecond = moveView(views, 'second', day(2027, 6, 1));
  expect(movedSecond.first).toBe(views.first);
});

test('a calendar that reaches the month of the other pushes it one month on', () => {
  const views = { first: day(2026, 12, 1), second: day(2027, 1, 1) };
  expect(moveView(views, 'first', day(2027, 1, 1)).second.toString()).toBe('2027-02-01');
  expect(moveView(views, 'second', day(2026, 12, 1)).first.toString()).toBe('2026-11-01');
});

test('equal ranges share a key, and a different end or no range does not', () => {
  const range = { start: day(2026, 12, 1), end: day(2026, 12, 18) };
  expect(rangeKey(range)).toBe(rangeKey({ start: day(2026, 12, 1), end: day(2026, 12, 18) }));
  expect(rangeKey(range)).not.toBe(rangeKey({ start: day(2026, 12, 1), end: day(2026, 12, 19) }));
  expect(rangeKey(null)).toBe('');
});
