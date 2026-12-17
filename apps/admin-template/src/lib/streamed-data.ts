import * as React from 'react';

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
 */
export function useStreamedData<Data>(promise: Promise<Data>): StreamedState<Data> {
  const [settled, setSettled] = React.useState<Settled<Data>>(NOTHING_SETTLED);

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
