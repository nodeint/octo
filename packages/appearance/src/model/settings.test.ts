import { describe, expect, test } from 'vitest';

import {
  clearAxes,
  hasChanges,
  hasWeakFocusRing,
  listOptions,
  listSectionKeys,
  toStored,
} from './settings';

describe('listOptions', () => {
  test('puts the unset option at its position in the scale', () => {
    const options = listOptions(['compact', 'airy'], { defaultAt: 1 });
    expect(options.map(({ value }) => value)).toEqual(['compact', 'default', 'airy']);
  });

  test('adds no unset option when a value already is the default', () => {
    expect(listOptions(['teal', 'blue'], {}, 'teal').map(({ value }) => value)).toEqual(['teal', 'blue']);
  });
});

describe('toStored', () => {
  test.each([
    { option: 'default', defaultValue: undefined, expected: undefined },
    { option: 'teal', defaultValue: 'teal', expected: undefined },
    { option: 'blue', defaultValue: 'teal', expected: 'blue' },
  ])('stores $option as $expected', ({ option, defaultValue, expected }) => {
    expect(toStored(option, defaultValue)).toBe(expected);
  });
});

describe('listSectionKeys', () => {
  test('lists only the axes of the given section', () => {
    const settings = {
      font: { group: 'type', section: 'content', label: 'Content font' },
      headingFont: { group: 'type', section: 'heading', label: 'Heading font' },
      size: { group: 'type', section: 'content', label: 'Content size' },
    } as const;
    expect(listSectionKeys('content', settings)).toEqual(['font', 'size']);
  });
});

describe('hasChanges', () => {
  test.each([
    { keys: ['font', 'size'], expected: true },
    { keys: ['shadow'], expected: false },
  ] as const)('tells whether $keys hold a value', ({ keys, expected }) => {
    expect(hasChanges({ size: 'large' }, keys)).toBe(expected);
  });
});

describe('clearAxes', () => {
  test('returns every given axis to the default', () => {
    expect(clearAxes(['font', 'size'])).toStrictEqual({ font: undefined, size: undefined });
  });
});

describe('hasWeakFocusRing', () => {
  test.each([
    { appearance: { ringHalo: 'none' }, expected: true },
    { appearance: { ringHalo: 'none', ringOffset: 'gap' }, expected: false },
    { appearance: { ringHalo: 'thin' }, expected: false },
  ])('is $expected for $appearance', ({ appearance, expected }) => {
    expect(hasWeakFocusRing(appearance)).toBe(expected);
  });
});
