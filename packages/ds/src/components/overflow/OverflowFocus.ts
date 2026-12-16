import type { ItemState } from '../../lib/overflow';

/** Where focus may go when it has to leave an item of a list. */
type FocusScope = Readonly<{
  list: HTMLElement
  trigger: HTMLElement | null
  /** The forms of the item focus leaves. */
  forms: readonly HTMLElement[]
  /** The state of that item. */
  state: ItemState | undefined
  /** The active form of every shown item of the list, in DOM order. */
  shown: readonly HTMLElement[]
}>

const FOCUSABLE = [
  'a[href]',
  'button',
  'input',
  'select',
  'textarea',
  'summary',
  'iframe',
  'audio[controls]',
  'video[controls]',
  '[tabindex]',
  '[contenteditable]:not([contenteditable="false"])',
].join(',');
const UNAVAILABLE = ':disabled, [aria-disabled="true"], [aria-hidden="true"], [inert], [aria-hidden="true"] *, [inert] *';
const TABINDEX = 'tabindex';

function tryFocus(element: HTMLElement): boolean {
  if (element.matches(UNAVAILABLE)) return false;
  element.focus();
  return element.ownerDocument.activeElement === element;
}

function focusableIn(element: HTMLElement): HTMLElement[] {
  const descendants = [...element.querySelectorAll<HTMLElement>(FOCUSABLE)];
  return element.matches(FOCUSABLE) ? [element, ...descendants] : descendants;
}

/** Focuses the first element of the form that takes focus. Returns whether one did. */
function focusInside(form: HTMLElement): boolean {
  return focusableIn(form).some(tryFocus);
}

function isAfter(element: HTMLElement, reference: HTMLElement): boolean {
  return (reference.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
}

/** Focuses the list itself. It is focusable only until focus leaves it again. */
function focusList(list: HTMLElement): void {
  if (!list.hasAttribute(TABINDEX)) {
    list.setAttribute(TABINDEX, '-1');
    list.addEventListener('blur', () => { list.removeAttribute(TABINDEX); }, { once: true });
  }
  list.focus();
}

/**
 * Moves focus off an item, to the first that takes it: the menu trigger when the item is in the menu, the next
 * focusable element of the shown items, the previous one, then the list.
 */
function moveFocusFrom({ list, trigger, forms, state, shown }: FocusScope): void {
  if (state === 'menu' && trigger !== null && tryFocus(trigger)) return;

  const [reference] = forms;
  const others = shown.filter((form) => !forms.includes(form));
  if (others.filter((form) => isAfter(form, reference)).some(focusInside)) return;

  const previous = others.filter((form) => !isAfter(form, reference)).flatMap(focusableIn).reverse();
  if (previous.some(tryFocus)) return;

  focusList(list);
}

/** Whether focus is nowhere: the browser drops it on `body` when the focused element turns inert. */
function isFocusLost(document: Document): boolean {
  return document.activeElement === null || document.activeElement === document.body;
}

export { focusInside, isFocusLost, moveFocusFrom };
