/** The reading direction of the tree, from the computed `direction` of its root. */
type TreeDirection = 'ltr' | 'rtl';

/** The horizontal extent of an element, as `DOMRect` reports it. */
type TreeRect = Readonly<{ left: number, right: number, width: number }>;

const HALF = 0.5;

/**
 * The distance from the inline-start edge of `container` to the center of `target`. A guide line placed at this
 * `inset-inline-start` runs through the middle of the leading icon, in either reading direction.
 */
function inlineCenterOffset(container: TreeRect, target: TreeRect, direction: TreeDirection): number {
  const halfWidth = target.width * HALF;
  return direction === 'rtl'
    ? container.right - (target.right - halfWidth)
    : target.left + halfWidth - container.left;
}

/**
 * The distance from the inline-start edge of `container` to the inline-start edge of `target`. Content indented by
 * this much starts where `target` starts, in either reading direction.
 */
function inlineStartOffset(container: TreeRect, target: TreeRect, direction: TreeDirection): number {
  return direction === 'rtl' ? container.right - target.right : target.left - container.left;
}

/** A visible row a person can focus: its depth, and whether it is open (`undefined` for a leaf). */
type TreeNavItem = Readonly<{ level: number, expanded: boolean | undefined }>;

/** A key of the tree pattern, named by reading direction: `enter` goes toward the children, `leave` the parent. */
type TreeKey = 'next' | 'previous' | 'first' | 'last' | 'enter' | 'leave';

type TreeNavAction =
  | Readonly<{ type: 'focus', index: number }>
  | Readonly<{ type: 'expand' | 'collapse' }>;

/** The parent of the item at `index`: the nearest item before it that sits one level up. */
function findParentIndex(items: readonly TreeNavItem[], index: number): number | undefined {
  const { level } = items[index];
  for (let candidate = index - 1; candidate >= 0; candidate -= 1) {
    if (items[candidate].level < level) {
      return candidate;
    }
  }
  return undefined;
}

/** Right: open a closed branch, or step into an open one. A leaf has nothing to enter. */
function resolveEnter(items: readonly TreeNavItem[], current: number): TreeNavAction | undefined {
  const item = items[current];
  if (item.expanded === undefined) {
    return undefined;
  }
  if (!item.expanded) {
    return { type: 'expand' };
  }
  const hasChild = current + 1 < items.length && items[current + 1].level > item.level;
  return hasChild ? { type: 'focus', index: current + 1 } : undefined;
}

/** Left: close an open branch, else go up to the parent. */
function resolveLeave(items: readonly TreeNavItem[], current: number): TreeNavAction | undefined {
  if (items[current].expanded === true) {
    return { type: 'collapse' };
  }
  const parent = findParentIndex(items, current);
  return parent === undefined ? undefined : { type: 'focus', index: parent };
}

/**
 * What a key does to the tree, following the WAI-ARIA tree pattern. `items` are the visible rows in document order
 * and `current` is the focused one. It returns `undefined` when the key has no effect, so the caller lets the
 * browser handle it.
 */
function resolveTreeKey(items: readonly TreeNavItem[], current: number, key: TreeKey): TreeNavAction | undefined {
  switch (key) {
    case 'next':
      return current < items.length - 1 ? { type: 'focus', index: current + 1 } : undefined;
    case 'previous':
      return current > 0 ? { type: 'focus', index: current - 1 } : undefined;
    case 'first':
      return { type: 'focus', index: 0 };
    case 'last':
      return { type: 'focus', index: items.length - 1 };
    case 'enter':
      return resolveEnter(items, current);
    case 'leave':
      return resolveLeave(items, current);
    default: {
      const unreachable: never = key;
      return unreachable;
    }
  }
}

export { inlineCenterOffset, inlineStartOffset, resolveTreeKey };
export type { TreeKey, TreeNavItem };
