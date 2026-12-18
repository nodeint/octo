import { describe, expect, test } from 'vitest';

import { decideTop, focusCorrection, type Rect, visibleScrollport } from './affix';

function rect(top: number, left: number, width: number, height: number): Rect {
  return { top, left, width, height };
}

const VIEWPORT = { width: 1000, height: 800 };

describe('visibleScrollport', () => {
  test('leaves out the borders and the scrollbar of an element container', () => {
    const container = {
      kind: 'element',
      bounds: rect(100, 50, 400, 300),
      clientTop: 2,
      clientLeft: 3,
      clientWidth: 385,
      clientHeight: 290,
    } as const;
    expect(visibleScrollport({ container, viewport: VIEWPORT })).toEqual(rect(102, 53, 385, 290));
  });

  test('uses the layout viewport, not the page, for the document', () => {
    expect(visibleScrollport({ container: { kind: 'document' }, viewport: VIEWPORT })).toEqual(rect(0, 0, 1000, 800));
  });

  test('cuts a container that sticks out of the window to its on-screen part', () => {
    const container = {
      kind: 'element',
      bounds: rect(-200, 800, 400, 600),
      clientTop: 0,
      clientLeft: 0,
      clientWidth: 400,
      clientHeight: 600,
    } as const;
    expect(visibleScrollport({ container, viewport: VIEWPORT })).toEqual(rect(0, 800, 200, 400));
  });

  test('is empty for a container outside the window', () => {
    const container = {
      kind: 'element',
      bounds: rect(900, 0, 400, 300),
      clientTop: 0,
      clientLeft: 0,
      clientWidth: 400,
      clientHeight: 300,
    } as const;
    const { width, height } = visibleScrollport({ container, viewport: VIEWPORT });
    expect({ width, height }).toEqual({ width: 0, height: 0 });
  });
});

describe('decideTop', () => {
  const scrollport = rect(100, 0, 600, 500);

  test('keeps the element in the flow while the placeholder is below the offset line', () => {
    expect(decideTop({ placeholder: rect(140, 20, 80, 32), scrollport, offset: 24 })).toBeNull();
  });

  test('keeps the element in the flow while the placeholder is exactly on the offset line', () => {
    expect(decideTop({ placeholder: rect(124, 20, 80, 32), scrollport, offset: 24 })).toBeNull();
  });

  test('pins below the top of the scrollport by the offset once the placeholder passes the line', () => {
    expect(decideTop({ placeholder: rect(123, 20, 80, 32), scrollport, offset: 24 })).toEqual({
      top: 124,
      left: 20,
      width: 80,
    });
  });

  test('takes left and width from the placeholder', () => {
    expect(decideTop({ placeholder: rect(-300, 256, 144, 32), scrollport, offset: 0 })).toEqual({
      top: 100,
      left: 256,
      width: 144,
    });
  });
});

describe('focusCorrection', () => {
  const pinned = rect(24, 500, 100, 40);

  test('is zero for a control left of the pinned element', () => {
    expect(focusCorrection({ target: rect(30, 400, 100, 20), pinned })).toBe(0);
  });

  test('is zero for a control below the pinned element', () => {
    expect(focusCorrection({ target: rect(64, 520, 50, 20), pinned })).toBe(0);
  });

  test('is zero for a control above the pinned element', () => {
    expect(focusCorrection({ target: rect(0, 520, 50, 24), pinned })).toBe(0);
  });

  test('is the distance from the control top to the pinned bottom when the control is covered', () => {
    expect(focusCorrection({ target: rect(30, 520, 50, 20), pinned })).toBe(34);
  });

  test('counts a control that is only partly covered', () => {
    expect(focusCorrection({ target: rect(50, 520, 50, 20), pinned })).toBe(14);
  });
});
