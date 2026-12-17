import { SEED_ORGANIZATION_COUNT, toOrganizationId } from '../../billing/server/subscription-seed';
import type { Member, MemberRole, Organization, OrganizationStatus } from '../model/organization';

const MS_PER_DAY = 86_400_000;
const CREATED_SPACING_DAYS = 9;
const MIN_MEMBERS = 2;
const MEMBER_SPREAD = 11;
const MEMBER_STRIDE = 7;
const SUSPENDED_EVERY = 9;
const ADMIN_COUNT = 2;
const LAST_NAME_STRIDE = 3;

/** Leaves out the reds and yellows, which read as a status, and the grays, which read as no color. */
const COLOR_CYCLE: readonly Organization['color'][] = [
  'blue', 'plum', 'jade', 'violet', 'cyan', 'pink', 'indigo', 'grass', 'purple', 'iris',
];

/** The avatar hue of the organization with this 1-based number. */
export function toOrganizationColor(number: number): Organization['color'] {
  return COLOR_CYCLE[(number - 1) % COLOR_CYCLE.length];
}

const ADJECTIVES = ['Acme', 'Bright', 'Cedar', 'Delta', 'Ember', 'Fjord', 'Granite', 'Harbor'] as const;
const NOUNS = ['Labs', 'Works', 'Systems', 'Studio', 'Group'] as const;
const FIRST_NAMES = ['An', 'Binh', 'Chi', 'Dung', 'Giang', 'Hanh', 'Khoa', 'Lan', 'Minh', 'Nam', 'Oanh', 'Phuc'] as const;
const LAST_NAMES = ['Nguyen', 'Tran', 'Le', 'Pham', 'Hoang', 'Vu', 'Dang'] as const;

/** The number of members the organization at `index` has, 2 to 12. */
function toMemberCount(index: number): number {
  return MIN_MEMBERS + ((index * MEMBER_STRIDE) % MEMBER_SPREAD);
}

/** The owner first, then two admins, then members. */
function toMemberRole(position: number): MemberRole {
  if (position === 0) {
    return 'owner';
  }
  return position <= ADMIN_COUNT ? 'admin' : 'member';
}

function createMembers(index: number, organization: Pick<Organization, 'slug' | 'ownerEmail' | 'createdAt'>): Member[] {
  const { slug, ownerEmail, createdAt } = organization;
  return Array.from({ length: toMemberCount(index) }, (_, position) => {
    const first = FIRST_NAMES[(index + position) % FIRST_NAMES.length];
    const last = LAST_NAMES[(index * LAST_NAME_STRIDE + position) % LAST_NAMES.length];
    return {
      id: `${toOrganizationId(index + 1)}-member-${position + 1}`,
      name: `${first} ${last}`,
      email: position === 0 ? ownerEmail : `${first}.${last}${position}@${slug}.test`.toLowerCase(),
      role: toMemberRole(position),
      joinedAt: new Date(Date.parse(createdAt) + position * MS_PER_DAY).toISOString(),
    };
  });
}

/** A fixed list, so every run of the demo shows the same organizations. `now` anchors the creation dates. */
export function createSeedOrganizations(now: number): Organization[] {
  return Array.from({ length: SEED_ORGANIZATION_COUNT }, (_, index) => {
    const adjective = ADJECTIVES[index % ADJECTIVES.length];
    const noun = NOUNS[Math.floor(index / ADJECTIVES.length) % NOUNS.length];
    const name = `${adjective} ${noun}`;
    const slug = name.toLowerCase().replaceAll(' ', '-');
    const ownerEmail = `owner@${slug}.test`;
    const ageDays = (SEED_ORGANIZATION_COUNT - index) * CREATED_SPACING_DAYS;
    const createdAt = new Date(now - ageDays * MS_PER_DAY).toISOString();
    const status: OrganizationStatus = (index + 1) % SUSPENDED_EVERY === 0 ? 'suspended' : 'active';
    return {
      id: toOrganizationId(index + 1),
      name,
      slug,
      ownerEmail,
      status,
      color: toOrganizationColor(index + 1),
      members: createMembers(index, { slug, ownerEmail, createdAt }),
      createdAt,
    };
  });
}
