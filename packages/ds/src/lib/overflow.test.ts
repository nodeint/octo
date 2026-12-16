import { describe, expect, test } from 'vitest';

import { type ItemState, type ItemStates, type OverflowCandidate, planCollapse, shownRowWidth } from './overflow';

const GAP = 4;
const TRIGGER = 30;

function item(value: string, overrides: Partial<OverflowCandidate> = {}): OverflowCandidate {
  return { value, width: 40, compactWidth: null, priority: 0, collapse: 'menu', follows: null, ...overrides };
}

function states(entries: Readonly<Record<string, ItemState>>): ItemStates {
  return new Map(Object.entries(entries));
}

const THREE = [item('a'), item('b'), item('c')];
// Three 40 px items and two 4 px gaps: 128 px.

describe('planCollapse', () => {
  test('hides nothing when every item fits', () => {
    expect(planCollapse({ items: THREE, available: 128, gap: GAP, triggerWidth: TRIGGER })).toEqual(states({}));
  });

  test('hides nothing when the items fit but leave no room for a trigger', () => {
    expect(planCollapse({ items: THREE, available: 130, gap: GAP, triggerWidth: 200 })).toEqual(states({}));
  });

  test('hides the last item first and leaves room for the trigger and its gap', () => {
    // Budget: 100 - 30 - 4 = 66; "a" and "b" take 84, "a" alone takes 40.
    expect(planCollapse({ items: THREE, available: 100, gap: GAP, triggerWidth: TRIGGER })).toEqual(states({ c: 'menu', b: 'menu' }));
  });

  test('hides one item when the rest fit beside the trigger', () => {
    // Budget: 120 - 30 - 4 = 86; "a" and "b" take 84.
    expect(planCollapse({ items: THREE, available: 120, gap: GAP, triggerWidth: TRIGGER })).toEqual(states({ c: 'menu' }));
  });

  test('hides the lowest priority first, last-first among equals', () => {
    const items = [item('a', { priority: 2 }), item('b', { priority: 1 }), item('c', { priority: 1 })];
    expect(planCollapse({ items, available: 120, gap: GAP, triggerWidth: TRIGGER })).toEqual(states({ c: 'menu' }));
    expect(planCollapse({ items, available: 100, gap: GAP, triggerWidth: TRIGGER })).toEqual(states({ c: 'menu', b: 'menu' }));
  });

  test('never hides an item that is not collapsible', () => {
    const items = [item('a'), item('b', { collapse: null }), item('c')];
    expect(planCollapse({ items, available: 100, gap: GAP, triggerWidth: TRIGGER })).toEqual(states({ c: 'menu', a: 'menu' }));
  });

  test('hides every collapsible item when the pinned items alone overflow', () => {
    const items = [item('a', { collapse: null, width: 90 }), item('b'), item('c')];
    expect(planCollapse({ items, available: 60, gap: GAP, triggerWidth: TRIGGER })).toEqual(states({ c: 'menu', b: 'menu' }));
  });

  test('treats a sub-pixel overshoot as fitting', () => {
    expect(planCollapse({ items: THREE, available: 127.6, gap: GAP, triggerWidth: TRIGGER })).toEqual(states({}));
    expect(planCollapse({ items: THREE, available: 127.4, gap: GAP, triggerWidth: TRIGGER })).not.toEqual(states({}));
  });
});

function plan(items: readonly OverflowCandidate[], available: number, triggerWidth = TRIGGER): ItemStates {
  return planCollapse({ items, available, gap: GAP, triggerWidth });
}

