import type { ActionResult } from '../../../lib/action';
import type { OrganizationField } from './organization';

const ORGANIZATION_INTENTS = ['create', 'update', 'set-status'] as const;
export type OrganizationIntent = (typeof ORGANIZATION_INTENTS)[number];

export function isOrganizationIntent(value: unknown): value is OrganizationIntent {
  return ORGANIZATION_INTENTS.some((intent) => intent === value);
}

/** What the route action returns to the page. */
export type OrganizationActionResult = ActionResult<OrganizationIntent, OrganizationField>;
