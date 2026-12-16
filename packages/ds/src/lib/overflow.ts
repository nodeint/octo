/** Where an item goes when even its smallest form does not fit. */
type CollapseTarget = 'menu' | 'hide'

/** How an item is shown when it is not shown in full. */
type ItemState = 'compact' | 'menu' | 'hidden'

/** The state of every item that is not shown in full, by value. */
type ItemStates = ReadonlyMap<string, ItemState>

/** One item of an overflow list, in DOM order. */
type OverflowCandidate = Readonly<{
  value: string
  /** Border-box inline size of the full form. */
  width: number
  /** Border-box inline size of the compact form, or `null` when the item has none. */
  compactWidth: number | null
  /** Higher priority stays visible longer. */
  priority: number
  /** Where the item goes when it does not fit, or `null` when it stays. */
  collapse: CollapseTarget | null
  /** The value of the item this one leaves the row with, or `null`. A follower takes no steps of its own. */
  follows: string | null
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

type CollapseStep = Readonly<{ value: string, state: ItemState }>

/** Absorbs sub-pixel rounding in measured sizes. */
const TOLERANCE = 0.5;

/** The width of a row of items: their widths and the gaps between them. */
function rowWidth(widths: readonly number[], gap: number): number {
  if (widths.length === 0) return 0;
  return widths.reduce((sum, width) => sum + width, 0) + gap * (widths.length - 1);
}

type ShownRowInput = Readonly<{
  items: readonly OverflowCandidate[]
  states: ItemStates
  /** `column-gap` of the list. */
  gap: number
  /** Border-box inline size of the menu trigger. */
  triggerWidth: number
}>

/**
 * The width of the row in `states`: the active form of each item that stays, then the menu trigger when any item is
 * in the menu, with the gaps between them.
 */
function shownRowWidth({ items, states, gap, triggerWidth }: ShownRowInput): number {
  const widths: number[] = [];
  let hasMenu = false;
  for (const item of items) {
    const state = states.get(item.value);
    if (state === undefined) widths.push(item.width);
    else if (state === 'compact') widths.push(item.compactWidth ?? item.width);
    else hasMenu ||= state === 'menu';
  }
  if (hasMenu) widths.push(triggerWidth);
  return rowWidth(widths, gap);
}

/** The steps one item can take, smallest loss first. A compact form that is not narrower is no step. */
function stepsOf({ value, width, compactWidth, collapse }: OverflowCandidate): CollapseStep[] {
  const steps: CollapseStep[] = [];
  if (compactWidth !== null && compactWidth < width) steps.push({ value, state: 'compact' });
  if (collapse !== null) steps.push({ value, state: collapse === 'menu' ? 'menu' : 'hidden' });
  return steps;
}

/** Every step of the row, in the order they are taken: items by ascending priority, ties last-first in DOM order. */
function collapseSteps(items: readonly OverflowCandidate[]): CollapseStep[] {
  return items
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => item.follows === null)
    .sort((first, second) => first.item.priority - second.item.priority || second.index - first.index)
    .flatMap(({ item }) => stepsOf(item));
}

/**
 * The states that make the row, and the menu trigger when an item is in the menu, fit `available`. Steps are taken
 * until the row fits, or until none is left. A follower is hidden in the step that removes the item it follows.
 */
function planCollapse(input: CollapseInput): ItemStates {
  const { items, available } = input;
  const states = new Map<string, ItemState>();
  for (const { value, state } of collapseSteps(items)) {
    if (shownRowWidth({ ...input, states }) <= available + TOLERANCE) break;
    states.set(value, state);
    if (state === 'compact') continue;
    for (const item of items) {
      if (item.follows === value) states.set(item.value, 'hidden');
    }
  }
  return states;
}

export { planCollapse, shownRowWidth };
export type { CollapseTarget, ItemState, ItemStates, OverflowCandidate };
