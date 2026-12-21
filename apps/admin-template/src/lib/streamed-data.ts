import * as React from 'react';
import { useLocation } from 'react-router';

/** `refreshing` still carries the previous result, so the page can stay on screen while the next one loads. */
export type StreamedState<Data> =
  | Readonly<{ status: 'loading', data: null }>
  | Readonly<{ status: 'failed', data: null }>
  | Readonly<{ status: 'ready', data: Data }>
  | Readonly<{ status: 'refreshing', data: Data }>;

type Settled<Data> = Readonly<{
  promise: Promise<Data> | null
  data: Data | null
  hasFailed: boolean
}>;

/** How many history entries remember what they showed. The oldest entry is forgotten first. */
const REMEMBERED_ENTRIES = 20;

/**
 * What each history entry last showed, by `location.key`. A back or forward press returns to an entry, so the page
 * starts from its last data and refreshes behind it. A link opens a new entry, so it starts empty.
 * The data of every route shares this map, but an entry belongs to one route, so a key never meets another shape.
 */
const remembered = new Map<string, unknown>();

function remember(key: string, data: unknown): void {
  // Delete first, so the entry moves to the newest place of the map.
  remembered.delete(key);
  remembered.set(key, data);
  const oldest = remembered.keys().next();
  if (remembered.size > REMEMBERED_ENTRIES && !oldest.done) {
    remembered.delete(oldest.value);
  }
}

/** Forgets every entry. Call it when the data must not outlive the session, such as on sign out. */
export function forgetStreamedData(): void {
  remembered.clear();
}

function recall<Data>(key: string): Settled<Data> {
  const data: unknown = remembered.get(key);
  if (data === undefined) {
    return NOTHING_SETTLED;
  }
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- an entry belongs to one route
  return { promise: null, data: data as Data, hasFailed: false };
}

const NOTHING_SETTLED: Settled<never> = { promise: null, data: null, hasFailed: false };

function toState<Data>(settled: Settled<Data>, promise: Promise<Data>): StreamedState<Data> {
  const isPending = settled.promise !== promise;
  if (settled.data !== null) {
    return isPending ? { status: 'refreshing', data: settled.data } : { status: 'ready', data: settled.data };
  }
  return isPending || !settled.hasFailed ? { status: 'loading', data: null } : { status: 'failed', data: null };
}

async function settle<Data>(promise: Promise<Data>): Promise<Settled<Data>> {
  try {
    return { promise, data: await promise, hasFailed: false };
  } catch {
    // The failure is shown as a state of the page; the message for it does not come from the error.
    return { promise, data: null, hasFailed: true };
  }
}

/**
 * Follows the promise a loader streams. Unlike `<Await>`, a new promise does not suspend back to the fallback:
 * the last loaded data stays until the new one settles. A promise that was replaced before it settled is ignored.
 * A back or forward press mounts the page again, so it starts from the data its history entry last showed.
 */
export function useStreamedData<Data>(promise: Promise<Data>): StreamedState<Data> {
  const { key } = useLocation();
  const [settled, setSettled] = React.useState<Settled<Data>>(() => recall<Data>(key));

  React.useEffect(() => {
    const controller = new AbortController();
    async function follow(): Promise<void> {
      const next = await settle(promise);
      if (!controller.signal.aborted) {
        setSettled(next);
        if (next.data !== null) {
          remember(key, next.data);
        }
      }
    }
    void follow();
    return () => controller.abort();
  }, [promise, key]);

  return toState(settled, promise);
}
