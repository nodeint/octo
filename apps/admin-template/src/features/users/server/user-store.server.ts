import { CURRENT_USER_ID, DEFAULT_PREFERENCES, EMPTY_SECURITY, splitName, type User, type UserDraft } from '../model/user';
import type { StatusEntry } from '../model/user-action';
import { countUsers, queryUsers, type UserCounts, type UserPage, type UserQuery } from '../model/user-query';
import { type DraftErrors, explainBlockedRemoval, validateUserDraft } from '../model/user-rules';
import { createSeedUsers, SEED_USER_COUNT, toUserColor, toUserId } from './user-seed';

/** Delay range standing in for a round trip to an ordinary server; it varies per call, as real responses do. */
const MIN_LATENCY_MS = 600;
const MAX_LATENCY_MS = 1500;

/** The rules rejected a change; `fieldErrors` names the form fields at fault. */
export class UserRuleError extends Error {
  public readonly fieldErrors: DraftErrors;

  constructor(message: string, fieldErrors: DraftErrors = {}) {
    super(message);
    this.name = 'UserRuleError';
    this.fieldErrors = fieldErrors;
  }
}

type Store = { users: User[], nextNumber: number };

declare global {
   
  var adminTemplateUsersStore: Store | undefined;
}

/** Held on `globalThis` so a dev-server reload of this module keeps the changes made in the browser. */
function getStore(): Store {
  globalThis.adminTemplateUsersStore ??= { users: createSeedUsers(Date.now()), nextNumber: SEED_USER_COUNT + 1 };
  return globalThis.adminTemplateUsersStore;
}

async function simulateLatency(): Promise<void> {
  const latencyMs = MIN_LATENCY_MS + Math.random() * (MAX_LATENCY_MS - MIN_LATENCY_MS);
  await new Promise<void>((resolve) => {
    setTimeout(resolve, latencyMs);
  });
}

function requireUser(id: string): User {
  const found = getStore().users.find((user) => user.id === id);
  if (found === undefined) {
    throw new UserRuleError(`User ${id} no longer exists.`);
  }
  return found;
}

/** The signed-in admin. The rules keep this user from being deleted, so a missing one is a broken store. */
export function findCurrentUser(): User {
  return requireUser(CURRENT_USER_ID);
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
    throw new UserRuleError('Check the highlighted fields.', fieldErrors);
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
    throw new UserRuleError('Check the highlighted fields.', fieldErrors);
  }
  if (current.role === 'admin' && draft.role !== 'admin') {
    const message = id === CURRENT_USER_ID
      ? 'You cannot remove your own admin role.'
      : explainBlockedRemoval({ users: store.users, ids: [id], currentUserId: CURRENT_USER_ID, removal: 'disable' });
    if (message !== null) {
      throw new UserRuleError(message, { role: message });
    }
  }
  // An untouched name keeps the split the user chose on their own profile.
  const nameParts = draft.name === current.name ? {} : splitName(draft.name);
  const updated: User = { ...current, ...nameParts, name: draft.name, role: draft.role };
  store.users = store.users.map((user) => (user.id === id ? updated : user));
  return updated;
}

/**
 * Sets each user to its own status, which lets "undo" restore users that had different statuses.
 * Returns the statuses the users had before.
 */
export async function setUserStatuses(entries: readonly StatusEntry[]): Promise<StatusEntry[]> {
  await simulateLatency();
  const store = getStore();
  const previous = entries.map((entry) => requireUser(entry.id)).map(({ id, status }) => ({ id, status }));
  const disabling = entries.filter((entry) => entry.status === 'disabled').map((entry) => entry.id);
  const blocked = explainBlockedRemoval({ users: store.users, ids: disabling, currentUserId: CURRENT_USER_ID, removal: 'disable' });
  if (blocked !== null) {
    throw new UserRuleError(blocked);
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
    throw new UserRuleError(blocked);
  }
  const removed = new Set(ids);
  store.users = store.users.filter((user) => !removed.has(user.id));
}
