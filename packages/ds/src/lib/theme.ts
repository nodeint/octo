type ThemeMode = 'light' | 'dark' | 'system'
type ResolvedTheme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'theme';
const APPEARANCE_STORAGE_KEY = 'appearance';

/** What applying and validating needs of an appearance axis. */
/** `companions` maps each value to the other root attributes it sets (`null` removes one); see `AxisDefinition`. */
type AppearanceRule = Readonly<{
  key: string
  attribute: string
  values: readonly string[]
  companions?: Readonly<Record<string, Readonly<Record<string, string | null>>>>
}>

type AppearanceRoot = {
  getAttribute: (name: string) => string | null
  setAttribute: (name: string, value: string) => unknown
  removeAttribute: (name: string) => unknown
}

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

/** Reads a stored appearance. Text that is not a JSON object, an unknown axis and an unknown value are dropped. */
function parseAppearance(stored: string | null, rules: readonly AppearanceRule[]): Record<string, string> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(stored ?? '{}');
  } catch {
    return {};
  }
  if (typeof parsed !== 'object' || parsed === null) {
    return {};
  }
  const appearance: Record<string, string> = {};
  for (const { key, values } of rules) {
    const value: unknown = Reflect.get(parsed, key);
    if (typeof value === 'string' && values.includes(value)) {
      appearance[key] = value;
    }
  }
  return appearance;
}

/**
 * The root attributes `appearance` calls for: each axis's own attribute, then its companions. `null` means removed.
 * An axis that is not picked clears its attribute and every companion it has.
 */
function rootAttributes(
  appearance: Readonly<Partial<Record<string, string>>>,
  rules: readonly AppearanceRule[],
): Map<string, string | null> {
  const attributes = new Map<string, string | null>();
  for (const { key, attribute, companions } of rules) {
    const value = appearance[key];
    attributes.set(attribute, value ?? null);
    const names = Object.values(companions ?? {}).flatMap((companion) => Object.keys(companion));
    for (const name of names) {
      attributes.set(name, value === undefined ? null : (companions?.[value]?.[name] ?? null));
    }
  }
  return attributes;
}

/** Whether the root element carries exactly the attributes of `appearance`. */
function isAppearanceApplied(
  root: AppearanceRoot,
  appearance: Readonly<Partial<Record<string, string>>>,
  rules: readonly AppearanceRule[],
): boolean {
  return [...rootAttributes(appearance, rules)].every(([name, value]) => root.getAttribute(name) === value);
}

/** Sets the attributes of every picked axis and its companions on the root element, and removes the others. */
function applyAppearance(
  root: AppearanceRoot,
  appearance: Readonly<Partial<Record<string, string>>>,
  rules: readonly AppearanceRule[],
): void {
  for (const [name, value] of rootAttributes(appearance, rules)) {
    if (value === null) {
      root.removeAttribute(name);
    } else {
      root.setAttribute(name, value);
    }
  }
}

type AppearanceEnv = {
  storage: { getItem: (key: string) => string | null }
  root: { setAttribute: (name: string, value: string) => unknown }
}

/**
 * Sets the stored appearance on the root element. Like `applyStoredTheme` it is serialized with `toString()`, so it
 * repeats the validation of `parseAppearance` and reads only its parameters.
 */
function applyStoredAppearance(storageKey: string, rules: readonly AppearanceRule[], env: AppearanceEnv): void {
  const parsed: unknown = JSON.parse(env.storage.getItem(storageKey) ?? '{}');
  if (typeof parsed !== 'object' || parsed === null) {
    return;
  }
  for (const rule of rules) {
    const value: unknown = Reflect.get(parsed, rule.key);
    if (typeof value !== 'string' || !rule.values.includes(value)) {
      continue;
    }
    env.root.setAttribute(rule.attribute, value);
    // A fresh page has no companion attribute yet, so a `null` (removal) is skipped.
    for (const [name, companion] of Object.entries(rule.companions?.[value] ?? {})) {
      if (companion !== null) {
        env.root.setAttribute(name, companion);
      }
    }
  }
}

/** The source of an inline script that applies the stored appearance before the first paint. */
function appearanceInitScript(storageKey: string, rules: readonly AppearanceRule[]): string {
  const plain = rules.map(({ key, attribute, values, companions }) => ({ key, attribute, values, companions }));
  const args = `${JSON.stringify(storageKey)},${JSON.stringify(plain)},`
    + '{storage:localStorage,root:document.documentElement}';
  return `try{(${applyStoredAppearance.toString()})(${args})}catch(e){}`;
}

export {
  APPEARANCE_STORAGE_KEY,
  appearanceInitScript,
  applyAppearance,
  applyStoredAppearance,
  applyStoredTheme,
  isAppearanceApplied,
  parseAppearance,
  parseThemeMode,
  resolveTheme,
  THEME_STORAGE_KEY,
  themeInitScript,
};
export type { ResolvedTheme, ThemeMode };
