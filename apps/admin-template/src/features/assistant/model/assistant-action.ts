import type { ActionResult } from '../../../lib/action';

export const ASSISTANT_ACTIONS_PATH = '/admin/assistant/actions';

const INTENTS = ['approve', 'reject', 'run-operation', 'rename', 'delete'] as const;
export type AssistantIntent = (typeof INTENTS)[number];

export function isAssistantIntent(value: unknown): value is AssistantIntent {
  return INTENTS.some((intent) => intent === value);
}

export type AssistantActionResult = ActionResult<AssistantIntent, never>;
