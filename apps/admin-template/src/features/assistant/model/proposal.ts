import type { PlanTerms } from '../../billing/model/subscription';
import type { OrganizationStatus } from '../../organizations/model/organization';
import type { FunctionCallOutputItem } from './responses';

/** What one operation does to one record, with the value the admin saw. The store refuses the write if it changed. */
export type Change =
  | Readonly<{ kind: 'set-org-status', orgId: string, before: OrganizationStatus, after: OrganizationStatus }>
  | Readonly<{ kind: 'cancel-subscription', subscriptionId: string, before: PlanTerms }>;

export type OperationStatus = 'pending' | 'skipped' | 'rejected' | 'approved' | 'running' | 'done' | 'failed';

/** What the card shows for one operation. It never changes after the proposal is made. */
export type OperationPlan = Readonly<{
  id: string
  change: Change
  target: Readonly<{ label: string, to: string }>
  /** The current value as text, and the one the change gives. */
  current: string
  next: string
}>;

/** The `arguments` of the `propose_changes` function call, as JSON text. */
export type ProposalArguments = Readonly<{
  title: string
  /** Shown above the operations, such as "cannot be undone". */
  warning: string | null
  /** The approve button uses the destructive style. */
  isDestructive: boolean
  operations: readonly OperationPlan[]
}>;

/** How far an operation has come. The server keeps it; the plan above is what it was made from. */
export type OperationState = Readonly<{ id: string, status: OperationStatus, error: string | null }>;

/** The decisions and runs of one `propose_changes` call. */
export type Proposal = Readonly<{
  callId: string
  operations: readonly OperationState[]
  /** The `function_call_output` input item, saved once every operation is settled; `null` before. */
  output: FunctionCallOutputItem | null
}>;

export const PROPOSE_CHANGES = 'propose_changes';

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** The server wrote the text itself; the checks only keep a half-received or foreign text out. */
function isProposalArguments(value: unknown): value is ProposalArguments {
  return isRecord(value) && typeof value.title === 'string' && typeof value.isDestructive === 'boolean'
    && (value.warning === null || typeof value.warning === 'string') && Array.isArray(value.operations);
}

/** The arguments of a `propose_changes` call, or `null` while they are still arriving or are not a proposal. */
export function parseProposalArguments(text: string): ProposalArguments | null {
  try {
    const parsed: unknown = JSON.parse(text);
    return isProposalArguments(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function createProposal(callId: string, plan: ProposalArguments): Proposal {
  return {
    callId,
    operations: plan.operations.map((operation) => ({ id: operation.id, status: 'pending', error: null })),
    output: null,
  };
}

function mapOperations(
  proposal: Proposal,
  change: (operation: OperationState) => OperationState,
): Proposal {
  return { ...proposal, operations: proposal.operations.map(change) };
}

export function isDecided(proposal: Proposal): boolean {
  return proposal.operations.some((operation) => operation.status !== 'pending');
}

/** Reject turns every operation to `rejected`. */
export function rejectAll(proposal: Proposal): Proposal {
  return mapOperations(proposal, (operation) => ({ ...operation, status: 'rejected' }));
}

/** Approve turns the picked operations to `approved` and the rest to `skipped`. */
export function approvePicked(proposal: Proposal, picked: ReadonlySet<string>): Proposal {
  return mapOperations(proposal, (operation) => ({ ...operation, status: picked.has(operation.id) ? 'approved' : 'skipped' }));
}

export function findOperation(proposal: Proposal, operationId: string): OperationState | undefined {
  return proposal.operations.find((operation) => operation.id === operationId);
}

/** Replaces one operation's state. */
export function setOperation(proposal: Proposal, next: OperationState): Proposal {
  return mapOperations(proposal, (operation) => (operation.id === next.id ? next : operation));
}

/** An operation that still has to run, or is running. */
function isOpen(operation: OperationState): boolean {
  return operation.status === 'approved' || operation.status === 'running';
}

/** Nothing is left to run or running, and the decision has been made. */
export function isSettled(proposal: Proposal): boolean {
  return isDecided(proposal) && !proposal.operations.some(isOpen);
}

type Outcome = Readonly<{ operation: string, status: OperationStatus, error: string | null }>;

/** The `function_call_output` item with the same `call_id` as its call: what happened to each operation. */
export function toOutput(proposal: Proposal, id: string): FunctionCallOutputItem {
  const outcomes: Outcome[] = proposal.operations.map((operation) => ({
    operation: operation.id,
    status: operation.status,
    error: operation.error,
  }));
  return { type: 'function_call_output', id, call_id: proposal.callId, output: JSON.stringify({ outcomes }) };
}

export const OPERATION_STATUS_LABELS: Readonly<Record<OperationStatus, string>> = {
  pending: 'Waiting for a decision',
  skipped: 'Skipped',
  rejected: 'Rejected',
  approved: 'Approved, not run yet',
  running: 'Running',
  done: 'Done',
  failed: 'Failed',
};
