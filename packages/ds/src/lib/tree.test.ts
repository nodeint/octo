import { describe, expect, test } from 'vitest';

import { inlineCenterOffset, inlineStartOffset, resolveTreeKey, type TreeNavItem } from './tree';

describe('inlineCenterOffset', () => {
  const container = { left: 100, right: 400, width: 300 };
  const icon = { left: 120, right: 140, width: 20 };

  test('measures from the left edge when reading left to right', () => {
    expect(inlineCenterOffset(container, icon, 'ltr')).toBe(30);
  });

  test('measures from the right edge when reading right to left', () => {
    const mirrored = { left: 360, right: 380, width: 20 };
    expect(inlineCenterOffset(container, mirrored, 'rtl')).toBe(30);
  });
});

describe('inlineStartOffset', () => {
  const container = { left: 100, right: 400, width: 300 };

  test('measures from the left edge to the start of the target when reading left to right', () => {
    expect(inlineStartOffset(container, { left: 150, right: 250, width: 100 }, 'ltr')).toBe(50);
  });

  test('measures from the right edge to the start of the target when reading right to left', () => {
    expect(inlineStartOffset(container, { left: 250, right: 350, width: 100 }, 'rtl')).toBe(50);
  });
});

describe('resolveTreeKey', () => {
  // src (open)
  //   components (open)
  //     Button.tsx
  //   index.ts
  // package.json
  // docs (closed)
  const items: readonly TreeNavItem[] = [
    { level: 1, expanded: true },
    { level: 2, expanded: true },
    { level: 3, expanded: undefined },
    { level: 2, expanded: undefined },
    { level: 1, expanded: undefined },
    { level: 1, expanded: false },
  ];

  test.each([
    { current: 0, key: 'next', expected: { type: 'focus', index: 1 } },
    { current: 5, key: 'next', expected: undefined },
    { current: 2, key: 'previous', expected: { type: 'focus', index: 1 } },
    { current: 0, key: 'previous', expected: undefined },
    { current: 3, key: 'first', expected: { type: 'focus', index: 0 } },
    { current: 3, key: 'last', expected: { type: 'focus', index: 5 } },
  ] as const)('$key from row $current', ({ current, key, expected }) => {
    expect(resolveTreeKey(items, current, key)).toEqual(expected);
  });

  test('enter opens a closed branch', () => {
    expect(resolveTreeKey(items, 5, 'enter')).toEqual({ type: 'expand' });
  });

  test('enter moves from an open branch to its first child', () => {
    expect(resolveTreeKey(items, 1, 'enter')).toEqual({ type: 'focus', index: 2 });
  });

  test('enter does nothing on a leaf', () => {
    expect(resolveTreeKey(items, 4, 'enter')).toBeUndefined();
  });

  test('enter does nothing on an open branch with no visible child', () => {
    expect(resolveTreeKey([{ level: 1, expanded: true }, { level: 1, expanded: undefined }], 0, 'enter')).toBeUndefined();
  });

  test('leave closes an open branch', () => {
    expect(resolveTreeKey(items, 1, 'leave')).toEqual({ type: 'collapse' });
  });

  test('leave moves from a leaf to the nearest row one level up', () => {
    expect(resolveTreeKey(items, 3, 'leave')).toEqual({ type: 'focus', index: 0 });
    expect(resolveTreeKey(items, 2, 'leave')).toEqual({ type: 'focus', index: 1 });
  });

  test('leave does nothing on a top-level row that cannot close', () => {
    expect(resolveTreeKey(items, 4, 'leave')).toBeUndefined();
    expect(resolveTreeKey(items, 5, 'leave')).toBeUndefined();
  });
});
