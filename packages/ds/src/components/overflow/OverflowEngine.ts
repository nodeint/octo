import { flushSync } from 'react-dom';

import {
  type CollapseTarget,
  type ItemState,
  type ItemStates,
  type OverflowCandidate,
  planCollapse,
  shownRowWidth,
} from '../../lib/overflow';
import { focusInside, isFocusLost, moveFocusFrom } from './OverflowFocus';

type ElementRef = Readonly<{ current: HTMLElement | null }>

type ItemRecord = Readonly<{
  value: string
  priority: number
  collapse: CollapseTarget | null
  follows: string | null
  elementRef: ElementRef
  /** The compact form, or `null` when the item has none. */
  compactRef: ElementRef | null
}>

type LiveItem = Readonly<{ record: ItemRecord, element: HTMLElement, compact: HTMLElement | null }>

type ListRecord = Readonly<{ element: HTMLElement, isFilling: boolean }>

type FocusOrigin = Readonly<{ value: string, element: HTMLElement }>

type Commit = (next: ItemStates) => void

const NODE_ENV_PRODUCTION = 'production';
const CONTENT_SIZE_PROPERTY = '--overflow-content-size';
/** On a filling list while its items are measured: it lifts the cap that keeps inactive forms inside the list. */
const MEASURING_ATTRIBUTE = 'data-overflow-measuring';
const NO_STATES: ItemStates = new Map();
/** A size change settles in an estimate, an exact pass and a confirming one. */
const EXPECTED_PASSES = 3;

/** Whether development-only warnings run. */
function isDevelopment(): boolean {
  return process.env.NODE_ENV !== NODE_ENV_PRODUCTION;
}

function isSameStates(first: ItemStates, second: ItemStates): boolean {
  return first.size === second.size && [...first].every(([value, state]) => second.get(value) === state);
}

function commitNow(setStates: Commit, next: ItemStates): void {
  flushSync(() => { setStates(next); });
}

function isShownState(state: ItemState | undefined): boolean {
  return state === undefined || state === 'compact';
}

function pixels(value: string): number {
  return Number.parseFloat(value) || 0;
}

/** The content-box inline size, fractional, which `clientWidth` would round and pad. */
function contentWidth(element: HTMLElement): number {
  const style = getComputedStyle(element);
  const inset = pixels(style.paddingLeft) + pixels(style.paddingRight)
    + pixels(style.borderLeftWidth) + pixels(style.borderRightWidth);
  return element.getBoundingClientRect().width - inset;
}

function byDocumentOrder(first: LiveItem, second: LiveItem): number {
  return first.element.compareDocumentPosition(second.element) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}

function formsOf({ element, compact }: LiveItem): HTMLElement[] {
  return compact === null ? [element] : [element, compact];
}

/** The form an item shows in `state`, or `null` when it is out of the row. */
function activeFormOf({ element, compact }: LiveItem, state: ItemState | undefined): HTMLElement | null {
  if (state === 'compact') return compact ?? element;
  return state === undefined ? element : null;
}

function toCandidate({ record, element, compact }: LiveItem): OverflowCandidate {
  return {
    value: record.value,
    width: element.getBoundingClientRect().width,
    compactWidth: compact?.getBoundingClientRect().width ?? null,
    priority: record.priority,
    collapse: record.collapse,
    follows: record.follows,
  };
}

/**
 * The state behind one `Overflow.Root`: the registered elements, the item states and the measurement that decides
 * them. The parts register their element; `Root` connects it to React state and runs `afterCommit` after every commit.
 *
 * One size change can take several passes, because the menu trigger can only be measured once a pass has rendered it.
 * Focus, and what `useItem` reports, follow the states of the last pass: the ones a new plan agrees with.
 */
class OverflowEngine {
  private states: ItemStates = NO_STATES;
  private settledStates: ItemStates = NO_STATES;
  private list: ListRecord | null = null;
  private trigger: HTMLElement | null = null;
  private triggerWidth = 0;
  private readonly items = new Map<string, ItemRecord>();
  private readonly menuItems = new Map<string, string>();
  private readonly listeners = new Set<() => void>();
  private observer: ResizeObserver | null = null;
  private setStates: Commit | null = null;
  private origin: FocusOrigin | null = null;
  private passes = 0;
  private isMenuOpen = false;
  private readonly warned = new Set<string>();
  private readonly warnedOnce = new Set<string>();
  private checkFrame: number | null = null;

