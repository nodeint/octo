import * as React from 'react';
import { NavigationType, useLocation, useNavigationType } from 'react-router';

/** How many history entries remember their scroll position. The oldest entry is forgotten first. */
const REMEMBERED_POSITIONS = 50;
/** How long a restore waits for the page to grow tall enough to reach the position. */
const SETTLE_MS = 1000;
/** A user's own scroll ends a restore, so it never fights the user. */
const USER_SCROLL_EVENTS = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;

function remember(positions: Map<string, number>, key: string, top: number): void {
  // Delete first, so the entry moves to the newest place of the map.
  positions.delete(key);
  positions.set(key, top);
  const oldest = positions.keys().next();
  if (positions.size > REMEMBERED_POSITIONS && !oldest.done) {
    positions.delete(oldest.value);
  }
}

/**
 * Scrolls to `top` and, while the page is still too short to reach it, tries again each time the content resizes.
 * It ends when the position is reached, after {@link SETTLE_MS}, or at the user's own scroll. Returns a function that
 * ends it early. `onRunning` is told when it starts and when it ends.
 */
function scrollTo(viewport: HTMLElement, top: number, onRunning: (isRunning: boolean) => void): () => void {
  const isReached = (): boolean => Math.abs(viewport.scrollTop - top) < 1;
  const jump = (): void => viewport.scrollTo({ top, behavior: 'instant' });
  jump();
  if (isReached()) {
    return () => undefined;
  }
  onRunning(true);
  const observer = new ResizeObserver(() => {
    jump();
    if (isReached()) {
      end();
    }
  });
  const timer = window.setTimeout(() => end(), SETTLE_MS);
  let isEnded = false;
  function end(): void {
    if (isEnded) {
      return;
    }
    isEnded = true;
    observer.disconnect();
    window.clearTimeout(timer);
    for (const type of USER_SCROLL_EVENTS) {
      viewport.removeEventListener(type, end);
    }
    onRunning(false);
  }
  if (viewport.firstElementChild !== null) {
    observer.observe(viewport.firstElementChild);
  }
  for (const type of USER_SCROLL_EVENTS) {
    viewport.addEventListener(type, end, { passive: true });
  }
  return end;
}

/**
 * Keeps the scroll position of the area that scrolls, which the router's own restoration cannot reach because it
 * only handles the window. Pass the returned ref to `AppShell.Main` as `viewportRef`.
 *
 * - A back or forward press returns to the position its history entry last had.
 * - A link to another page starts at the top. A replace of the address keeps the position.
 * - A change of the search of the same page keeps the position, as the `preventScrollReset` links expect.
 */
export function useScrollRestoration(): React.RefObject<HTMLDivElement | null> {
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const { key, pathname } = useLocation();
  const navigationType = useNavigationType();
  const positions = React.useRef(new Map<string, number>());
  const keyRef = React.useRef(key);
  const restoring = React.useRef(false);
  const setRestoring = React.useCallback((isRunning: boolean): void => {
    restoring.current = isRunning;
  }, []);
  const previousPathname = React.useRef(pathname);

  React.useEffect(() => {
    const viewport = viewportRef.current;
    if (viewport === null) {
      return undefined;
    }
    const save = (): void => {
      // While a restore runs, the page is shorter than the position, so what the browser reports is not the user's.
      if (!restoring.current) {
        remember(positions.current, keyRef.current, viewport.scrollTop);
      }
    };
    viewport.addEventListener('scroll', save, { passive: true });
    return () => viewport.removeEventListener('scroll', save);
  }, []);

  React.useLayoutEffect(() => {
    keyRef.current = key;
    const isNewPage = previousPathname.current !== pathname;
    previousPathname.current = pathname;
    const viewport = viewportRef.current;
    if (viewport === null) {
      return undefined;
    }
    const remembered = positions.current.get(key);
    // A replace is the same page under a better address, such as a new chat that gets its saved path.
    let top = isNewPage && navigationType !== NavigationType.Replace ? 0 : undefined;
    if (navigationType === NavigationType.Pop) {
      top = remembered;
    }
    if (top === undefined) {
      return undefined;
    }
    return scrollTo(viewport, top, setRestoring);
  }, [key, pathname, navigationType, setRestoring]);

  return viewportRef;
}
