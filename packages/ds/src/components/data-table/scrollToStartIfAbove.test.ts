import { expect, test } from 'vitest';

import { scrollToStartIfAbove } from './scrollToStartIfAbove';

test.each([
  { position: 'above the scrollport', top: 52, scrolls: [{ block: 'start', inline: 'nearest' }] },
  { position: 'at the top of the scrollport', top: 53, scrolls: [] },
])('scrolls $scrolls.length times for a start $position', ({ top, scrolls }) => {
  const calls: unknown[] = [];
  scrollToStartIfAbove({
    getBoundingClientRect: () => ({ top }),
    scrollIntoView: (options) => calls.push(options),
  }, 53);
  expect(calls).toEqual(scrolls);
});
