/* eslint-disable no-magic-numbers -- scroll offsets */
import type * as React from 'react';
import { expect, waitFor } from 'storybook/test';

const SPACER_STYLE = { height: '20rem' } as const;
const SLIVER_PX = 10;

type ScrollingFrameProps = {
  children: React.ReactNode
};

/** A short scroll frame with room before and after its children, so that only a sliver of them can be in view. */
export function ScrollingFrame({ children }: ScrollingFrameProps): React.JSX.Element {
  return (
    <div
      role="region"
      aria-label="Scrolling frame"
      tabIndex={0}
      style={{ height: '16rem', overflow: 'auto', border: '1px solid var(--base-border)' }}
    >
      <div style={SPACER_STYLE} />
      {children}
      <div style={SPACER_STYLE} />
    </div>
  );
}

type ScrollingParts = { scroller: Element, spinner: HTMLElement, rows: Element };

export function getScrollingParts(spinner: HTMLElement, root: HTMLElement): ScrollingParts {
  const scroller = root.querySelector('[aria-label="Scrolling frame"]');
  const rows = spinner.closest('[aria-busy]');
  if (!scroller || !rows) {
    throw new Error('The scrolling frame or the rows are missing');
  }
  return { scroller, spinner, rows };
}

/** The spinner stays inside the rows, and inside the frame too while enough of the rows is in view. */
export async function expectSpinnerFollowsRows(
  { scroller, spinner, rows }: ScrollingParts
): Promise<void> {
  const rowsRect = (): DOMRect => rows.getBoundingClientRect();
  const isWithin = async (inner: DOMRect, outer: { top: number, bottom: number }) => {
    await expect(inner.top).toBeGreaterThanOrEqual(outer.top - 1);
    await expect(inner.bottom).toBeLessThanOrEqual(outer.bottom + 1);
  };

  scroller.scrollTo({ top: scroller.scrollHeight / 2 });
  await waitFor(async () => {
    const frame = scroller.getBoundingClientRect();
    const { top, bottom } = rowsRect();
    const visible = { top: Math.max(frame.top, top), bottom: Math.min(frame.bottom, bottom) };
    await isWithin(spinner.getBoundingClientRect(), visible);
  });

  // Only a sliver of the rows at the bottom of the frame: the spinner stays in the rows, so the frame clips it.
  scroller.scrollBy({ top: rowsRect().top - (scroller.getBoundingClientRect().bottom - SLIVER_PX) });
  await waitFor(async () => {
    await isWithin(spinner.getBoundingClientRect(), rowsRect());
    await expect(spinner.closest('[data-affix="content"]')).not.toHaveAttribute('data-affixed');
  });

  // Only a sliver at the top of the frame.
  scroller.scrollBy({ top: rowsRect().bottom - (scroller.getBoundingClientRect().top + SLIVER_PX) });
  await waitFor(async () => {
    await isWithin(spinner.getBoundingClientRect(), rowsRect());
    await expect(spinner.closest('[data-affix="content"]')).not.toHaveAttribute('data-affixed');
  });

  // Back in the middle, the state a reader sees in the screenshot.
  scroller.scrollTo({ top: scroller.scrollHeight / 2 });
  await waitFor(async () => {
    const frame = scroller.getBoundingClientRect();
    const box = spinner.getBoundingClientRect();
    await expect(box.top).toBeGreaterThanOrEqual(frame.top);
    await expect(box.bottom).toBeLessThanOrEqual(frame.bottom);
  });
}
