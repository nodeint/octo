import type { UserStatus } from './user';
import type { DraftErrors } from './user-rules';

const USER_INTENTS = ['create', 'update', 'set-status', 'restore-status', 'delete'] as const;
export type UserIntent = (typeof USER_INTENTS)[number];

export function isUserIntent(value: unknown): value is UserIntent {
  return USER_INTENTS.some((intent) => intent === value);
}

export type StatusEntry = Readonly<{ id: string, status: UserStatus }>;

/** What the route action returns to the page. */
export type UserActionResult =
  | Readonly<{
    ok: true
    intent: UserIntent
    message: string
    /** Set after a status change: submit it as `restore-status` to undo. */
    undo?: readonly StatusEntry[]
  }>
  | Readonly<{
    ok: false
    intent: UserIntent
    message: string
    fieldErrors: DraftErrors
  }>;
