import type { ToolName } from './responses';

type ToolLabel = Readonly<{ running: string, done: string }>;

/** The line of a step: while the lookup runs, and once it is done. */
export const TOOL_LABELS: Readonly<Record<ToolName, ToolLabel>> = {
  get_attention_summary: { running: 'Counting what needs attention', done: 'Counted what needs attention' },
  list_attention_organizations: { running: 'Listing organizations to look at', done: 'Listed organizations to look at' },
  list_past_due_subscriptions: { running: 'Reading past-due subscriptions', done: 'Read past-due subscriptions' },
  get_mrr_by_plan: { running: 'Adding up MRR by plan', done: 'Added up MRR by plan' },
  list_open_invoices: { running: 'Reading open invoices', done: 'Read open invoices' },
  list_pending_invitations: { running: 'Reading pending invitations', done: 'Read pending invitations' },
  find_suspension_candidate: { running: 'Finding the past-due organization with the highest MRR', done: 'Found the past-due organization with the highest MRR' },
  find_cancellation_candidate: { running: 'Finding a suspended organization to cancel', done: 'Found a suspended organization to cancel' },
  find_past_due_organizations: { running: 'Finding active organizations that are past due', done: 'Found active organizations that are past due' },
  find_legacy_subscribers: { running: 'Finding subscribers on the Legacy plan', done: 'Found subscribers on the Legacy plan' },
  find_pending_invitations: { running: 'Finding invitations that are still pending', done: 'Found invitations that are still pending' },
};
