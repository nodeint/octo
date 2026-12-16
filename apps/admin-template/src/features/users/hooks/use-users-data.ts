import * as React from 'react';

import type { UserCounts, UserPage } from '../model/user-query';

export type UsersData = Readonly<{ page: UserPage, counts: UserCounts, now: number }>;

/** `refreshing` still carries the previous result, so the list can stay on screen while the next one loads. */
export type UsersDataState =
  | Readonly<{ status: 'loading', data: null }>
  | Readonly<{ status: 'failed', data: null }>
  | Readonly<{ status: 'ready', data: UsersData }>
  | Readonly<{ status: 'refreshing', data: UsersData }>;

type Settled = Readonly<{
  promise: Promise<UsersData> | null
  data: UsersData | null
  hasFailed: boolean
}>;

const NOTHING_SETTLED: Settled = { promise: null, data: null, hasFailed: false };

function toState(settled: Settled, promise: Promise<UsersData>): UsersDataState {
  const isPending = settled.promise !== promise;
  if (settled.data !== null) {
    return isPending ? { status: 'refreshing', data: settled.data } : { status: 'ready', data: settled.data };
  }
  return isPending || !settled.hasFailed ? { status: 'loading', data: null } : { status: 'failed', data: null };
}

async function settle(promise: Promise<UsersData>): Promise<Settled> {
  try {
    return { promise, data: await promise, hasFailed: false };
  } catch {
    // The failure is shown as a state of the list; the message for it does not come from the error.
    return { promise, data: null, hasFailed: true };
  }
}

/**
 * Follows the promise the loader streams. Unlike `<Await>`, a new promise does not suspend back to the fallback:
 * the last loaded data stays until the new one settles. A promise that was replaced before it settled is ignored.
 */
export function useUsersData(promise: Promise<UsersData>): UsersDataState {
  const [settled, setSettled] = React.useState(NOTHING_SETTLED);

  React.useEffect(() => {
    const controller = new AbortController();
    async function follow(): Promise<void> {
      const next = await settle(promise);
      if (!controller.signal.aborted) {
        setSettled(next);
      }
    }
    void follow();
    return () => controller.abort();
  }, [promise]);

  return toState(settled, promise);
}
