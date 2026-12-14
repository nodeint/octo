import { isUserRole, isUserStatus, type User, type UserRole, type UserStatus } from './user';

const USER_SORT_FIELDS = ['name', 'lastActive', 'created'] as const;
export type UserSortField = (typeof USER_SORT_FIELDS)[number];
export type SortDirection = 'asc' | 'desc';

type UserSort = Readonly<{ field: UserSortField, direction: SortDirection }>;

export type UserQuery = Readonly<{
  search: string
  role: UserRole | null
  status: UserStatus | null
  sort: UserSort
  /** 1-based. */
  page: number
  pageSize: number
}>;

const SMALL_PAGE_SIZE = 10;
const MEDIUM_PAGE_SIZE = 25;
const LARGE_PAGE_SIZE = 50;

export const PAGE_SIZE_OPTIONS = [SMALL_PAGE_SIZE, MEDIUM_PAGE_SIZE, LARGE_PAGE_SIZE] as const;
const DEFAULT_SORT: UserSort = { field: 'created', direction: 'desc' };

const [DEFAULT_PAGE_SIZE] = PAGE_SIZE_OPTIONS;

function isSortField(value: string): value is UserSortField {
  return USER_SORT_FIELDS.some((field) => field === value);
}

function isPageSize(value: number): value is (typeof PAGE_SIZE_OPTIONS)[number] {
  return PAGE_SIZE_OPTIONS.some((option) => option === value);
}

/** Reads `sort` as `field` (ascending) or `-field` (descending); anything else is the default sort. */
function parseSort(value: string | null): UserSort {
  if (value === null) {
    return DEFAULT_SORT;
  }
  const direction: SortDirection = value.startsWith('-') ? 'desc' : 'asc';
  const field = value.replace(/^-/u, '');
  return isSortField(field) ? { field, direction } : DEFAULT_SORT;
}

function parsePositiveInteger(value: string | null, fallback: number): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

/** Turns URL search params into a query. Unknown or malformed values fall back to defaults. */
export function parseUserQuery(params: URLSearchParams): UserQuery {
  const role = params.get('role');
  const status = params.get('status');
  const pageSize = parsePositiveInteger(params.get('pageSize'), DEFAULT_PAGE_SIZE);
  return {
    search: params.get('q')?.trim() ?? '',
    role: isUserRole(role) ? role : null,
    status: isUserStatus(status) ? status : null,
    sort: parseSort(params.get('sort')),
    page: parsePositiveInteger(params.get('page'), 1),
    pageSize: isPageSize(pageSize) ? pageSize : DEFAULT_PAGE_SIZE,
  };
}

/** The inverse of {@link parseUserQuery}: values equal to the default are left out of the URL. */
export function serializeUserQuery(query: UserQuery): URLSearchParams {
  const params = new URLSearchParams();
  if (query.search !== '') {
    params.set('q', query.search);
  }
  if (query.role !== null) {
    params.set('role', query.role);
  }
  if (query.status !== null) {
    params.set('status', query.status);
  }
  if (query.sort.field !== DEFAULT_SORT.field || query.sort.direction !== DEFAULT_SORT.direction) {
    params.set('sort', `${query.sort.direction === 'desc' ? '-' : ''}${query.sort.field}`);
  }
  if (query.page !== 1) {
    params.set('page', String(query.page));
  }
  if (query.pageSize !== DEFAULT_PAGE_SIZE) {
    params.set('pageSize', String(query.pageSize));
  }
  return params;
}

export function hasActiveFilters(query: UserQuery): boolean {
  return query.search !== '' || query.role !== null || query.status !== null;
}

function matchesSearch(user: User, search: string): boolean {
  const needle = search.toLowerCase();
  return user.name.toLowerCase().includes(needle) || user.email.toLowerCase().includes(needle);
}

/** Never-signed-in users sort as the oldest activity. */
function lastActiveTime(user: User): number {
  return user.lastActiveAt === null ? 0 : Date.parse(user.lastActiveAt);
}

function compareUsers(sort: UserSort): (left: User, right: User) => number {
  const sign = sort.direction === 'asc' ? 1 : -1;
  return (left, right) => {
    switch (sort.field) {
      case 'name': {
        return sign * left.name.localeCompare(right.name);
      }
      case 'lastActive': {
        return sign * (lastActiveTime(left) - lastActiveTime(right));
      }
      case 'created': {
        return sign * (Date.parse(left.createdAt) - Date.parse(right.createdAt));
      }
      default: {
        const unreachable: never = sort.field;
        return unreachable;
      }
    }
  };
}

export type UserPage = Readonly<{
  rows: readonly User[]
  /** Users matching the filters, across all pages. */
  total: number
  /** The page actually shown: the requested page, clamped into range. */
  page: number
  pageCount: number
}>;

/** Filters, sorts and slices `users` for one page. A page past the end shows the last page. */
export function queryUsers(users: readonly User[], query: UserQuery): UserPage {
  const matching = users
    .filter((user) => query.role === null || user.role === query.role)
    .filter((user) => query.status === null || user.status === query.status)
    .filter((user) => query.search === '' || matchesSearch(user, query.search))
    .sort(compareUsers(query.sort));
  const pageCount = Math.max(1, Math.ceil(matching.length / query.pageSize));
  const page = Math.min(query.page, pageCount);
  const start = (page - 1) * query.pageSize;
  return { rows: matching.slice(start, start + query.pageSize), total: matching.length, page, pageCount };
}

export type UserCounts = Readonly<Record<UserStatus | 'all', number>>;

export function countUsers(users: readonly User[]): UserCounts {
  const counts = { all: users.length, active: 0, invited: 0, disabled: 0 };
  for (const user of users) {
    counts[user.status] += 1;
  }
  return counts;
}
