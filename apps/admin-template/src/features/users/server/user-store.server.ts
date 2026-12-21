import { CHANGED_SINCE_PROPOSED, RuleError } from '../../../lib/action';
import { getMockStore, simulateLatency } from '../../../lib/mock-store.server';
import { CURRENT_USER_ID, DEFAULT_PREFERENCES, EMPTY_SECURITY, splitName, type User, type UserDraft } from '../model/user';
import type { StatusEntry } from '../model/user-action';
import { countUsers, queryUsers, type UserCounts, type UserPage, type UserQuery } from '../model/user-query';
import { explainBlockedRemoval, validateUserDraft } from '../model/user-rules';
import { createSeedUsers, SEED_USER_COUNT, toUserColor, toUserId } from './user-seed';

type Store = { users: User[], nextNumber: number };

declare module '../../../lib/mock-store.server' {
  interface MockStores {
    users: Store
  }
}

function getStore(): Store {
  return getMockStore('users', () => ({ users: createSeedUsers(Date.now()), nextNumber: SEED_USER_COUNT + 1 }));
}

function requireUser(id: string): User {
  const found = getStore().users.find((user) => user.id === id);
  if (found === undefined) {
    throw new RuleError(`User ${id} no longer exists.`);
  }
  return found;
}

/** The signed-in admin. The rules keep this user from being deleted, so a missing one is a broken store. */
export function findCurrentUser(): User {
  return requireUser(CURRENT_USER_ID);
}

/** Every user. Reads without waiting, like `listAllOrganizations`. */
export function listAllUsers(): readonly User[] {
  return getStore().users;
}

/** Replaces the signed-in user with what `change` makes of them. An error thrown by `change` leaves the store as is. */
export async function updateCurrentUser(change: (user: User) => User): Promise<User> {
  await simulateLatency();
  const store = getStore();
  const updated = change(findCurrentUser());
  store.users = store.users.map((user) => (user.id === updated.id ? updated : user));
  return updated;
}

export async function listUsers(query: UserQuery): Promise<{ page: UserPage, counts: UserCounts }> {
  await simulateLatency();
  const { users } = getStore();
  return { page: queryUsers(users, query), counts: countUsers(users) };
}

export async function createUser(draft: UserDraft): Promise<User> {
  await simulateLatency();
  const store = getStore();
  const fieldErrors = validateUserDraft(draft, store.users);
  if (Object.keys(fieldErrors).length > 0) {
    throw new RuleError('Check the highlighted fields.', fieldErrors);
  }
  const user: User = {
    id: toUserId(store.nextNumber),
    ...draft,
    ...splitName(draft.name),
    avatarUrl: null,
    status: 'invited',
    color: toUserColor(store.nextNumber),
    lastActiveAt: null,
    createdAt: new Date().toISOString(),
    phones: [],
    connectedAccounts: [],
    security: EMPTY_SECURITY,
    preferences: DEFAULT_PREFERENCES,
  };
  store.nextNumber += 1;
  store.users.unshift(user);
  return user;
}

export async function updateUser(id: string, draft: UserDraft): Promise<User> {
  await simulateLatency();
  const store = getStore();
  const current = requireUser(id);
  const fieldErrors = validateUserDraft(draft, store.users, id);
  if (Object.keys(fieldErrors).length > 0) {
    throw new RuleError('Check the highlighted fields.', fieldErrors);
  }
  if (current.role === 'admin' && draft.role !== 'admin') {
    const message = id === CURRENT_USER_ID
      ? 'You cannot remove your own admin role.'
      : explainBlockedRemoval({ users: store.users, ids: [id], currentUserId: CURRENT_USER_ID, removal: 'disable' });
    if (message !== null) {
      throw new RuleError(message, { role: message });
    }
  }
  // An untouched name keeps the split the user chose on their own profile.
  const nameParts = draft.name === current.name ? {} : splitName(draft.name);
  const updated: User = { ...current, ...nameParts, name: draft.name, role: draft.role };
  store.users = store.users.map((user) => (user.id === id ? updated : user));
  return updated;
}

function isSameStatuses(current: readonly StatusEntry[], expected: readonly StatusEntry[]): boolean {
  const wanted = new Map(expected.map((entry) => [entry.id, entry.status]));
  return current.every((entry) => wanted.get(entry.id) === entry.status);
}

/**
 * Sets each user to its own status, which lets "undo" restore users that had different statuses.
 * Returns the statuses the users had before. With `expected`, the write is refused when any of those users has a
 * status other than the one listed for it at the moment of the write, before any other rule, so a change made
 * meanwhile is never overwritten (AC10).
 */
export async function setUserStatuses(
  entries: readonly StatusEntry[],
  expected?: readonly StatusEntry[],
): Promise<StatusEntry[]> {
  await simulateLatency();
  const store = getStore();
  const previous = entries.map((entry) => requireUser(entry.id)).map(({ id, status }) => ({ id, status }));
  if (expected !== undefined && !isSameStatuses(previous, expected)) {
    throw new RuleError(CHANGED_SINCE_PROPOSED);
  }
  const disabling = entries.filter((entry) => entry.status === 'disabled').map((entry) => entry.id);
  const blocked = explainBlockedRemoval({ users: store.users, ids: disabling, currentUserId: CURRENT_USER_ID, removal: 'disable' });
  if (blocked !== null) {
    throw new RuleError(blocked);
  }
  const next = new Map(entries.map((entry) => [entry.id, entry.status]));
  store.users = store.users.map((user) => ({ ...user, status: next.get(user.id) ?? user.status }));
  return previous;
}

export async function deleteUsers(ids: readonly string[]): Promise<void> {
  await simulateLatency();
  const store = getStore();
  ids.forEach(requireUser);
  const blocked = explainBlockedRemoval({ users: store.users, ids, currentUserId: CURRENT_USER_ID, removal: 'delete' });
  if (blocked !== null) {
    throw new RuleError(blocked);
  }
  const removed = new Set(ids);
  store.users = store.users.filter((user) => !removed.has(user.id));
}
