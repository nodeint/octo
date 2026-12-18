import type { SwatchTone } from '@workspace/ds';

import { computeMrr, type Subscription } from '../../billing/model/subscription';
import type { Organization } from '../../organizations/model/organization';
import type { Plan } from '../../plans/model/plan';

export const TOP_ORGANIZATION_LIMIT = 5;

export type TopOrganization = Readonly<{
  orgId: string
  name: string
  color: SwatchTone
  planName: string
  /** Cents. Always above zero. */
  mrr: number
}>;

/** The organizations with the most MRR, ties by name. One without MRR is left out, so there can be fewer than 5. */
export function rankTopOrganizations(
  organizations: readonly Organization[],
  subscriptions: readonly Subscription[],
  plans: readonly Plan[],
): readonly TopOrganization[] {
  const findPlan = (planId: string): Plan | undefined => plans.find((plan) => plan.id === planId);
  const ranked: TopOrganization[] = [];
  for (const organization of organizations) {
    const subscription = subscriptions.find((candidate) => candidate.orgId === organization.id);
    const plan = subscription === undefined ? undefined : findPlan(subscription.planId);
    const mrr = subscription === undefined ? 0 : computeMrr([subscription], findPlan);
    if (plan !== undefined && mrr > 0) {
      const { id: orgId, name, color } = organization;
      ranked.push({ orgId, name, color, planName: plan.name, mrr });
    }
  }
  return ranked
    .sort((a, b) => b.mrr - a.mrr || a.name.localeCompare(b.name))
    .slice(0, TOP_ORGANIZATION_LIMIT);
}
