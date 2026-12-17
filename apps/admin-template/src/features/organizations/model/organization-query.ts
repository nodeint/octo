import { type ListPage, paginate, parsePaging, parseSort, serializePaging, type Sort } from '../../../lib/list-query';
import { isOrganizationStatus, type Organization, type OrganizationStatus } from './organization';

const ORGANIZATION_SORT_FIELDS = ['name', 'created'] as const;
export type OrganizationSortField = (typeof ORGANIZATION_SORT_FIELDS)[number];
type OrganizationSort = Sort<OrganizationSortField>;

export type OrganizationQuery = Readonly<{
  search: string
  status: OrganizationStatus | null
  sort: OrganizationSort
  page: number
  pageSize: number
}>;

const DEFAULT_SORT: OrganizationSort = { field: 'created', direction: 'desc' };

/** Turns URL search params into a query. Unknown or malformed values fall back to defaults. */
export function parseOrganizationQuery(params: URLSearchParams): OrganizationQuery {
  const status = params.get('status');
  return {
    search: params.get('q')?.trim() ?? '',
    status: isOrganizationStatus(status) ? status : null,
    sort: parseSort(params.get('sort'), ORGANIZATION_SORT_FIELDS, DEFAULT_SORT),
    ...parsePaging(params),
  };
}

/** The inverse of {@link parseOrganizationQuery}: values equal to the default are left out of the URL. */
export function serializeOrganizationQuery(query: OrganizationQuery): URLSearchParams {
  const params = new URLSearchParams();
  if (query.search !== '') {
    params.set('q', query.search);
  }
  if (query.status !== null) {
    params.set('status', query.status);
  }
  for (const [key, value] of serializePaging(query, DEFAULT_SORT)) {
    params.set(key, value);
  }
  return params;
}

export function hasActiveFilters(query: OrganizationQuery): boolean {
  return query.search !== '' || query.status !== null;
}

/** AC2: the search covers the name, the slug and the owner. */
function matchesSearch(organization: Organization, search: string): boolean {
  const needle = search.toLowerCase();
  return [organization.name, organization.slug, organization.ownerEmail]
    .some((text) => text.toLowerCase().includes(needle));
}

function compareOrganizations(sort: OrganizationSort): (left: Organization, right: Organization) => number {
  const sign = sort.direction === 'asc' ? 1 : -1;
  return (left, right) => (
    sort.field === 'name'
      ? sign * left.name.localeCompare(right.name)
      : sign * (Date.parse(left.createdAt) - Date.parse(right.createdAt))
  );
}

export type OrganizationPage = ListPage<Organization>;

/** Filters, sorts and slices `organizations` for one page. A page past the end shows the last page. */
export function queryOrganizations(organizations: readonly Organization[], query: OrganizationQuery): OrganizationPage {
  const matching = organizations
    .filter((organization) => query.status === null || organization.status === query.status)
    .filter((organization) => query.search === '' || matchesSearch(organization, query.search))
    .sort(compareOrganizations(query.sort));
  return paginate(matching, query.page, query.pageSize);
}

export type OrganizationCounts = Readonly<Record<OrganizationStatus | 'all', number>>;

export function countOrganizations(organizations: readonly Organization[]): OrganizationCounts {
  const counts = { all: organizations.length, active: 0, suspended: 0 };
  for (const organization of organizations) {
    counts[organization.status] += 1;
  }
  return counts;
}
