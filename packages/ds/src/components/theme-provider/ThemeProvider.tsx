'use client';

import * as React from 'react';

import { type Appearance, APPEARANCE_AXES, type AppearanceKey } from '../../lib/appearance';
import {
  APPEARANCE_STORAGE_KEY,
  parseAppearance,
  parseThemeMode,
  type ResolvedTheme,
  resolveTheme,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from '../../lib/theme';
import { applyAppearanceToPage, applyThemeToPage, commitWithReveal } from './applyToPage';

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
  /** The picked appearance values. It is empty on the server and while hydrating. */
  appearance: Appearance
  /** Applies and stores the given axes and keeps the others. An `undefined` value returns its axis to the default. */
  setAppearance: (change: AppearanceChange) => void
  /** Returns every axis to the default. The mode stays. */
  resetAppearance: () => void
}

type AppearanceChange = Partial<Record<AppearanceKey, string | undefined>>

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

function readStored(storageKey: string): string | null {
  try {
    return window.localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

/** Stores the appearance, or removes the entry when nothing is picked. Returns whether storage took it. */
function writeAppearance(appearance: Appearance): boolean {
  try {
    if (Object.keys(appearance).length === 0) {
      window.localStorage.removeItem(APPEARANCE_STORAGE_KEY);
    } else {
      window.localStorage.setItem(APPEARANCE_STORAGE_KEY, JSON.stringify(appearance));
    }
    return true;
  } catch {
    return false;
  }
}

/** The appearance half of the provider: the stored values, applied to the page. */
function useAppearance(): Pick<ThemeContextValue, 'appearance' | 'setAppearance' | 'resetAppearance'> {
  // `undefined` while hydrating: storage is not read yet, so the attributes of `ThemeScript` must stay.
  const stored = React.useSyncExternalStore<string | null | undefined>(
    subscribeToStorage,
    () => readStored(APPEARANCE_STORAGE_KEY),
    () => undefined,
  );
  // Holds a choice that storage did not take, so it still applies to this page.
  const [unsaved, setUnsaved] = React.useState<Appearance | null>(null);
  const saved = React.useMemo<Appearance>(() => parseAppearance(stored ?? null, APPEARANCE_AXES), [stored]);
  const appearance = unsaved ?? saved;
  const isKnown = unsaved !== null || stored !== undefined;

  React.useLayoutEffect(() => {
    if (isKnown) {
      applyAppearanceToPage(appearance);
    }
  }, [appearance, isKnown]);

  const commit = React.useCallback((next: Appearance) => {
    applyAppearanceToPage(next);
    setUnsaved(writeAppearance(next) ? null : next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const setAppearance = React.useCallback((change: AppearanceChange) => {
    const current = unsaved ?? parseAppearance(readStored(APPEARANCE_STORAGE_KEY), APPEARANCE_AXES);
    // Parsing again drops the `undefined` entries.
    commit(parseAppearance(JSON.stringify({ ...current, ...change }), APPEARANCE_AXES));
  }, [commit, unsaved]);

  const resetAppearance = React.useCallback(() => commit({}), [commit]);

  return { appearance, setAppearance, resetAppearance };
}

/**
 * Owns the theme of the page: the light mode (the `dark` class and `color-scheme`) and the appearance (the
 * `data-appearance-*` attributes), all on the root element and stored in `localStorage`. Pair it with `ThemeScript`
 * in the document head to avoid a flash of the wrong theme before React runs.
 */
function ThemeProvider({
  defaultMode = 'system',
  storageKey = THEME_STORAGE_KEY,
  children,
}: ThemeProvider.Props): React.JSX.Element {
  const stored = React.useSyncExternalStore(
    subscribeToStorage,
    () => readStored(storageKey),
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
    applyThemeToPage(resolved);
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
      applyThemeToPage(nextResolved);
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

  const { appearance, setAppearance, resetAppearance } = useAppearance();

  const value = React.useMemo(
    () => ({ mode, resolved, setMode, appearance, setAppearance, resetAppearance }),
    [mode, resolved, setMode, appearance, setAppearance, resetAppearance],
  );

  return <ThemeContext value={value}>{children}</ThemeContext>;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ThemeProvider.Props`
namespace ThemeProvider {
  export type Props = ThemeProviderProps;
  export type Mode = ThemeMode;
  export type Resolved = ResolvedTheme;
  export type Change = AppearanceChange;
}

function useTheme(): ThemeContextValue {
  const context = React.use(ThemeContext);
  if (context === null) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export { ThemeProvider, useTheme };
