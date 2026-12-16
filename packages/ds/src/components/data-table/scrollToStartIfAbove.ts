type Scrollable = {
  getBoundingClientRect: () => Pick<DOMRect, 'top'>
  scrollIntoView: (options: ScrollIntoViewOptions) => void
};

/** The top edge of what `element` scrolls in: its nearest scroll container, or the viewport. */
function findScrollportTop(element: Element): number {
  for (let ancestor = element.parentElement; ancestor !== null; ancestor = ancestor.parentElement) {
    const { overflowY } = getComputedStyle(ancestor);
    const isScroller = overflowY === 'auto' || overflowY === 'scroll';
    if (isScroller && ancestor.scrollHeight > ancestor.clientHeight) {
      return Math.max(0, ancestor.getBoundingClientRect().top + ancestor.clientTop);
    }
  }
  return 0;
}

/** Scrolls only up: a start that is inside the scrollport or below it stays where it is. */
function scrollToStartIfAbove(element: Scrollable, scrollportTop: number): void {
  if (element.getBoundingClientRect().top >= scrollportTop) return;
  element.scrollIntoView({ block: 'start', inline: 'nearest' });
}

export { findScrollportTop, scrollToStartIfAbove };
