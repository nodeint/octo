/** One item of an overflow list, in DOM order. */
type OverflowCandidate = Readonly<{
  value: string
  /** Border-box inline size when shown. */
  width: number
  /** Higher priority stays visible longer. */
  priority: number
  /** Whether the item may move into the menu. */
  collapsible: boolean
}>

type CollapseInput = Readonly<{
  items: readonly OverflowCandidate[]
  /** Content-box inline size of the list. */
  available: number
  /** `column-gap` of the list. */
  gap: number
  /** Border-box inline size of the menu trigger, or the last measured one. */
  triggerWidth: number
}>

/** Absorbs sub-pixel rounding in measured sizes. */
const TOLERANCE = 0.5;

/** The width of a row of items: their widths and the gaps between them. */
function rowWidth(widths: readonly number[], gap: number): number {
  if (widths.length === 0) return 0;
  return widths.reduce((sum, width) => sum + width, 0) + gap * (widths.length - 1);
}

/**
 * The values of the items to hide so the rest, and the menu trigger when something is hidden, fit `available`.
 * Collapsible items hide in ascending `priority`, ties last-first in DOM order.
 */
function planCollapse({ items, available, gap, triggerWidth }: CollapseInput): ReadonlySet<string> {
  const limit = available + TOLERANCE;
  if (rowWidth(items.map((item) => item.width), gap) <= limit) return new Set();

  const budget = available - triggerWidth - gap + TOLERANCE;
  const hideOrder = items
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => item.collapsible)
    .sort((first, second) => first.item.priority - second.item.priority || second.index - first.index);

  const hidden = new Set<string>();
  const shownWidths = (): number[] => items.filter((item) => !hidden.has(item.value)).map((item) => item.width);
  for (const { item } of hideOrder) {
    if (rowWidth(shownWidths(), gap) <= budget) break;
    hidden.add(item.value);
  }
  return hidden;
}

type ShownRowInput = Readonly<{
  items: readonly OverflowCandidate[]
  /** The values of the items that left the row. */
  hidden: ReadonlySet<string>
  /** `column-gap` of the list. */
  gap: number
  /** Border-box inline size of the menu trigger. */
  triggerWidth: number
}>

/**
 * The width of the row once `hidden` items have left it: the items that stay, then the menu trigger when anything is
 * hidden, with the gaps between them.
 */
function shownRowWidth({ items, hidden, gap, triggerWidth }: ShownRowInput): number {
  const widths = items.filter((item) => !hidden.has(item.value)).map((item) => item.width);
  if (hidden.size > 0) widths.push(triggerWidth);
  return rowWidth(widths, gap);
}

export { planCollapse, rowWidth, shownRowWidth };
export type { OverflowCandidate };
