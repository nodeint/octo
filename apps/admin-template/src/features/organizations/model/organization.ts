import type { SwatchTone } from '@workspace/ds';

import type { SubscriptionStatus } from '../../billing/model/subscription';

export const ORGANIZATION_STATUSES = ['active', 'suspended'] as const;
export type OrganizationStatus = (typeof ORGANIZATION_STATUSES)[number];

export const ORGANIZATION_STATUS_LABELS: Readonly<Record<OrganizationStatus, string>> = {
  active: 'Active',
  suspended: 'Suspended',
};

export function isOrganizationStatus(value: unknown): value is OrganizationStatus {
  return ORGANIZATION_STATUSES.some((status) => status === value);
}

export type MemberRole = 'owner' | 'admin' | 'member';

/** A person in an organization. Members belong to the organization and are not operator users (D5). */
export type Member = Readonly<{
  id: string
  name: string
  email: string
  role: MemberRole
  joinedAt: string
}>;

/** A tenant of the platform. */
export type Organization = Readonly<{
  id: string
  name: string
  /** Lowercase letters, digits and hyphens; unique. */
  slug: string
  ownerEmail: string
  status: OrganizationStatus
  color: SwatchTone
  members: readonly Member[]
  createdAt: string
}>;

/** The fields an operator sets; the rest of an organization is set by the store. */
export type OrganizationDraft = Readonly<Pick<Organization, 'name' | 'slug' | 'ownerEmail'>>;

/** The draft fields, plus the plan an organization starts on. */
export type OrganizationField = keyof OrganizationDraft | 'planId';

/** An organization as the list shows it, with what the loader joins from billing and plans. */
export type OrganizationRow = Organization & Readonly<{
  planName: string
  subscriptionStatus: SubscriptionStatus
  memberCount: number
}>;

const INITIALS_LENGTH = 2;

/** The first letters of the first two words of a name, in capitals: "Acme Labs" gives "AL". */
export function toInitials(name: string): string {
  return name.split(/\s+/u).map((part) => part.charAt(0)).join('').slice(0, INITIALS_LENGTH).toUpperCase();
}
