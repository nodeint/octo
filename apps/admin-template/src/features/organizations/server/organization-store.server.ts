import { CHANGED_SINCE_PROPOSED, RuleError } from '../../../lib/action';
import { getMockStore, simulateLatency } from '../../../lib/mock-store.server';
import { SEED_ORGANIZATION_COUNT, toOrganizationId } from '../../billing/server/subscription-seed';
import { commitSubscription, prepareSubscription } from '../../billing/server/subscription-store.server';
import type { Organization, OrganizationStatus } from '../model/organization';
import {
  countOrganizations,
  type OrganizationCounts,
  type OrganizationPage,
  type OrganizationQuery,
  queryOrganizations,
} from '../model/organization-query';
import { type OrganizationInput, validateOrganizationInput } from '../model/organization-rules';
import { createSeedOrganizations, toOrganizationColor } from './organization-seed';

type Store = { organizations: Organization[], nextNumber: number };

declare module '../../../lib/mock-store.server' {
  interface MockStores {
    organizations: Store
  }
}

function getStore(): Store {
  return getMockStore('organizations', () => ({
    organizations: createSeedOrganizations(Date.now()),
    nextNumber: SEED_ORGANIZATION_COUNT + 1,
  }));
}

function requireOrganization(id: string): Organization {
  const found = getStore().organizations.find((organization) => organization.id === id);
  if (found === undefined) {
    throw new RuleError(`Organization ${id} no longer exists.`);
  }
  return found;
}

function checkInput(input: OrganizationInput, editingId?: string): { name: string, slug: string, ownerEmail: string } {
  const { draft, errors } = validateOrganizationInput(input, getStore().organizations, editingId);
  if (draft === null) {
    throw new RuleError('Check the highlighted fields.', errors);
  }
  return draft;
}

/** The organization with this id, or `undefined`. Reads without waiting, for code that is already part of a request. */
export function findOrganization(id: string): Organization | undefined {
  return getStore().organizations.find((organization) => organization.id === id);
}

/** Every organization. Reads without waiting, like `listAllPlans`. */
export function listAllOrganizations(): readonly Organization[] {
  return getStore().organizations;
}

/** Every organization's name by id: the lookup billing's queries take instead of reading organizations (D6). */
export function listOrganizationNames(): ReadonlyMap<string, string> {
  return new Map(getStore().organizations.map((organization) => [organization.id, organization.name]));
}

export async function listOrganizations(
  query: OrganizationQuery,
): Promise<{ page: OrganizationPage, counts: OrganizationCounts }> {
  await simulateLatency();
  const { organizations } = getStore();
  return { page: queryOrganizations(organizations, query), counts: countOrganizations(organizations) };
}

/**
 * Creates an organization and its trial subscription. Everything is validated before anything is written, then both
 * are inserted with no `await` between them, so the store never keeps an organization without a subscription (D6).
 */
export async function createOrganization(input: OrganizationInput): Promise<Organization> {
  await simulateLatency();
  const store = getStore();
  const draft = checkInput(input);
  const id = toOrganizationId(store.nextNumber);
  const subscription = prepareSubscription(id, input.planId, 'month');
  const createdAt = new Date().toISOString();
  const organization: Organization = {
    id,
    ...draft,
    status: 'active',
    color: toOrganizationColor(store.nextNumber),
    members: [{ id: `${id}-member-1`, name: draft.ownerEmail.split('@')[0], email: draft.ownerEmail, role: 'owner', joinedAt: createdAt }],
    createdAt,
  };
  store.organizations.unshift(organization);
  try {
    commitSubscription(subscription);
  } catch (error) {
    store.organizations.shift();
    throw error;
  }
  store.nextNumber += 1;
  return organization;
}

export async function updateOrganization(id: string, input: OrganizationInput): Promise<Organization> {
  await simulateLatency();
  const store = getStore();
  const current = requireOrganization(id);
  const updated: Organization = { ...current, ...checkInput(input, id) };
  store.organizations = store.organizations.map((organization) => (organization.id === id ? updated : organization));
  return updated;
}

/**
 * Sets the status. With `expected`, the write is refused when the status is not that one at the moment of the write,
 * so a change made meanwhile is never overwritten (AC10).
 */
export async function setOrganizationStatus(
  id: string,
  status: OrganizationStatus,
  expected?: OrganizationStatus,
): Promise<Organization> {
  await simulateLatency();
  const store = getStore();
  const current = requireOrganization(id);
  if (expected !== undefined && current.status !== expected) {
    throw new RuleError(CHANGED_SINCE_PROPOSED);
  }
  const updated: Organization = { ...current, status };
  store.organizations = store.organizations.map((organization) => (organization.id === id ? updated : organization));
  return updated;
}
