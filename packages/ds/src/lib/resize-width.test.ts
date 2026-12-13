import { describe, expect, test } from 'vitest';

import { clampWidth, toGrowDirection, widthAfterDrag, widthAfterKey } from './resize-width';

const LIMITS = { min: 200, max: 480 };

describe('toGrowDirection', () => {
  test.each([
    { edge: 'end', isRightToLeft: false, expected: 'right' },
    { edge: 'start', isRightToLeft: false, expected: 'left' },
    { edge: 'end', isRightToLeft: true, expected: 'left' },
    { edge: 'start', isRightToLeft: true, expected: 'right' },
  ] as const)('widens toward $expected from the $edge edge (rtl: $isRightToLeft)', ({ edge, isRightToLeft, expected }) => {
    expect(toGrowDirection(edge, isRightToLeft)).toBe(expected);
  });
});

describe('clampWidth', () => {
  test.each([
    { width: 100, expected: 200 },
    { width: 300, expected: 300 },
    { width: 900, expected: 480 },
  ])('clamps $width to $expected', ({ width, expected }) => {
    expect(clampWidth(width, LIMITS)).toBe(expected);
  });
});

describe('widthAfterDrag', () => {
  const drag = { startWidth: 256, startX: 100, ...LIMITS };

  test('widens toward the right when the element grows to the right', () => {
    expect(widthAfterDrag({ ...drag, grows: 'right', currentX: 140 })).toBe(296);
  });

  test('widens toward the left when the element grows to the left', () => {
    expect(widthAfterDrag({ ...drag, grows: 'left', currentX: 60 })).toBe(296);
  });

  test('stops at the limits however far the handle is dragged', () => {
    expect(widthAfterDrag({ ...drag, grows: 'right', currentX: 1000 })).toBe(480);
    expect(widthAfterDrag({ ...drag, grows: 'right', currentX: -1000 })).toBe(200);
  });
});

describe('widthAfterKey', () => {
  const key = { width: 256, step: 16, ...LIMITS };

  test.each([
    { grows: 'right', key: 'ArrowRight', expected: 272 },
    { grows: 'right', key: 'ArrowLeft', expected: 240 },
    { grows: 'left', key: 'ArrowLeft', expected: 272 },
    { grows: 'left', key: 'ArrowRight', expected: 240 },
  ] as const)('$key on an element growing $grows gives $expected', ({ grows, key: pressed, expected }) => {
    expect(widthAfterKey({ ...key, grows, key: pressed })).toBe(expected);
  });

  test('jumps to the limits with Home and End', () => {
    expect(widthAfterKey({ ...key, grows: 'right', key: 'Home' })).toBe(200);
    expect(widthAfterKey({ ...key, grows: 'right', key: 'End' })).toBe(480);
  });

  test('ignores End when there is no widest width', () => {
    expect(widthAfterKey({ ...key, max: Number.POSITIVE_INFINITY, grows: 'right', key: 'End' })).toBeUndefined();
  });

  test('does not step past a limit', () => {
    expect(widthAfterKey({ ...key, width: 476, grows: 'right', key: 'ArrowRight' })).toBe(480);
  });

  test('ignores a key that does not resize', () => {
    expect(widthAfterKey({ ...key, grows: 'right', key: 'Enter' })).toBeUndefined();
  });
});
