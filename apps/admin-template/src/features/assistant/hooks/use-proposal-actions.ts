import * as React from 'react';
import { useRevalidator } from 'react-router';

import { postAction } from './post-action';

export type ProposalActions = Readonly<{
  /** The operation whose run request is in flight. */
  runningId: string | null
  /** A decision or a run is being sent. */
  isBusy: boolean
  /** The reason the last request was refused, until the next one. */
  error: string | null
  /** `planId` is the plan picked for a proposal that moves subscriptions, `null` for the others. */
  approve: (picked: readonly string[], planId: string | null) => Promise<void>
  reject: () => Promise<void>
  /** Runs the operations one at a time, each reporting its own progress. Leaving the page ends the loop. */
  run: (operationIds: readonly string[]) => Promise<void>
}>;

/** Sends the decisions on one proposal and runs its approved operations from the browser, one after another (D7). */
export function useProposalActions(conversationId: string, callId: string): ProposalActions {
  const { revalidate } = useRevalidator();
  const [runningId, setRunningId] = React.useState<string | null>(null);
  const [isBusy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const mounted = React.useRef(true);
  React.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const decide = React.useCallback(async (fields: Record<string, string | readonly string[]>): Promise<boolean> => {
    setError(null);
    const outcome = await postAction({ conversationId, callId, ...fields });
    if (!outcome.ok && mounted.current) {
      setError(outcome.message);
    }
    await revalidate();
    return outcome.ok;
  }, [conversationId, callId, revalidate]);

  const run = React.useCallback(async (operationIds: readonly string[]): Promise<void> => {
    for (const operationId of operationIds) {
      if (!mounted.current) {
        return;
      }
      setRunningId(operationId);
      // A refusal here means the operation is no longer waiting, so the saved state, read again below, tells why.
      await decide({ intent: 'run-operation', operationId });
    }
    if (mounted.current) {
      setRunningId(null);
    }
  }, [decide]);

  const approve = React.useCallback(async (picked: readonly string[], planId: string | null): Promise<void> => {
    setBusy(true);
    const isDecided = await decide({ intent: 'approve', operation: picked, ...(planId === null ? {} : { planId }) });
    if (isDecided) {
      await run(picked);
    }
    if (mounted.current) {
      setBusy(false);
    }
  }, [decide, run]);

  const reject = React.useCallback(async (): Promise<void> => {
    setBusy(true);
    await decide({ intent: 'reject' });
    if (mounted.current) {
      setBusy(false);
    }
  }, [decide]);

  const runOpen = React.useCallback(async (operationIds: readonly string[]): Promise<void> => {
    setBusy(true);
    await run(operationIds);
    if (mounted.current) {
      setBusy(false);
    }
  }, [run]);

  return { runningId, isBusy, error, approve, reject, run: runOpen };
}
