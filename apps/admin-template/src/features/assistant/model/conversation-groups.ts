import type { ConversationSummary } from './conversation';

const MS_PER_DAY = 86_400_000;

/**
 * The age buckets, newest first. An age is measured in whole days back from `now`, not in calendar days, so the
 * server and the browser group the same conversation the same way whatever their time zones.
 */
const BUCKETS = [
  { id: 'today', label: 'Today', belowDays: 1 },
  { id: 'yesterday', label: 'Yesterday', belowDays: 2 },
  { id: 'previous-7-days', label: 'Previous 7 days', belowDays: 7 },
  { id: 'previous-30-days', label: 'Previous 30 days', belowDays: 30 },
  { id: 'older', label: 'Older', belowDays: Infinity },
] as const;

export type ConversationGroup = Readonly<{
  id: (typeof BUCKETS)[number]['id']
  label: string
  conversations: readonly ConversationSummary[]
}>;

/** Splits conversations into age groups, keeping their order and leaving out empty groups. */
export function groupConversations(
  conversations: readonly ConversationSummary[],
  now: number,
): readonly ConversationGroup[] {
  const groups = BUCKETS.map(({ id, label }) => ({ id, label, conversations: [] as ConversationSummary[] }));
  for (const conversation of conversations) {
    const ageDays = Math.max(0, now - Date.parse(conversation.updatedAt)) / MS_PER_DAY;
    const index = BUCKETS.findIndex((bucket) => ageDays < bucket.belowDays);
    groups[index]?.conversations.push(conversation);
  }
  return groups.filter((group) => group.conversations.length > 0);
}
