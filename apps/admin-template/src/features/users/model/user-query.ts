import { type ListPage, paginate, parsePaging, parseSort, serializePaging,type Sort } from '../../../lib/list-query';
import { isUserRole, isUserStatus, type User, type UserRole, type UserStatus } from './user';

const USER_SORT_FIELDS = ['name', 'lastActive', 'created'] as const;
export type UserSortField = (typeof USER_SORT_FIELDS)[number];
type UserSort = Sort<UserSortField>;

export type UserQuery = Readonly<{
  search: string
  role: UserRole | null
  status: UserStatus | null
  sort: UserSort
  page: number
  pageSize: number
}>;

const DEFAULT_SORT: UserSort = { field: 'created', direction: 'desc' };

/** Turns URL search params into a query. Unknown or malformed values fall back to defaults. */
export function parseUserQuery(params: URLSearchParams): UserQuery {
  const role = params.get('role');
  const status = params.get('status');
  return {
    search: params.get('q')?.trim() ?? '',
    role: isUserRole(role) ? role : null,
    status: isUserStatus(status) ? status : null,
    sort: parseSort(params.get('sort'), USER_SORT_FIELDS, DEFAULT_SORT),
    ...parsePaging(params),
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
  for (const [key, value] of serializePaging(query, DEFAULT_SORT)) {
    params.set(key, value);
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

export type UserPage = ListPage<User>;

/** Filters, sorts and slices `users` for one page. A page past the end shows the last page. */
export function queryUsers(users: readonly User[], query: UserQuery): UserPage {
  const matching = users
    .filter((user) => query.role === null || user.role === query.role)
    .filter((user) => query.status === null || user.status === query.status)
    .filter((user) => query.search === '' || matchesSearch(user, query.search))
    .sort(compareUsers(query.sort));
  return paginate(matching, query.page, query.pageSize);
}

export type UserCounts = Readonly<Record<UserStatus | 'all', number>>;

export function countUsers(users: readonly User[]): UserCounts {
  const counts = { all: users.length, active: 0, invited: 0, disabled: 0 };
  for (const user of users) {
    counts[user.status] += 1;
  }
  return counts;
}
