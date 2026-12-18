import type {} from '@vitest/browser-playwright'; // adds `send` to the CDP session type

type BrowserCdp = typeof import('vitest/browser')['cdp'];

/**
 * The Chrome DevTools Protocol session of the test browser, for what a story cannot set itself, such as the
 * `prefers-reduced-motion` media feature. `vitest/browser` throws outside Vitest, so this returns `undefined` in the
 * interactive Storybook and the checks that need it are skipped there (the same `MODE` guard as `support/pointer`).
 */
export async function browserCdp(): Promise<BrowserCdp | undefined> {
  if (import.meta.env.MODE !== 'test') return undefined;
  return (await import('vitest/browser')).cdp;
}
