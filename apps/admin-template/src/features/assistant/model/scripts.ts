type Topic = 'overview' | 'billing' | 'people' | 'changes';

const SCRIPT_IDS = [
  'attention',
  'past-due',
  'mrr-by-plan',
  'open-invoices',
  'pending-invitations',
  'suspend-top-mrr',
  'cancel-suspended',
  'suspend-past-due',
  'move-legacy',
  'disable-invitations',
] as const;
export type ScriptId = (typeof SCRIPT_IDS)[number];

export type Script = Readonly<{
  id: ScriptId
  /** The text of the suggestion, and the message the admin sends by pressing it. */
  label: string
  topic: Topic
  /** Suggested after this script's answer. */
  related: readonly ScriptId[]
}>;

const SCRIPTS: readonly Script[] = [
  { id: 'attention', label: 'What needs my attention today?', topic: 'overview', related: ['past-due', 'pending-invitations'] },
  { id: 'past-due', label: 'Which subscriptions are past due?', topic: 'billing', related: ['open-invoices', 'mrr-by-plan'] },
  { id: 'mrr-by-plan', label: 'Show MRR by plan', topic: 'billing', related: ['past-due', 'open-invoices'] },
  { id: 'open-invoices', label: 'List open invoices', topic: 'billing', related: ['past-due', 'mrr-by-plan'] },
  { id: 'pending-invitations', label: 'Who has not accepted their invitation?', topic: 'people', related: ['attention', 'past-due'] },
  { id: 'suspend-top-mrr', label: 'Suspend the past-due organization with the highest MRR', topic: 'changes', related: ['cancel-suspended', 'attention'] },
  { id: 'cancel-suspended', label: 'Cancel the subscription of a suspended organization', topic: 'changes', related: ['suspend-top-mrr', 'mrr-by-plan'] },
  { id: 'suspend-past-due', label: 'Suspend organizations that are past due', topic: 'changes', related: ['move-legacy', 'past-due'] },
  { id: 'move-legacy', label: 'Move Legacy subscribers to a current plan', topic: 'changes', related: ['suspend-past-due', 'mrr-by-plan'] },
  { id: 'disable-invitations', label: 'Disable pending invitations', topic: 'changes', related: ['pending-invitations', 'attention'] },
];

export function isScriptId(value: unknown): value is ScriptId {
  return SCRIPT_IDS.some((id) => id === value);
}

export function findScript(id: ScriptId): Script {
  const found = SCRIPTS.find((script) => script.id === id);
  if (found === undefined) {
    throw new Error(`Script ${id} is not in the catalog.`);
  }
  return found;
}

/** The suggestions after an answer: the script's related ones, or every script after the general reply. */
export function suggestScripts(scriptId: ScriptId | null): readonly Script[] {
  if (scriptId !== null) {
    return findScript(scriptId).related.map(findScript);
  }
  // The catalog lists the scripts topic by topic.
  return SCRIPTS;
}

export type ScriptGroup = Readonly<{ topic: Topic, label: string, scripts: readonly Script[] }>;

const TOPIC_LABELS: Readonly<Record<Topic, string>> = {
  overview: 'Overview',
  billing: 'Billing',
  people: 'People',
  changes: 'Changes you approve first',
};

/** The scripts split by topic, in the order the topics first appear. */
export function groupScriptsByTopic(scripts: readonly Script[]): readonly ScriptGroup[] {
  const groups: { topic: Topic, label: string, scripts: Script[] }[] = [];
  for (const script of scripts) {
    const group = groups.find((candidate) => candidate.topic === script.topic);
    if (group === undefined) {
      groups.push({ topic: script.topic, label: TOPIC_LABELS[script.topic], scripts: [script] });
    } else {
      group.scripts.push(script);
    }
  }
  return groups;
}

export const GENERAL_REPLY = 'This is a demo: I only answer the suggestions below, so I cannot read what you type. '
  + 'Press one to see how an answer looks.';
