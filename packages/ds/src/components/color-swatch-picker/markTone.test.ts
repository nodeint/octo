import { expect, test } from 'vitest';

import { getMarkTone } from './markTone';

function rgba(red: number, green: number, blue: number, alpha = 1): Parameters<typeof getMarkTone>[0] {
  const channels = { red, green, blue, alpha };
  return { toFormat: () => ({ getChannelValue: (channel) => channels[channel] }) };
}

test.each([
  { name: 'white', color: rgba(255, 255, 255), tone: 'dark' },
  { name: 'black', color: rgba(0, 0, 0), tone: 'light' },
  { name: 'the gray just below the threshold', color: rgba(163, 163, 163), tone: 'light' },
  { name: 'the gray just above the threshold', color: rgba(164, 164, 164), tone: 'dark' },
])('a mark on $name is $tone', ({ color, tone }) => {
  expect(getMarkTone(color)).toBe(tone);
});

test('a translucent color is judged as it looks over white', () => {
  expect(getMarkTone(rgba(0, 0, 0, 0.2))).toBe('dark');
});