  /** Starts observing sizes and applies results through `setStates`. Returns the function that stops it. */
  public connect(setStates: Commit): () => void {
    const observer = new ResizeObserver(() => { this.resize(); });
    this.observer = observer;
    this.setStates = setStates;
    for (const element of this.observedElements()) observer.observe(element);
    return () => {
      observer.disconnect();
      this.observer = null;
      this.setStates = null;
    };
  }

  /** Runs in a layout effect after every commit: plans again, and finishes the change once the plan holds. */
  public afterCommit(): void {
    if (this.setStates !== null) this.pass(this.setStates);
  }

  public registerList(element: HTMLElement, isFilling: boolean): () => void {
    this.list = { element, isFilling };
    if (isFilling) element.style.removeProperty(CONTENT_SIZE_PROPERTY);
    this.observer?.observe(element);
    // The list is sized to what is shown, so a host that grows or shrinks around it is seen on the host.
    const host = element.parentElement;
    if (host !== null) this.observer?.observe(host);
    return () => {
      this.observer?.unobserve(element);
      if (host !== null) this.observer?.unobserve(host);
      this.list = null;
    };
  }

  public registerItem(id: string, record: ItemRecord): () => void {
    if (isDevelopment()) this.warnOnDuplicate(record.value);
    this.items.set(id, record);
    const elements = [record.elementRef.current, record.compactRef?.current ?? null]
      .filter((element) => element !== null);
    for (const element of elements) this.observer?.observe(element);
    return () => {
      this.items.delete(id);
      for (const element of elements) this.observer?.unobserve(element);
    };
  }

  public registerTrigger(element: HTMLElement): () => void {
    this.trigger = element;
    this.observer?.observe(element);
    return () => {
      this.observer?.unobserve(element);
      this.trigger = null;
    };
  }

  public registerMenuItem(id: string, value: string): () => void {
    this.menuItems.set(id, value);
    this.scheduleMenuRowCheck();
    return () => {
      this.menuItems.delete(id);
      this.scheduleMenuRowCheck();
    };
  }

