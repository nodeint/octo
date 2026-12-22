import * as React from 'react';

/** How close to the end of the thread still counts as at the end, in pixels. */
const END_TOLERANCE = 48;

function findViewport(element: HTMLElement | null): HTMLElement | null {
  return element?.closest<HTMLElement>('[data-app-shell="viewport"]') ?? null;
}

export type FollowScroll = Readonly<{
  /** Put on an element at the end of the thread. */
  endRef: React.RefObject<HTMLDivElement | null>
  /** Scrolls to the end now and follows from here on; call it when the admin sends a message. */
  follow: () => void
}>;

/**
 * Keeps the end of the thread in view while it grows, but only while the admin is at the end: scrolling up to read
 * stops it, and returning to the end starts it again. `signal` changes each time the thread grows. With `isActive`
 * off, as in a chat without a thread, the page stays where it is instead of jumping to the end of the suggestions.
 */
export function useFollowScroll(signal: unknown, isActive: boolean): FollowScroll {
  const endRef = React.useRef<HTMLDivElement>(null);
  const follows = React.useRef(true);

  React.useEffect(() => {
    const viewport = findViewport(endRef.current);
    if (viewport === null) {
      return undefined;
    }
    const update = (): void => {
      follows.current = viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight <= END_TOLERANCE;
    };
    update();
    viewport.addEventListener('scroll', update, { passive: true });
    return () => viewport.removeEventListener('scroll', update);
  }, []);

  React.useLayoutEffect(() => {
    const viewport = findViewport(endRef.current);
    if (viewport !== null && isActive && follows.current) {
      viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'instant' });
    }
  }, [signal, isActive]);

  const follow = React.useCallback((): void => {
    follows.current = true;
  }, []);

  return { endRef, follow };
}
