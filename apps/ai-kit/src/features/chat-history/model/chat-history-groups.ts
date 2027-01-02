export type ChatHistoryItem = {
  id: string;
  title: string;
};

export type ChatHistoryGroup = {
  id: string;
  label: string;
  /** Pinned chats carry a bookmark mark in the list. */
  pinned?: boolean;
  items: readonly ChatHistoryItem[];
};

/** Placeholder chats until the app stores conversations. The groups are listed in the order they show. */
export const CHAT_HISTORY_GROUPS: readonly ChatHistoryGroup[] = [
  {
    id: 'pinned',
    label: 'Pinned',
    pinned: true,
    items: [
      { id: 'brand-voice', title: 'Brand voice guidelines' },
      { id: 'weekly-metrics', title: 'Weekly metrics digest' },
    ],
  },
  {
    id: 'today',
    label: 'Today',
    items: [
      { id: 'q4-revenue', title: 'Q4 revenue by region' },
      { id: 'launch-email', title: 'Launch email sequence' },
      { id: 'billing-webhooks', title: 'Refactor billing webhooks' },
      { id: 'glass-cube', title: 'Glass cube studies' },
    ],
  },
  {
    id: 'yesterday',
    label: 'Yesterday',
    items: [
      { id: 'tokyo-trip', title: 'Tokyo trip itinerary' },
      { id: 'offsite-agenda', title: 'Offsite agenda, draft 2' },
      { id: 'interview-notes', title: 'Interview notes synthesis' },
    ],
  },
  {
    id: 'previous-7-days',
    label: 'Previous 7 days',
    items: [
      { id: 'pricing-teardown', title: 'Pricing page teardown' },
      { id: 'churn-survey', title: 'Churn survey themes' },
      { id: 'onboarding-copy', title: 'Onboarding copy pass' },
      { id: 'cohort-retention', title: 'SQL: cohort retention' },
    ],
  },
];
