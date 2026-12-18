import type { SwatchTone } from '@workspace/ds';

import type { Subscription } from '../../billing/model/subscription';
import type { Organization } from '../../organizations/model/organization';

export const ACTIVITY_LIMIT = 8;

export type ActivityKind =
  | 'payment_failed'
  | 'trial_started'
  | 'plan_changed'
  | 'subscription_started'
  | 'subscription_canceled'
  | 'organization_suspended';

/** A sample event. It stores the organization's id, not its name, so the name is always the current one. */
export type ActivityEvent = Readonly<{
  id: string
  kind: ActivityKind
  orgId: string
  /** An ISO time, set once when the sample is made. */
  occurredAt: string
}>;

export type ActivityItem = ActivityEvent & Readonly<{ orgName: string, orgColor: SwatchTone }>;

/** Whether an event of this kind is believable in this state, such as a failed payment only when past due. */
export function fitsKind(
  kind: ActivityKind,
  organization: Organization,
  subscription: Subscription | undefined,
): boolean {
  switch (kind) {
    case 'payment_failed': {
      return subscription?.status === 'past_due';
    }
    case 'trial_started': {
      return subscription?.status === 'trialing';
    }
    case 'plan_changed':
    case 'subscription_started': {
      return subscription?.status === 'active';
    }
    case 'subscription_canceled': {
      return subscription?.status === 'canceled';
    }
    case 'organization_suspended': {
      return organization.status === 'suspended';
    }
  }
}

const UNKNOWN_ORGANIZATION: Readonly<Pick<Organization, 'name' | 'color'>> = {
  name: 'Unknown organization',
  color: 'gray',
};

/** The newest events first, each with the organization's current name and color. */
export function toActivityItems(
  events: readonly ActivityEvent[],
  organizations: readonly Organization[],
  limit: number = ACTIVITY_LIMIT,
): readonly ActivityItem[] {
  const byId = new Map(organizations.map((organization) => [organization.id, organization]));
  return events
    .slice()
    .sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt) || a.id.localeCompare(b.id))
    .slice(0, limit)
    .map((event) => {
      const { name: orgName, color: orgColor } = byId.get(event.orgId) ?? UNKNOWN_ORGANIZATION;
      return { ...event, orgName, orgColor };
    });
}
