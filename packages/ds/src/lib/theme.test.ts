import { describe, expect, test } from 'vitest';

import { APPEARANCE_AXES } from './appearance';
import {
  applyAppearance,
  applyStoredAppearance,
  applyStoredTheme,
  isAppearanceApplied,
  parseAppearance,
  parseThemeMode,
  resolveTheme,
  themeInitScript,
  type ThemeMode,
} from './theme';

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

const RULES = [
  { key: 'primary', attribute: 'data-primary', values: ['teal', 'blue'] },
  { key: 'space', attribute: 'data-space', values: ['compact'] },
];

const STORED_CASES = [
  {
    name: 'known values',
    stored: '{"primary":"blue","space":"compact"}',
    expected: { primary: 'blue', space: 'compact' },
  },
  { name: 'an unknown value', stored: '{"primary":"neon","space":"compact"}', expected: { space: 'compact' } },
  { name: 'an unknown axis', stored: '{"sound":"loud"}', expected: {} },
  { name: 'JSON that is not an object', stored: '"blue"', expected: {} },
  { name: 'broken JSON', stored: '{', expected: {} },
  { name: 'nothing', stored: null, expected: {} },
];

function createRoot(initial: Record<string, string> = {}) {
  const attributes = new Map(Object.entries(initial));
  return {
    attributes,
    getAttribute: (name: string) => attributes.get(name) ?? null,
    setAttribute: (name: string, value: string) => attributes.set(name, value),
    removeAttribute: (name: string) => attributes.delete(name),
  };
}

describe('parseAppearance', () => {
  test.each(STORED_CASES)('reads $name', ({ stored, expected }) => {
    expect(parseAppearance(stored, RULES)).toEqual(expected);
  });
});

describe('applyStoredAppearance', () => {
  test.each(STORED_CASES)('applies the same values as parseAppearance for $name', ({ stored, expected }) => {
    const root = createRoot();
    // The init script wraps the call in `try`, so a throw leaves the root as it was.
    try {
      applyStoredAppearance('k', RULES, { storage: { getItem: () => stored }, root });
    } catch {
      // Broken JSON.
    }
    const values: Partial<Record<string, string>> = expected;
    const attributes = RULES.filter(({ key }) => key in values).map(({ key, attribute }) => [attribute, values[key]]);
    expect(Object.fromEntries(root.attributes)).toEqual(Object.fromEntries(attributes));
  });
});

describe('applyAppearance', () => {
  test('sets the picked axes and removes the others', () => {
    const root = createRoot({ 'data-space': 'compact', 'data-other': 'kept' });
    applyAppearance(root, { primary: 'blue' }, RULES);
    expect(Object.fromEntries(root.attributes)).toEqual({ 'data-primary': 'blue', 'data-other': 'kept' });
  });
});

describe('isAppearanceApplied', () => {
  test.each<{ name: string, initial: Record<string, string>, expected: boolean }>([
    { name: 'the same attributes', initial: { 'data-primary': 'blue' }, expected: true },
    { name: 'a leftover attribute', initial: { 'data-primary': 'blue', 'data-space': 'compact' }, expected: false },
    { name: 'a missing attribute', initial: {}, expected: false },
  ])('tells $name', ({ initial, expected }) => {
    expect(isAppearanceApplied(createRoot(initial), { primary: 'blue' }, RULES)).toBe(expected);
  });
});

/** The real base axis, whose values carry `data-tone` and `data-theme-extension` companions. */
const BASE_RULES = APPEARANCE_AXES.filter(({ key }) => key === 'base');

describe('base color companions', () => {
  test('glass sets its tone and its theme extension', () => {
    const root = createRoot();
    applyAppearance(root, { base: 'glass' }, BASE_RULES);
    expect(Object.fromEntries(root.attributes)).toEqual({
      'data-appearance-base': 'glass',
      'data-tone': 'glass',
      'data-theme-extension': 'glass',
    });
  });

  test('gray sets its tone and removes a leftover extension', () => {
    const root = createRoot({ 'data-theme-extension': 'glass' });
    applyAppearance(root, { base: 'gray' }, BASE_RULES);
    expect(Object.fromEntries(root.attributes)).toEqual({ 'data-appearance-base': 'gray', 'data-tone': 'gray' });
  });

  test('leaving the base unset clears the tone and the extension', () => {
    const root = createRoot({ 'data-appearance-base': 'glass', 'data-tone': 'glass', 'data-theme-extension': 'glass' });
    applyAppearance(root, {}, BASE_RULES);
    expect(root.attributes.size).toBe(0);
  });

  test('a leftover extension makes the appearance not applied', () => {
    const root = createRoot({ 'data-appearance-base': 'gray', 'data-tone': 'gray', 'data-theme-extension': 'glass' });
    expect(isAppearanceApplied(root, { base: 'gray' }, BASE_RULES)).toBe(false);
  });

  test('the stored appearance of glass sets the same attributes as applying it', () => {
    const applied = createRoot();
    applyAppearance(applied, { base: 'glass' }, BASE_RULES);
    const stored = createRoot();
    applyStoredAppearance('k', BASE_RULES, { storage: { getItem: () => '{"base":"glass"}' }, root: stored });
    expect(Object.fromEntries(stored.attributes)).toEqual(Object.fromEntries(applied.attributes));
  });
});
