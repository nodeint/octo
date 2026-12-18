import { CalendarDate } from '@internationalized/date';
import { expect, test } from 'vitest';

import { isActivePreset, isPresetDisabled, resolvePreset } from './presets';

const day = (year: number, month: number, date: number): CalendarDate => new CalendarDate(year, month, date);

test('a function preset is given today, and a fixed one ignores it', () => {
  const last7 = resolvePreset((today) => ({ start: today.subtract({ days: 6 }), end: today }), day(2026, 12, 18));
  expect(last7.start.toString()).toBe('2026-12-12');
  expect(last7.end.toString()).toBe('2026-12-18');
  const fixed = resolvePreset({ start: day(2026, 7, 1), end: day(2026, 9, 30) }, day(2026, 12, 18));
  expect(fixed.start.toString()).toBe('2026-07-01');
  expect(fixed.end.toString()).toBe('2026-09-30');
});

test('a preset is active only when both ends equal the value', () => {
  const range = { start: day(2026, 12, 1), end: day(2026, 12, 18) };
  expect(isActivePreset(range, { start: day(2026, 12, 1), end: day(2026, 12, 18) })).toBe(true);
  expect(isActivePreset(range, { start: day(2026, 12, 1), end: day(2026, 12, 17) })).toBe(false);
  expect(isActivePreset(range, { start: day(2026, 12, 1), end: null })).toBe(false);
  expect(isActivePreset(range, null)).toBe(false);
});

test('a preset is disabled when it leaves the min or the max, and kept on the edge', () => {
  const range = { start: day(2026, 12, 1), end: day(2026, 12, 18) };
  expect(isPresetDisabled(range, { minValue: day(2026, 12, 1), maxValue: day(2026, 12, 18) })).toBe(false);
  expect(isPresetDisabled(range, { minValue: day(2026, 12, 2) })).toBe(true);
  expect(isPresetDisabled(range, { maxValue: day(2026, 12, 17) })).toBe(true);
});

test('a preset is disabled when any day of it is unavailable', () => {
  const range = { start: day(2026, 12, 1), end: day(2026, 12, 18) };
  expect(isPresetDisabled(range, { isDateUnavailable: (date) => date.compare(day(2026, 12, 10)) === 0 })).toBe(true);
  expect(isPresetDisabled(range, { isDateUnavailable: (date) => date.compare(day(2026, 12, 19)) === 0 })).toBe(false);
});

test('a reversed preset is disabled', () => {
  expect(isPresetDisabled({ start: day(2026, 12, 18), end: day(2026, 12, 1) }, {})).toBe(true);
});
