import { DEFAULT_PREFERENCES, EMPTY_SECURITY, type User, type UserRole, type UserSecurity, type UserStatus } from '../model/user';

/** Leaves out the reds and yellows, which read as a status, and the grays, which read as no color. */
const COLOR_CYCLE: readonly User['color'][] = [
  'blue', 'plum', 'jade', 'violet', 'cyan', 'pink', 'indigo', 'grass', 'purple', 'iris',
];

const FIRST_NAMES = [
  'An', 'Binh', 'Chi', 'Dung', 'Giang', 'Hanh', 'Khoa', 'Lan', 'Minh', 'Nam',
  'Oanh', 'Phuc', 'Quynh', 'Son', 'Thao', 'Uyen', 'Vy', 'Yen', 'Hieu', 'Linh',
] as const;
const LAST_NAMES = ['Nguyen', 'Tran', 'Le', 'Pham', 'Hoang', 'Vu', 'Dang', 'Bui', 'Do', 'Ngo'] as const;

const ROLE_CYCLE: readonly UserRole[] = ['viewer', 'editor', 'viewer', 'viewer', 'editor', 'admin'];
const STATUS_CYCLE: readonly UserStatus[] = [
  'active', 'active', 'active', 'invited', 'active', 'disabled', 'active', 'active', 'invited', 'active',
];

export const SEED_USER_COUNT = 60;
const MS_PER_HOUR = 3_600_000;
const HOURS_PER_DAY = 24;
const CREATED_SPACING_HOURS = 31;
const ACTIVITY_SPACING_HOURS = 7;
const ACTIVITY_SPREAD = 11;
const ACTIVITY_STRIDE = 5;
const ACTIVITY_BANDS = 4;
const ID_DIGITS = 3;
const PASSWORD_AGE_DAYS = 30;
const PASSKEY_AGE_HOURS = 5;
const PHONE_IDLE_HOURS = 2;

/** The id of the user with this 1-based number. */
export function toUserId(number: number): string {
  return `user-${String(number).padStart(ID_DIGITS, '0')}`;
}

/** The avatar hue of the user with this 1-based number. */
export function toUserColor(number: number): User['color'] {
  return COLOR_CYCLE[(number - 1) % COLOR_CYCLE.length];
}

/** How long ago the user at `index` was last active; it varies with `index`, so the list does not look uniform. */
function toActivityHoursAgo(index: number): number {
  const spread = ((index * ACTIVITY_STRIDE) % ACTIVITY_SPREAD + 1) * ACTIVITY_SPACING_HOURS;
  return spread * (1 + (index % ACTIVITY_BANDS));
}

/** The signed-in admin's sign-in methods and sessions. */
function createCurrentUserSecurity(now: number): UserSecurity {
  const ago = (hours: number): string => new Date(now - hours * MS_PER_HOUR).toISOString();
  return {
    passwordUpdatedAt: ago(HOURS_PER_DAY * PASSWORD_AGE_DAYS),
    passkeys: [{ id: 'passkey-1', name: 'Chrome on Mac', createdAt: ago(PASSKEY_AGE_HOURS), lastUsedAt: ago(1) }],
    isTwoStepEnabled: false,
    devices: [
      {
        id: 'device-1',
        name: 'Macintosh',
        client: 'Chrome 119.0.0.0',
        location: '196.172.122.88 (Detroit, US)',
        lastActiveAt: ago(0),
        isCurrent: true,
      },
      {
        id: 'device-2',
        name: 'iPhone',
        client: 'Safari 17.1.1',
        location: '196.172.122.88 (Detroit, US)',
        lastActiveAt: ago(PHONE_IDLE_HOURS),
        isCurrent: false,
      },
    ],
  };
}

/** A fixed list, so every run of the demo shows the same users. `now` anchors the relative dates. */
export function createSeedUsers(now: number): User[] {
  return Array.from({ length: SEED_USER_COUNT }, (_, index) => {
    const first = FIRST_NAMES[index % FIRST_NAMES.length];
    const last = LAST_NAMES[Math.floor(index / FIRST_NAMES.length) % LAST_NAMES.length];
    const isCurrentUser = index === 0;
    const status = isCurrentUser ? 'active' : STATUS_CYCLE[index % STATUS_CYCLE.length];
    const createdHoursAgo = (SEED_USER_COUNT - index) * CREATED_SPACING_HOURS + HOURS_PER_DAY;
    const activeHoursAgo = toActivityHoursAgo(index);
    return {
      id: toUserId(index + 1),
      name: `${first} ${last}`,
      firstName: first,
      lastName: last,
      avatarUrl: null,
      email: `${first}.${last}${index + 1}@acme.test`.toLowerCase(),
      role: isCurrentUser ? 'admin' : ROLE_CYCLE[index % ROLE_CYCLE.length],
      status,
      color: toUserColor(index + 1),
      lastActiveAt: status === 'invited' ? null : new Date(now - activeHoursAgo * MS_PER_HOUR).toISOString(),
      createdAt: new Date(now - createdHoursAgo * MS_PER_HOUR).toISOString(),
      phones: isCurrentUser ? [{ number: '+15551234567', isVerified: true }] : [],
      connectedAccounts: isCurrentUser ? [{ provider: 'google', email: 'an.nguyen1@acme.test' }] : [],
      security: isCurrentUser ? createCurrentUserSecurity(now) : EMPTY_SECURITY,
      preferences: DEFAULT_PREFERENCES,
    };
  });
}
