import { describe, expect, test } from 'vitest';

import {
  resolveResponsive,
  resolveWithoutViewport,
  widerBreakpoint,
} from './responsive';

const matchingUpTo = (rem: number) => (query: string): boolean =>
  Number(/min-width: (\d+)rem/.exec(query)?.[1]) <= rem;

describe('resolveResponsive', () => {
  test('a plain value resolves to itself', () => {
    expect(resolveResponsive('table', () => false)).toBe('table');
  });

  test.each([
    { viewport: 30, expected: 'base' },
    { viewport: 40, expected: 'sm' },
    { viewport: 48, expected: 'md' },
    { viewport: 80, expected: 'lg' },
  ])('at $viewport rem resolves to the $expected value', ({ viewport, expected }) => {
    const value = { base: 'base', sm: 'sm', md: 'md', lg: 'lg' };
    expect(resolveResponsive(value, matchingUpTo(viewport))).toBe(expected);
  });

  test('a breakpoint without a value keeps the value of the narrower one', () => {
    expect(resolveResponsive({ base: 'grid', sm: 'table' }, matchingUpTo(80))).toBe('table');
  });

  test('a false value of a matching breakpoint replaces the base', () => {
    expect(resolveResponsive({ base: true, sm: false }, matchingUpTo(40))).toBe(false);
  });
});

describe('resolveWithoutViewport', () => {
  test('a plain value is known', () => {
    expect(resolveWithoutViewport(false)).toBe(false);
  });

  test('a value per breakpoint is unknown', () => {
    expect(resolveWithoutViewport({ base: 'grid', sm: 'table' })).toBeUndefined();
  });
});

describe('widerBreakpoint', () => {
  test.each([
    { first: 'sm', second: undefined, expected: 'sm' },
    { first: 'sm', second: 'lg', expected: 'lg' },
    { first: 'lg', second: 'md', expected: 'lg' },
    { first: 'md', second: 'md', expected: 'md' },
  ] as const)('of $first and $second is $expected', ({ first, second, expected }) => {
    expect(widerBreakpoint(first, second)).toBe(expected);
  });
});
