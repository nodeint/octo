import type { ActionResult } from '../../../lib/action';

const BILLING_INTENTS = ['change-plan', 'cancel'] as const;
export type BillingIntent = (typeof BILLING_INTENTS)[number];

export function isBillingIntent(value: unknown): value is BillingIntent {
  return BILLING_INTENTS.some((intent) => intent === value);
}

/** The inputs of the change-plan form. */
export type BillingField = 'planId' | 'interval';

/** What the route action returns to the page. */
export type BillingActionResult = ActionResult<BillingIntent, BillingField>;
