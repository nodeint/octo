import type { SwatchTone } from '@workspace/ds';

/** The signed-in admin of the demo; the rules stop this user from removing themselves. */
export const CURRENT_USER_ID = 'user-001';

export const USER_ROLES = ['admin', 'editor', 'viewer'] as const;
export const USER_STATUSES = ['active', 'invited', 'disabled'] as const;

export type UserRole = (typeof USER_ROLES)[number];
export type UserStatus = (typeof USER_STATUSES)[number];

export const ROLE_LABELS: Readonly<Record<UserRole, string>> = {
  admin: 'Admin',
  editor: 'Editor',
  viewer: 'Viewer',
};

export const STATUS_LABELS: Readonly<Record<UserStatus, string>> = {
  active: 'Active',
  invited: 'Invited',
  disabled: 'Disabled',
};

export const CONNECTION_PROVIDERS = ['google', 'github', 'microsoft'] as const;

export type ConnectionProvider = (typeof CONNECTION_PROVIDERS)[number];

export const PROVIDER_LABELS: Readonly<Record<ConnectionProvider, string>> = {
  google: 'Google',
  github: 'GitHub',
  microsoft: 'Microsoft',
};

export const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'vi', label: 'Tiếng Việt' },
  { value: 'fr', label: 'Français' },
  { value: 'de', label: 'Deutsch' },
  { value: 'ja', label: '日本語' },
] as const;

export const TIME_ZONES = [
  { value: 'Pacific/Honolulu', label: '(GMT-10:00) Honolulu' },
  { value: 'America/Los_Angeles', label: '(GMT-08:00) Los Angeles' },
  { value: 'America/Denver', label: '(GMT-07:00) Denver' },
  { value: 'America/Chicago', label: '(GMT-06:00) Chicago' },
  { value: 'America/New_York', label: '(GMT-05:00) New York' },
  { value: 'America/Sao_Paulo', label: '(GMT-03:00) São Paulo' },
  { value: 'UTC', label: '(GMT+00:00) UTC' },
  { value: 'Europe/London', label: '(GMT+00:00) London' },
  { value: 'Europe/Paris', label: '(GMT+01:00) Paris' },
  { value: 'Europe/Berlin', label: '(GMT+01:00) Berlin' },
  { value: 'Asia/Dubai', label: '(GMT+04:00) Dubai' },
  { value: 'Asia/Kolkata', label: '(GMT+05:30) Kolkata' },
  { value: 'Asia/Bangkok', label: '(GMT+07:00) Bangkok' },
  { value: 'Asia/Ho_Chi_Minh', label: '(GMT+07:00) Ho Chi Minh City' },
  { value: 'Asia/Singapore', label: '(GMT+08:00) Singapore' },
  { value: 'Asia/Tokyo', label: '(GMT+09:00) Tokyo' },
  { value: 'Australia/Sydney', label: '(GMT+10:00) Sydney' },
  { value: 'Pacific/Auckland', label: '(GMT+12:00) Auckland' },
] as const;

export type Language = (typeof LANGUAGES)[number]['value'];
export type TimeZone = (typeof TIME_ZONES)[number]['value'];

/** How the user wants the app to speak and show times. The theme is a per-browser setting, so it is not here. */
export type UserPreferences = Readonly<{
  language: Language
  timeZone: TimeZone
}>;

export const DEFAULT_PREFERENCES: UserPreferences = { language: 'en', timeZone: 'UTC' };

export function isLanguage(value: unknown): value is Language {
  return LANGUAGES.some((language) => language.value === value);
}

export function isTimeZone(value: unknown): value is TimeZone {
  return TIME_ZONES.some((timeZone) => timeZone.value === value);
}

export type ConnectedAccount = Readonly<{ provider: ConnectionProvider, email: string }>;

export type User = Readonly<{
  id: string
  /** The display name: `firstName` and `lastName` together. */
  name: string
  firstName: string
  /** Empty for a user with a single name. */
  lastName: string
  /** A data URL of the user's picture; `null` shows their initials. */
  avatarUrl: string | null
  email: string
  role: UserRole
  status: UserStatus
  /** The hue of the user's avatar. */
  color: SwatchTone
  /** ISO timestamp of the last activity; `null` until the user first signs in. */
  lastActiveAt: string | null
  createdAt: string
  /** The first phone number is the primary one. */
  phones: readonly Phone[]
  connectedAccounts: readonly ConnectedAccount[]
  security: UserSecurity
  preferences: UserPreferences
}>;

/** A passkey registered to sign in without a password. */
export type Passkey = Readonly<{
  id: string
  name: string
  /** ISO timestamp. */
  createdAt: string
  /** ISO timestamp; `null` until the passkey first signs in. */
  lastUsedAt: string | null
}>;

/** A browser or app the account is signed in on. */
export type ActiveDevice = Readonly<{
  id: string
  /** The device, such as `Macintosh`. */
  name: string
  /** The browser or app with its version. */
  client: string
  /** The address and place the session was last seen from. */
  location: string
  /** ISO timestamp. */
  lastActiveAt: string
  /** The session of the browser that is asking; it cannot be signed out from itself. */
  isCurrent: boolean
}>;

export type UserSecurity = Readonly<{
  /** ISO timestamp; `null` for an account that never set a password. */
  passwordUpdatedAt: string | null
  passkeys: readonly Passkey[]
  isTwoStepEnabled: boolean
  devices: readonly ActiveDevice[]
}>;

export const EMPTY_SECURITY: UserSecurity = {
  passwordUpdatedAt: null,
  passkeys: [],
  isTwoStepEnabled: false,
  devices: [],
};

/** A phone number in E.164; it stays unverified until its owner enters the code sent to it. */
export type Phone = Readonly<{
  number: string
  isVerified: boolean
}>;

/** What the create and edit forms collect. */
export type UserDraft = Readonly<{
  name: string
  email: string
  role: UserRole
}>;

export type UserDraftField = keyof UserDraft;

export function isUserRole(value: unknown): value is UserRole {
  return USER_ROLES.some((role) => role === value);
}

export function isUserStatus(value: unknown): value is UserStatus {
  return USER_STATUSES.some((status) => status === value);
}

/** Splits a name typed as one field: the first word is the first name, the rest is the last name. */
export function splitName(name: string): Pick<User, 'firstName' | 'lastName'> {
  const [firstName = '', ...rest] = name.trim().split(/\s+/u);
  return { firstName, lastName: rest.join(' ') };
}
