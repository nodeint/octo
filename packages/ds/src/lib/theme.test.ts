import { describe, expect, test } from 'vitest';

import { applyStoredTheme, parseThemeMode, resolveTheme, themeInitScript,type ThemeMode } from './theme';

describe('parseThemeMode', () => {
  test.each([
    { stored: 'dark', expected: 'dark' },
    { stored: 'system', expected: 'system' },
    { stored: null, expected: 'light' },
    { stored: 'sepia', expected: 'light' },
  ] as const)('reads $stored as $expected', ({ stored, expected }) => {
    expect(parseThemeMode(stored, 'light')).toBe(expected);
  });
});

describe('resolveTheme', () => {
  test.each([
    { mode: 'light', isSystemDark: true, expected: 'light' },
    { mode: 'dark', isSystemDark: false, expected: 'dark' },
    { mode: 'system', isSystemDark: true, expected: 'dark' },
    { mode: 'system', isSystemDark: false, expected: 'light' },
  ] as const)('$mode with system dark $isSystemDark resolves to $expected', ({ mode, isSystemDark, expected }) => {
    expect(resolveTheme(mode, isSystemDark)).toBe(expected);
  });
});

function applyTo(
  stored: string | null,
  isSystemDark: boolean,
  defaultMode: ThemeMode,
): { isDark: boolean, scheme: string } {
  const classes = new Set<string>();
  const style = new Map<string, string>();
  applyStoredTheme('k', defaultMode, {
    storage: { getItem: (key) => (key === 'k' ? stored : null) },
    matchMedia: () => ({ matches: isSystemDark }),
    root: {
      classList: { toggle: (name, isOn) => (isOn ? classes.add(name) : classes.delete(name)) },
      style: { setProperty: (name, value) => style.set(name, value) },
    },
  });
  return { isDark: classes.has('dark'), scheme: style.get('color-scheme') ?? '' };
}

describe('applyStoredTheme', () => {
  test.each([
    { stored: 'dark', isSystemDark: false, defaultMode: 'system', isDark: true },
    { stored: 'light', isSystemDark: true, defaultMode: 'system', isDark: false },
    { stored: 'system', isSystemDark: true, defaultMode: 'light', isDark: true },
    { stored: null, isSystemDark: true, defaultMode: 'system', isDark: true },
    { stored: 'bogus', isSystemDark: true, defaultMode: 'light', isDark: false },
  ] as const)('stored $stored, system dark $isSystemDark, default $defaultMode gives dark $isDark', ({ stored, isSystemDark, defaultMode, isDark }) => {
    expect(applyTo(stored, isSystemDark, defaultMode)).toEqual({ isDark, scheme: isDark ? 'dark' : 'light' });
  });
});

describe('themeInitScript', () => {
  test('calls the function with the key, the default mode and the browser globals', () => {
    const script = themeInitScript('my-key', 'dark');
    expect(script).toContain('"my-key","dark",{storage:localStorage');
    expect(script.startsWith('try{(function')).toBe(true);
  });
});
