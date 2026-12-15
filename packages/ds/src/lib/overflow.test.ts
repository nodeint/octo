import { describe, expect, test } from 'vitest';

import { type OverflowCandidate, planCollapse, shownRowWidth } from './overflow';

const GAP = 4;
const TRIGGER = 30;

function item(value: string, overrides: Partial<OverflowCandidate> = {}): OverflowCandidate {
  return { value, width: 40, priority: 0, collapsible: true, ...overrides };
}

const THREE = [item('a'), item('b'), item('c')];
// Three 40 px items and two 4 px gaps: 128 px.

describe('planCollapse', () => {
  test('hides nothing when every item fits', () => {
    expect(planCollapse({ items: THREE, available: 128, gap: GAP, triggerWidth: TRIGGER })).toEqual(new Set());
  });

  test('hides nothing when the items fit but leave no room for a trigger', () => {
    expect(planCollapse({ items: THREE, available: 130, gap: GAP, triggerWidth: 200 })).toEqual(new Set());
  });

  test('hides the last item first and leaves room for the trigger and its gap', () => {
    // Budget: 100 - 30 - 4 = 66; "a" and "b" take 84, "a" alone takes 40.
    expect(planCollapse({ items: THREE, available: 100, gap: GAP, triggerWidth: TRIGGER })).toEqual(new Set(['c', 'b']));
  });

  test('hides one item when the rest fit beside the trigger', () => {
    // Budget: 120 - 30 - 4 = 86; "a" and "b" take 84.
    expect(planCollapse({ items: THREE, available: 120, gap: GAP, triggerWidth: TRIGGER })).toEqual(new Set(['c']));
  });

  test('hides the lowest priority first, last-first among equals', () => {
    const items = [item('a', { priority: 2 }), item('b', { priority: 1 }), item('c', { priority: 1 })];
    expect(planCollapse({ items, available: 120, gap: GAP, triggerWidth: TRIGGER })).toEqual(new Set(['c']));
    expect(planCollapse({ items, available: 100, gap: GAP, triggerWidth: TRIGGER })).toEqual(new Set(['c', 'b']));
  });

  test('never hides an item that is not collapsible', () => {
    const items = [item('a'), item('b', { collapsible: false }), item('c')];
    expect(planCollapse({ items, available: 100, gap: GAP, triggerWidth: TRIGGER })).toEqual(new Set(['c', 'a']));
  });

  test('hides every collapsible item when the pinned items alone overflow', () => {
    const items = [item('a', { collapsible: false, width: 90 }), item('b'), item('c')];
    expect(planCollapse({ items, available: 60, gap: GAP, triggerWidth: TRIGGER })).toEqual(new Set(['c', 'b']));
  });

  test('treats a sub-pixel overshoot as fitting', () => {
    expect(planCollapse({ items: THREE, available: 127.6, gap: GAP, triggerWidth: TRIGGER })).toEqual(new Set());
    expect(planCollapse({ items: THREE, available: 127.4, gap: GAP, triggerWidth: TRIGGER })).not.toEqual(new Set());
  });
});

describe('shownRowWidth', () => {
  test('is the whole row when nothing is hidden, with no trigger', () => {
    expect(shownRowWidth({ items: THREE, hidden: new Set(), gap: GAP, triggerWidth: TRIGGER })).toBe(128);
  });

  test('drops the hidden items and adds the trigger and its gap', () => {
    // "a" and "b" take 80, the trigger 30, two gaps 8.
    expect(shownRowWidth({ items: THREE, hidden: new Set(['c']), gap: GAP, triggerWidth: TRIGGER })).toBe(118);
  });

  test('is only the trigger when every item is hidden', () => {
    expect(shownRowWidth({ items: THREE, hidden: new Set(['a', 'b', 'c']), gap: GAP, triggerWidth: TRIGGER })).toBe(30);
  });
});
