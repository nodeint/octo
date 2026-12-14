'use client';

import * as React from 'react';

import {
  parseThemeMode,
  type ResolvedTheme,
  resolveTheme,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from '../../lib/theme';

const CHANGE_EVENT = 'octo-theme-change';
const DARK_QUERY = '(prefers-color-scheme: dark)';

type ThemeContextValue = {
  /** The mode the user picked. */
  mode: ThemeMode
  /** The theme in effect: `mode`, with `system` resolved to the operating system's preference. */
  resolved: ResolvedTheme
  /**
   * Applies a mode and stores it. Where the browser supports view transitions and motion is allowed, the new
   * theme spreads as a circle from `origin` (default: where the pointer last went down, else the page center).
   */
  setMode: (mode: ThemeMode, options?: SetModeOptions) => void
}

type SetModeOptions = {
  /** The circle's center in viewport pixels. */
  origin?: { x: number, y: number }
}

type ThemeProviderProps = {
  /** The mode used until the user picks one. Default `system`. */
  defaultMode?: ThemeMode
  /** The `localStorage` key that holds the mode. Pass the same value to `ThemeScript`. Default `theme`. */
  storageKey?: string
  children?: React.ReactNode
}

const REVEAL_DURATION = 300;
const CENTER = 0.5;

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

function subscribeToStorage(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function subscribeToSystem(callback: () => void): () => void {
  const query = window.matchMedia(DARK_QUERY);
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}

function readStoredMode(storageKey: string): string | null {
  try {
    return window.localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

/**
 * Sets the `dark` class and `color-scheme` on the root element. Component transitions on color are switched
 * off for the change: they would fade each element on its own timing, which reads as flicker.
 */
function applyTheme(resolved: ResolvedTheme): void {
  const root = document.documentElement;
  if (root.classList.contains('dark') === (resolved === 'dark') && root.style.colorScheme === resolved) {
    return;
  }
  const style = document.createElement('style');
  style.textContent = '*,*::before,*::after{transition:none!important}';
  document.head.append(style);
  root.classList.toggle('dark', resolved === 'dark');
  root.style.colorScheme = resolved;
  // Reading a style flushes the change while transitions are off; the next frame turns them back on.
  void getComputedStyle(root).color;
  requestAnimationFrame(() => {
    style.remove();
  });
}

/** Runs `commit` inside a view transition and grows the new theme as a circle from `origin`. */
async function commitWithReveal(commit: () => void, origin: { x: number, y: number }): Promise<void> {
  const root = document.documentElement;
  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  );
  root.dataset.themeReveal = '';
  const transition = document.startViewTransition(commit);
  try {
    await transition.ready;
    root.animate(
      { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${radius}px at ${origin.x}px ${origin.y}px)`] },
      { duration: REVEAL_DURATION, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
    );
    await transition.finished;
  } catch {
    // The transition was skipped (for example the tab is hidden): the theme is already applied by `commit`.
  } finally {
    delete root.dataset.themeReveal;
  }
}

/**
 * Holds the light mode, stores it in `localStorage` and applies it to the page: the `dark` class and
 * `color-scheme` on the root element. Pair it with `ThemeScript` in the document head to avoid a flash of the
 * wrong theme before React runs.
 */
function ThemeProvider({
  defaultMode = 'system',
  storageKey = THEME_STORAGE_KEY,
  children,
}: ThemeProvider.Props): React.JSX.Element {
  const stored = React.useSyncExternalStore(
    subscribeToStorage,
    () => readStoredMode(storageKey),
    () => null,
  );
  const isSystemDark = React.useSyncExternalStore(
    subscribeToSystem,
    () => window.matchMedia(DARK_QUERY).matches,
    () => false,
  );

  const mode = parseThemeMode(stored, defaultMode);
  const resolved = resolveTheme(mode, isSystemDark);

  // A layout effect applies a change from the system or another tab before the browser paints.
  React.useLayoutEffect(() => {
    applyTheme(resolved);
  }, [resolved]);

  const lastPointer = React.useRef<{ x: number, y: number } | null>(null);
  React.useEffect(() => {
    const remember = (event: PointerEvent): void => {
      lastPointer.current = { x: event.clientX, y: event.clientY };
    };
    window.addEventListener('pointerdown', remember, { capture: true, passive: true });
    return () => window.removeEventListener('pointerdown', remember, { capture: true });
  }, []);

  const setMode = React.useCallback((next: ThemeMode, options?: SetModeOptions) => {
    const nextResolved = resolveTheme(next, window.matchMedia(DARK_QUERY).matches);
    const commit = (): void => {
      // Apply before the store notifies, so the page and the control that asked for the change update together.
      applyTheme(nextResolved);
      try {
        window.localStorage.setItem(storageKey, next);
      } catch {
        // Storage is blocked: the change still applies for this page through the event below.
      }
      window.dispatchEvent(new Event(CHANGE_EVENT));
    };
    // Only a change of look is revealed: picking the current mode again, or a mode that looks the same
    // (system while the system is dark, on a dark page), is stored without any motion.
    const isLookChanging = document.documentElement.classList.contains('dark') !== (nextResolved === 'dark');
    const canReveal = isLookChanging
      && typeof document.startViewTransition === 'function'
      && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canReveal) {
      commit();
      return;
    }
    const origin = options?.origin
      ?? lastPointer.current
      ?? { x: window.innerWidth * CENTER, y: window.innerHeight * CENTER };
    void commitWithReveal(commit, origin);
  }, [storageKey]);

  const value = React.useMemo(() => ({ mode, resolved, setMode }), [mode, resolved, setMode]);

  return <ThemeContext value={value}>{children}</ThemeContext>;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ThemeProvider.Props`
namespace ThemeProvider {
  export type Props = ThemeProviderProps;
  export type Mode = ThemeMode;
  export type Resolved = ResolvedTheme;
}

function useTheme(): ThemeContextValue {
  const context = React.use(ThemeContext);
  if (context === null) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export { ThemeProvider, useTheme };
