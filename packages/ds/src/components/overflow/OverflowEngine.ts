import { flushSync } from 'react-dom';

import { type OverflowCandidate, planCollapse, rowWidth, shownRowWidth } from '../../lib/overflow';

type HiddenValues = ReadonlySet<string>

type ItemRecord = Readonly<{
  value: string
  priority: number
  isCollapsible: boolean
  elementRef: Readonly<{ current: HTMLElement | null }>
}>

type LiveItem = Readonly<{ record: ItemRecord, element: HTMLElement }>

type Measurement = Readonly<{ next: HiddenValues, live: readonly LiveItem[] }>

type Commit = (next: HiddenValues) => void

const NODE_ENV_PRODUCTION = 'production';
const CONTENT_SIZE_PROPERTY = '--overflow-content-size';
const NO_HIDDEN: HiddenValues = new Set();

/** Whether development-only warnings run. */
function isDevelopment(): boolean {
  return process.env.NODE_ENV !== NODE_ENV_PRODUCTION;
}

function isSameSet(first: HiddenValues, second: HiddenValues): boolean {
  return first.size === second.size && [...first].every((value) => second.has(value));
}

function commitNow(setHidden: (next: HiddenValues) => void, next: HiddenValues): void {
  flushSync(() => { setHidden(next); });
}

function itemWidth(item: OverflowCandidate): number {
  return item.width;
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

/** Whether focus sits inside an item that is hidden by `next` and was not hidden by `previous`. */
function hasFocusInNewlyHidden(live: readonly LiveItem[], next: HiddenValues, previous: HiddenValues): boolean {
  const { activeElement } = document;
  if (activeElement === null) return false;
  return live.some(({ record, element }) => (
    next.has(record.value) && !previous.has(record.value) && element.contains(activeElement)
  ));
}

/**
 * The state behind one `Overflow.Root`: the registered elements, the hidden set and the measurement that decides it.
 * The parts register their element; `Root` connects it to React state and runs `afterCommit` after every commit.
 */
class OverflowEngine {
  private hidden: HiddenValues = NO_HIDDEN;
  private list: HTMLElement | null = null;
  private trigger: HTMLElement | null = null;
  private triggerWidth = 0;
  private readonly items = new Map<string, ItemRecord>();
  private readonly menuItems = new Map<string, string>();
  private observer: ResizeObserver | null = null;
  private setHidden: Commit | null = null;
  private shouldFocusTrigger = false;
  private isMenuOpen = false;
  private readonly warned = new Set<string>();
  private checkFrame: number | null = null;

  /** Starts observing sizes and applies results through `setHidden`. Returns the function that stops it. */
  public connect(setHidden: Commit): () => void {
    const observer = new ResizeObserver(() => { this.resize(); });
    this.observer = observer;
    this.setHidden = setHidden;
    for (const element of this.observedElements()) observer.observe(element);
    return () => {
      observer.disconnect();
      this.observer = null;
      this.setHidden = null;
    };
  }

  /** Runs in a layout effect after every commit: moves focus off an item that hid, then settles the set. */
  public afterCommit(): void {
    if (this.shouldFocusTrigger) {
      this.shouldFocusTrigger = false;
      this.trigger?.focus();
    }
    const measurement = this.measure();
    if (measurement !== null && this.setHidden !== null) this.adopt(measurement, this.setHidden);
  }

  public registerList(element: HTMLElement): () => void {
    this.list = element;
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
    const element = record.elementRef.current;
    if (element !== null) this.observer?.observe(element);
    return () => {
      this.items.delete(id);
      if (element !== null) this.observer?.unobserve(element);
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

  /** Development only: the trigger reports whether its menu is open. */
  public reportMenuOpen(isOpen: boolean): void {
    this.isMenuOpen = isOpen;
    if (isOpen) this.scheduleMenuRowCheck();
    else this.warned.clear();
  }

  private observedElements(): HTMLElement[] {
    const elements = this.liveItems().map(({ element }) => element);
    if (this.list !== null) elements.push(this.list);
    if (this.list?.parentElement) elements.push(this.list.parentElement);
    if (this.trigger !== null) elements.push(this.trigger);
    return elements;
  }

  private liveItems(): LiveItem[] {
    const live: LiveItem[] = [];
    for (const record of this.items.values()) {
      const element = record.elementRef.current;
      if (element !== null) live.push({ record, element });
    }
    return live.sort(byDocumentOrder);
  }

  private resize(): void {
    const { setHidden } = this;
    const measurement = this.measure();
    if (measurement === null || setHidden === null) return;
    this.adopt(measurement, (next) => { commitNow(setHidden, next); });
  }

  /** The items to hide for the list's size now, or `null` before the list exists. */
  private measure(): Measurement | null {
    const { list } = this;
    if (list === null) return null;

    const live = this.liveItems();
    const gap = pixels(getComputedStyle(list).columnGap);
    const items = live.map(({ record, element }): OverflowCandidate => ({
      value: record.value,
      width: element.getBoundingClientRect().width,
      priority: record.priority,
      collapsible: record.isCollapsible,
    }));
    // The list asks its host for every item while it measures, so its width is the room the host gives, not the width
    // of what is shown. It is then sized to what is shown, so no room is left empty behind the last item.
    list.style.setProperty(CONTENT_SIZE_PROPERTY, `${rowWidth(items.map(itemWidth), gap)}px`);
    if (this.trigger !== null) this.triggerWidth = this.trigger.getBoundingClientRect().width;

    const next = planCollapse({ items, available: contentWidth(list), gap, triggerWidth: this.triggerWidth });
    list.style.setProperty(CONTENT_SIZE_PROPERTY, `${shownRowWidth({ items, hidden: next, gap, triggerWidth: this.triggerWidth })}px`);
    return { next, live };
  }

  private adopt({ next, live }: Measurement, commit: Commit): void {
    if (isSameSet(next, this.hidden)) return;
    this.shouldFocusTrigger = hasFocusInNewlyHidden(live, next, this.hidden);
    this.hidden = next;
    commit(next);
    this.scheduleMenuRowCheck();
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
    for (const value of this.hidden) {
      if (rowValues.has(value) || this.warned.has(value)) continue;
      this.warned.add(value);
      console.warn(`[Overflow] The menu is open but no Overflow.MenuItem has value "${value}", so its action is missing.`);
    }
  }
}

export { isDevelopment, NO_HIDDEN, OverflowEngine };
export type { HiddenValues };
