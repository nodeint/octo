type BrowserPointer = typeof import('vitest/browser')['userEvent'];

/**
 * Real browser pointer actions (Playwright). Storybook's `userEvent` is synthetic and never matches `:hover`, `:active`
 * or `:focus-visible`. `vitest/browser` throws outside Vitest, so this returns `undefined` in the interactive
 * Storybook and the pointer-only checks are skipped there (the same `MODE` guard as `.storybook/preview.tsx`).
 */
export async function browserPointer(): Promise<BrowserPointer | undefined> {
  if (import.meta.env.MODE !== 'test') return undefined;
  return (await import('vitest/browser')).userEvent;
}
