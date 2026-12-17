import type { ActionResult } from '../../../lib/action';
import type { PlanDraftField } from './plan';

const PLAN_INTENTS = ['create', 'update', 'archive', 'unarchive'] as const;
export type PlanIntent = (typeof PLAN_INTENTS)[number];

export function isPlanIntent(value: unknown): value is PlanIntent {
  return PLAN_INTENTS.some((intent) => intent === value);
}

/** What the route action returns to the page. */
export type PlanActionResult = ActionResult<PlanIntent, PlanDraftField>;
