import type { OperationPlan } from './proposal';

/**
 * Where an operation the admin decided on stands:
 * - `rejected`, `waiting` (approved, not run yet), `running`, `done` and `failed` follow the operation;
 * - `not-run`: it was waiting when its conversation was deleted, so it will never run.
 */
export type ActivityState = 'rejected' | 'waiting' | 'running' | 'done' | 'failed' | 'not-run';

export const ACTIVITY_STATE_LABELS: Readonly<Record<ActivityState, string>> = {
  rejected: 'Rejected',
  waiting: 'Waiting',
  running: 'Running',
  done: 'Done',
  failed: 'Failed',
  'not-run': 'Not run',
};

/** One decided operation. Skipped operations have no entry. */
export type ActivityEntry = Readonly<{
  /** `callId` and `operationId` together: an entry belongs to one operation of one proposal. */
  id: string
  callId: string
  operationId: string
  /** The conversation that holds the proposal; `null` once it is deleted. */
  conversationId: string | null
  approver: string
  /** ISO time of the decision. */
  decidedAt: string
  /** What the operation does, such as "Active → Suspended". */
  operation: string
  target: Readonly<{ label: string, to: string }>
  state: ActivityState
  /** Why a failed operation failed; `null` otherwise. */
  error: string | null
  /** ISO time the operation finished, or `null` while it has not. */
  finishedAt: string | null
}>;

function toActivityId(callId: string, operationId: string): string {
  return `${callId}:${operationId}`;
}

/** What an operation does. A plan move names the plan the admin picked, which is `null` for a rejected one. */
function describeOperation(operation: OperationPlan, pickedPlanName: string | null): string {
  if (operation.pricing === null) {
    return `${operation.current} → ${operation.next}`;
  }
  return pickedPlanName === null ? 'Move to the picked plan' : `Move to ${pickedPlanName}`;
}

/** The entry a decision gives an operation: `rejected` for a rejection, `waiting` for an approval. */
export function toActivityEntry(
  decision: Readonly<{ callId: string, conversationId: string, approver: string, decidedAt: string, state: 'rejected' | 'waiting' }>,
  operation: OperationPlan,
  pickedPlanName: string | null,
): ActivityEntry {
  const { callId, conversationId, approver, decidedAt, state } = decision;
  return {
    id: toActivityId(callId, operation.id),
    callId,
    operationId: operation.id,
    conversationId,
    approver,
    decidedAt,
    operation: describeOperation(operation, pickedPlanName),
    target: operation.target,
    state,
    error: null,
    finishedAt: null,
  };
}
