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

export type User = Readonly<{
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  /** The hue of the user's avatar. */
  color: SwatchTone
  /** ISO timestamp of the last activity; `null` until the user first signs in. */
  lastActiveAt: string | null
  createdAt: string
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
