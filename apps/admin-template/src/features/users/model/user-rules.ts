import type { User, UserDraft, UserDraftField, UserRole } from './user';
import { isUserRole } from './user';

export type DraftErrors = Readonly<Partial<Record<UserDraftField, string>>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

/** A text field of the form; a missing field or a file reads as empty. */
export function readText(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === 'string' ? value : '';
}

/** Reads a draft from form data. A missing or unknown role is left out so validation reports it. */
export function readUserDraft(form: FormData): { name: string, email: string, role: UserRole | null } {
  const role = form.get('role');
  return {
    name: readText(form, 'name').trim(),
    email: readText(form, 'email').trim().toLowerCase(),
    role: isUserRole(role) ? role : null,
  };
}

/**
 * Validates a draft against the other users. Pass `editingId` to ignore the user being edited when checking that
 * the email is unique.
 */
export function validateUserDraft(
  draft: ReturnType<typeof readUserDraft>,
  users: readonly User[],
  editingId?: string,
): DraftErrors {
  const errors: Partial<Record<UserDraftField, string>> = {};
  if (draft.name === '') {
    errors.name = 'Enter a name.';
  }
  if (draft.email === '') {
    errors.email = 'Enter an email address.';
  } else if (!EMAIL_PATTERN.test(draft.email)) {
    errors.email = 'Enter a valid email address.';
  } else if (users.some((user) => user.id !== editingId && user.email === draft.email)) {
    errors.email = 'A user with this email already exists.';
  }
  if (draft.role === null) {
    errors.role = 'Choose a role.';
  }
  return errors;
}

export function isCompleteDraft(draft: ReturnType<typeof readUserDraft>): draft is UserDraft {
  return draft.role !== null;
}

type Removal = 'disable' | 'delete';

export type RemovalCheck = Readonly<{
  users: readonly User[]
  ids: readonly string[]
  currentUserId: string
  removal: Removal
}>;

/**
 * Why `ids` cannot be disabled or deleted, or `null` when they can. A user cannot remove themselves, and the last
 * active admin must stay.
 */
export function explainBlockedRemoval({ users, ids, currentUserId, removal }: RemovalCheck): string | null {
  if (ids.includes(currentUserId)) {
    return `You cannot ${removal} your own account.`;
  }
  const removed = new Set(ids);
  const isActiveAdmin = (user: User): boolean => user.role === 'admin' && user.status === 'active';
  const isHadAdmin = users.some(isActiveAdmin);
  const isKeepsAdmin = users.some((user) => isActiveAdmin(user) && !removed.has(user.id));
  return isHadAdmin && !isKeepsAdmin ? 'At least one active admin must remain.' : null;
}