  /** Calls `listener` whenever a change settles. Returns the function that stops it. */
  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  }

  /** Whether the item is in the row, in either form, as of the last settled change. */
  public isShown(value: string): boolean {
    return isShownState(this.settledStates.get(value));
  }

  /** Moves focus off the item `value`, unless focus is already somewhere outside it. */
  public moveFocusOut(value: string): void {
    const item = this.findItem(value);
    if (item === null) return;
    const forms = formsOf(item);
    if (!isFocusLost(document) && !forms.some((form) => form.contains(document.activeElement))) return;
    this.moveFocusFrom(item);
  }

  /** Development only: warns the first time it is called with `message`. */
  public warnOnce(message: string): void {
    if (!isDevelopment() || this.warnedOnce.has(message)) return;
    this.warnedOnce.add(message);
    console.warn(`[Overflow] ${message}`);
  }

  /** Development only: the trigger reports whether its menu is open. */
  public reportMenuOpen(isOpen: boolean): void {
    this.isMenuOpen = isOpen;
    if (isOpen) this.scheduleMenuRowCheck();
    else this.warned.clear();
  }

  private observedElements(): HTMLElement[] {
    const elements = this.liveItems().flatMap(formsOf);
    if (this.list !== null) elements.push(this.list.element);
    if (this.list?.element.parentElement) elements.push(this.list.element.parentElement);
    if (this.trigger !== null) elements.push(this.trigger);
    return elements;
  }

  private liveItems(): LiveItem[] {
    const live: LiveItem[] = [];
    for (const record of this.items.values()) {
      const element = record.elementRef.current;
      if (element !== null) live.push({ record, element, compact: record.compactRef?.current ?? null });
    }
    return live.sort(byDocumentOrder);
  }

  private findItem(value: string): LiveItem | null {
    return this.liveItems().find(({ record }) => record.value === value) ?? null;
  }

  private resize(): void {
    const { setStates } = this;
    if (setStates === null) return;
    this.pass((next) => { commitNow(setStates, next); });
  }

  /** Commits the plan when it differs from the current states, and settles the change when it does not. */
  private pass(commit: Commit): void {
    const { list } = this;
    if (list === null) return;

    const next = this.measure(list);
    this.passes += 1;
    if (isSameStates(next, this.states)) {
      this.settle();
      return;
    }

    if (this.passes === EXPECTED_PASSES) {
      this.warnOnce(`A size change took more than ${EXPECTED_PASSES} measurement passes. Keep the width of the items and of the menu trigger independent of what is collapsed.`);
    }
    // Before the commit: the focused element may turn inert in it.
    this.origin ??= this.findFocusOrigin();
    this.states = next;
    commit(next);
    this.scheduleMenuRowCheck();
  }

  /** The states for the list's size now. A list that does not fill is also sized to what they show. */
  private measure({ element, isFilling }: ListRecord): ItemStates {
    if (isFilling) element.setAttribute(MEASURING_ATTRIBUTE, '');
    const items = this.liveItems().map(toCandidate);
    element.removeAttribute(MEASURING_ATTRIBUTE);
    const gap = pixels(getComputedStyle(element).columnGap);
    const setContentSize = (states: ItemStates): void => {
      if (isFilling) return;
      element.style.setProperty(CONTENT_SIZE_PROPERTY, `${shownRowWidth({ items, states, gap, triggerWidth: this.triggerWidth })}px`);
    };
    // The list asks its host for every item while it measures, so its width is the room the host gives, not the width
    // of what is shown. It is then sized to what is shown, so no room is left empty behind the last item.
    setContentSize(NO_STATES);
    if (this.trigger !== null) this.triggerWidth = this.trigger.getBoundingClientRect().width;

    const next = planCollapse({ items, available: contentWidth(element), gap, triggerWidth: this.triggerWidth });
    setContentSize(next);
    return next;
  }

  private findFocusOrigin(): FocusOrigin | null {
    const element = document.activeElement;
    if (!(element instanceof HTMLElement)) return null;
    const hasElement = (form: HTMLElement): boolean => form.contains(element);
    const item = this.liveItems().find((candidate) => formsOf(candidate).some(hasElement));
    return item === undefined ? null : { value: item.record.value, element };
  }

  private settle(): void {
    this.passes = 0;
    const { origin } = this;
    this.origin = null;
    if (origin !== null) this.resolveFocus(origin);
    if (isSameStates(this.states, this.settledStates)) return;
    this.settledStates = this.states;
    for (const listener of this.listeners) listener();
  }

  /** Keeps focus where it was when its form is still shown, and moves it along the fallback chain when not. */
  private resolveFocus({ value, element }: FocusOrigin): void {
    const item = this.findItem(value);
    if (item === null) return;
    const hasMovedOn = document.activeElement !== element && !isFocusLost(document);
    if (hasMovedOn) return;

    const active = activeFormOf(item, this.states.get(value));
    if (active?.contains(element)) {
      if (document.activeElement !== element) element.focus({ preventScroll: true });
      return;
    }
    if (active !== null && focusInside(active)) return;
    this.moveFocusFrom(item);
  }

  private moveFocusFrom(item: LiveItem): void {
    if (this.list === null) return;
    const shown = this.liveItems()
      .map((candidate) => activeFormOf(candidate, this.states.get(candidate.record.value)))
      .filter((form) => form !== null);
    moveFocusFrom({
      list: this.list.element,
      trigger: this.trigger,
      forms: formsOf(item),
      state: this.states.get(item.record.value),
      shown,
    });
  }

  private warnOnDuplicate(value: string): void {
    const hasDuplicate = [...this.items.values()].some((other) => other.value === value);
    if (hasDuplicate) console.warn(`[Overflow] Two Overflow.Item parts have the value "${value}".`);
  }

  /** Rows mount after the popup opens, and one by one, so the check waits a frame. */
  private scheduleMenuRowCheck(): void {
    if (!isDevelopment() || !this.isMenuOpen) return;
    if (this.checkFrame !== null) cancelAnimationFrame(this.checkFrame);
    this.checkFrame = requestAnimationFrame(() => { this.warnOnMissingRows(); });
  }

  private warnOnMissingRows(): void {
    this.checkFrame = null;
    if (!this.isMenuOpen) return;

    const rowValues = new Set(this.menuItems.values());
    for (const [value, state] of this.states) {
      if (state !== 'menu' || rowValues.has(value) || this.warned.has(value)) continue;
      this.warned.add(value);
      console.warn(`[Overflow] The menu is open but no Overflow.MenuItem has value "${value}", so its action is missing.`);
    }
  }
}

export { isDevelopment, NO_STATES, OverflowEngine };
