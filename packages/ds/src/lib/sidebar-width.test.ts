import { describe, expect, test } from 'vitest';

import { clampWidth, widthAfterDrag, widthAfterKey } from './sidebar-width';

const LIMITS = { min: 200, max: 480 };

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

  test('widens a left sidebar when the rail moves toward the end of the line', () => {
    expect(widthAfterDrag({ ...drag, side: 'left', currentX: 140 })).toBe(296);
  });

  test('widens a right sidebar when the rail moves toward the start of the line', () => {
    expect(widthAfterDrag({ ...drag, side: 'right', currentX: 60 })).toBe(296);
  });

  test('stops at the limits however far the rail is dragged', () => {
    expect(widthAfterDrag({ ...drag, side: 'left', currentX: 1000 })).toBe(480);
    expect(widthAfterDrag({ ...drag, side: 'left', currentX: -1000 })).toBe(200);
  });
});

describe('widthAfterKey', () => {
  const key = { width: 256, step: 16, ...LIMITS };

  test.each([
    { side: 'left', key: 'ArrowRight', expected: 272 },
    { side: 'left', key: 'ArrowLeft', expected: 240 },
    { side: 'right', key: 'ArrowLeft', expected: 272 },
    { side: 'right', key: 'ArrowRight', expected: 240 },
  ] as const)('$key on a $side sidebar gives $expected', ({ side, key: pressed, expected }) => {
    expect(widthAfterKey({ ...key, side, key: pressed })).toBe(expected);
  });

  test('jumps to the limits with Home and End', () => {
    expect(widthAfterKey({ ...key, side: 'left', key: 'Home' })).toBe(200);
    expect(widthAfterKey({ ...key, side: 'left', key: 'End' })).toBe(480);
  });

  test('does not step past a limit', () => {
    expect(widthAfterKey({ ...key, width: 476, side: 'left', key: 'ArrowRight' })).toBe(480);
  });

  test('ignores a key that does not resize', () => {
    expect(widthAfterKey({ ...key, side: 'left', key: 'Enter' })).toBeUndefined();
  });
});