describe('planCollapse with compact forms, hiding and followers', () => {
  test('shows the compact form when that alone makes the row fit', () => {
    // 40 + 40 + 20 and two gaps: 108.
    const items = [item('a'), item('b'), item('c', { compactWidth: 20 })];
    expect(plan(items, 108)).toEqual(states({ c: 'compact' }));
  });

  test('reserves no trigger width for an item that hides', () => {
    // Without "c" the row takes 84, which fits 84 only when no trigger is added.
    const items = [item('a'), item('b'), item('c', { collapse: 'hide' })];
    expect(plan(items, 84, 200)).toEqual(states({ c: 'hidden' }));
  });

  test.each([
    { target: 'menu', removed: 'menu' },
    { target: 'hide', removed: 'hidden' },
  ] as const)('takes an item through compact, then $removed, as room shrinks', ({ target, removed }) => {
    const items = [item('a'), item('b', { width: 100, compactWidth: 60, collapse: target })];
    expect(plan(items, 110)).toEqual(states({ b: 'compact' }));
    expect(plan(items, 90)).toEqual(states({ b: removed }));
  });

  test('finishes the steps of one item before the next item starts', () => {
    const items = [item('a', { width: 100, compactWidth: 60, priority: 1, collapse: 'hide' }), item('b', { collapse: 'hide' })];
    expect(plan(items, 120)).toEqual(states({ b: 'hidden' }));
  });

  test('hides a follower in the same step as the item it follows', () => {
    // Without "c" and its 40 px follower the row takes 40; the follower takes no step of its own.
    const items = [item('a', { collapse: null }), item('rule', { collapse: null, follows: 'c' }), item('c', { collapse: 'hide' })];
    expect(plan(items, 128)).toEqual(states({}));
    expect(plan(items, 100)).toEqual(states({ c: 'hidden', rule: 'hidden' }));
  });

  test('keeps a follower while the item it follows is compact', () => {
    const items = [item('rule', { collapse: null, follows: 'c' }), item('c', { compactWidth: 20 })];
    expect(plan(items, 64)).toEqual(states({ c: 'compact' }));
  });

  test.each([40, 50])('skips a compact form %i px wide beside a 40 px full form', (compactWidth) => {
    const items = [item('a'), item('b', { compactWidth, collapse: 'hide' })];
    expect(plan(items, 60)).toEqual(states({ b: 'hidden' }));
  });

  const MIXED = [
    item('info', { width: 120, compactWidth: 70, priority: 1, collapse: 'hide' }),
    item('rule', { width: 1, collapse: null, follows: 'size' }),
    item('size', { width: 90, collapse: 'hide' }),
    item('action', { width: 50, priority: 2 }),
    item('controls', { width: 100, collapse: null }),
  ];

  test('never collapses more when there is more room', () => {
    const rank = { full: 0, compact: 1, menu: 2, hidden: 2 };
    let previous = plan(MIXED, 0);
    for (let available = 1; available <= 400; available += 1) {
      const current = plan(MIXED, available);
      const regressed = MIXED.filter(({ value }) => rank[current.get(value) ?? 'full'] > rank[previous.get(value) ?? 'full']);
      expect(regressed).toEqual([]);
      previous = current;
    }
  });

  test('gives the same states for the same input, whatever was planned before', () => {
    const first = plan(MIXED, 250);
    plan(MIXED, 100);
    plan(MIXED, 400);
    expect(plan(MIXED, 250)).toEqual(first);
  });

  test.each([
    { estimate: 'underestimated', triggerWidth: 0, expected: states({ c: 'menu' }) },
    { estimate: 'exact', triggerWidth: 10, expected: states({ c: 'menu' }) },
    { estimate: 'overestimated', triggerWidth: 60, expected: states({ c: 'menu', b: 'menu' }) },
  ])('plans for an $estimate trigger width', ({ triggerWidth, expected }) => {
    const items = [item('a', { width: 50 }), item('b', { width: 50 }), item('c', { width: 50 })];
    expect(planCollapse({ items, available: 110, gap: 0, triggerWidth })).toEqual(expected);
  });

  test('hides one more item once an underestimated trigger is measured', () => {
    const items = [item('a', { width: 50 }), item('b', { width: 50 }), item('c', { width: 50 })];
    expect(planCollapse({ items, available: 110, gap: 0, triggerWidth: 40 })).toEqual(states({ c: 'menu', b: 'menu' }));
  });
});

describe('shownRowWidth', () => {
  test('counts a compact item at its compact width', () => {
    const items = [item('a'), item('b', { compactWidth: 20 })];
    expect(shownRowWidth({ items, states: states({ b: 'compact' }), gap: GAP, triggerWidth: TRIGGER })).toBe(64);
  });

  test('adds no trigger for items that are hidden outside the menu', () => {
    expect(shownRowWidth({ items: THREE, states: states({ c: 'hidden' }), gap: GAP, triggerWidth: TRIGGER })).toBe(84);
  });

  test('is the whole row when nothing is hidden, with no trigger', () => {
    expect(shownRowWidth({ items: THREE, states: states({}), gap: GAP, triggerWidth: TRIGGER })).toBe(128);
  });

  test('drops the hidden items and adds the trigger and its gap', () => {
    // "a" and "b" take 80, the trigger 30, two gaps 8.
    expect(shownRowWidth({ items: THREE, states: states({ c: 'menu' }), gap: GAP, triggerWidth: TRIGGER })).toBe(118);
  });

  test('is only the trigger when every item is hidden', () => {
    expect(shownRowWidth({ items: THREE, states: states({ a: 'menu', b: 'menu', c: 'menu' }), gap: GAP, triggerWidth: TRIGGER })).toBe(30);
  });
});
