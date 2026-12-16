export const SETTINGS_SECTION_IDS = ['profile', 'security', 'preferences'] as const;

export type SettingsSectionId = (typeof SETTINGS_SECTION_IDS)[number];

const HASH_ROOT = '#settings';
const DEFAULT_SECTION: SettingsSectionId = 'profile';

function isSectionId(value: unknown): value is SettingsSectionId {
  return SETTINGS_SECTION_IDS.some((id) => id === value);
}

/** The section a URL hash opens, or `null` if the hash is not a settings one. An unknown section opens the default. */
export function parseSettingsHash(hash: string): SettingsSectionId | null {
  if (hash === HASH_ROOT) {
    return DEFAULT_SECTION;
  }
  if (!hash.startsWith(`${HASH_ROOT}/`)) {
    return null;
  }
  const section = hash.slice(HASH_ROOT.length + 1);
  return isSectionId(section) ? section : DEFAULT_SECTION;
}

export function toSettingsHash(section: SettingsSectionId = DEFAULT_SECTION): string {
  return `${HASH_ROOT}/${section}`;
}

/**
 * Whether a navigation only opens, closes or switches the settings dialog. Routes skip their loaders for it: React
 * Router treats a change to a hash as free, but reloads when the hash is removed.
 */
export function isSettingsNavigation(currentUrl: URL, nextUrl: URL): boolean {
  if (currentUrl.pathname !== nextUrl.pathname || currentUrl.search !== nextUrl.search) {
    return false;
  }
  if (currentUrl.hash === nextUrl.hash) {
    return false;
  }
  return [currentUrl.hash, nextUrl.hash].every((hash) => hash === '' || parseSettingsHash(hash) !== null);
}
