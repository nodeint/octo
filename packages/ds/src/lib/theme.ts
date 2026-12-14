type ThemeMode = 'light' | 'dark' | 'system'
type ResolvedTheme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'theme';

function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark' || value === 'system';
}

/** Reads a stored value; anything that is not a mode, including `null`, falls back to `fallback`. */
function parseThemeMode(stored: unknown, fallback: ThemeMode): ThemeMode {
  return isThemeMode(stored) ? stored : fallback;
}

function resolveTheme(mode: ThemeMode, isSystemDark: boolean): ResolvedTheme {
  if (mode === 'system') {
    return isSystemDark ? 'dark' : 'light';
  }
  return mode;
}

type ThemeEnv = {
  storage: { getItem: (key: string) => string | null }
  matchMedia: (query: string) => { matches: boolean }
  root: {
    classList: { toggle: (name: string, isOn: boolean) => unknown }
    style: { setProperty: (name: string, value: string) => unknown }
  }
}

/**
 * Applies the stored mode to the root element. It runs in the browser as the inline `themeInitScript`, so it
 * must stay self-contained: it repeats the logic of `parseThemeMode` and `resolveTheme` and reads only its
 * parameters. Its source is serialized with `toString()`.
 */
function applyStoredTheme(storageKey: string, defaultMode: ThemeMode, env: ThemeEnv): void {
  let mode: string | null = env.storage.getItem(storageKey);
  if (mode !== 'light' && mode !== 'dark' && mode !== 'system') {
    mode = defaultMode;
  }
  const isDark = mode === 'dark' || (mode === 'system' && env.matchMedia('(prefers-color-scheme: dark)').matches);
  env.root.classList.toggle('dark', isDark);
  env.root.style.setProperty('color-scheme', isDark ? 'dark' : 'light');
}

/** The source of an inline script that applies the stored mode before the first paint. */
function themeInitScript(storageKey: string, defaultMode: ThemeMode): string {
  const args = `${JSON.stringify(storageKey)},${JSON.stringify(defaultMode)},`
    + '{storage:localStorage,matchMedia:matchMedia.bind(window),root:document.documentElement}';
  return `try{(${applyStoredTheme.toString()})(${args})}catch(e){}`;
}

export { applyStoredTheme, isThemeMode, parseThemeMode, resolveTheme, THEME_STORAGE_KEY, themeInitScript };
export type { ResolvedTheme, ThemeMode };
