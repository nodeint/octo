import { getMockStore } from '../../../lib/mock-store.server';
import type { Subscription } from '../../billing/model/subscription';
import { createSeedSubscriptions } from '../../billing/server/subscription-seed';
import type { Organization } from '../../organizations/model/organization';
import { createSeedOrganizations } from '../../organizations/server/organization-seed';
import { type ActivityEvent, type ActivityKind, fitsKind } from '../model/activity';

type Store = { events: ActivityEvent[] };

declare module '../../../lib/mock-store.server' {
  interface MockStores {
    dashboardActivity: Store
  }
}

const MS_PER_MINUTE = 60_000;

type Sample = Readonly<{
  kind: ActivityKind
  /** Which of the seed organizations that fit this kind: 0 is the first. */
  nth: number
  minutesAgo: number
}>;

/** Eight events, newest first, none for the same organization. */
const SAMPLES: readonly Sample[] = [
  { kind: 'payment_failed', nth: 0, minutesAgo: 12 },
  { kind: 'trial_started', nth: 0, minutesAgo: 47 },
  { kind: 'plan_changed', nth: 0, minutesAgo: 190 },
  { kind: 'subscription_started', nth: 1, minutesAgo: 400 },
  { kind: 'organization_suspended', nth: 0, minutesAgo: 1500 },
  { kind: 'payment_failed', nth: 1, minutesAgo: 2900 },
  { kind: 'subscription_canceled', nth: 0, minutesAgo: 4300 },
  { kind: 'trial_started', nth: 2, minutesAgo: 6000 },
];

type SeedRecords = Readonly<{
  organizations: readonly Organization[]
  byOrg: ReadonlyMap<string, Subscription>
}>;

function pickOrganization({ kind, nth }: Sample, { organizations, byOrg }: SeedRecords): Organization {
  const organization = organizations.filter((candidate) => fitsKind(kind, candidate, byOrg.get(candidate.id))).at(nth);
  if (organization === undefined) {
    throw new Error(`The seed has no organization number ${nth + 1} for the sample event "${kind}".`);
  }
  return organization;
}

/** Events that fit the seed records, with times fixed from `now`. */
function createSeedEvents(now: number): ActivityEvent[] {
  const records: SeedRecords = {
    organizations: createSeedOrganizations(now),
    byOrg: new Map(createSeedSubscriptions(now).map((subscription) => [subscription.orgId, subscription])),
  };
  return SAMPLES.map((sample, index) => ({
    id: `evt-${index + 1}`,
    kind: sample.kind,
    orgId: pickOrganization(sample, records).id,
    occurredAt: new Date(now - sample.minutesAgo * MS_PER_MINUTE).toISOString(),
  }));
}

/** The sample events. Their times are set on first use and never move; actions in the app add none. */
export function listActivityEvents(): readonly ActivityEvent[] {
  return getMockStore('dashboardActivity', () => ({ events: createSeedEvents(Date.now()) })).events;
}
