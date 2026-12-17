import type { ActionFailure, ActionSuccess } from '../../../lib/action';
import type { UserDraftField, UserStatus } from './user';

const USER_INTENTS = ['create', 'update', 'set-status', 'restore-status', 'delete'] as const;
export type UserIntent = (typeof USER_INTENTS)[number];

export function isUserIntent(value: unknown): value is UserIntent {
  return USER_INTENTS.some((intent) => intent === value);
}

export type StatusEntry = Readonly<{ id: string, status: UserStatus }>;

/** What the route action returns to the page. */
export type UserActionResult =
  | (ActionSuccess<UserIntent> & Readonly<{
    /** Set after a status change: submit it as `restore-status` to undo. */
    undo?: readonly StatusEntry[]
  }>)
  | ActionFailure<UserIntent, UserDraftField>;
