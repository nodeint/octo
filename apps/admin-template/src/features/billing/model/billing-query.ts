import { type ListPage, paginate, parsePaging, serializePaging, type Sort } from '../../../lib/list-query';
import { type Subscription, SUBSCRIPTION_STATUSES, type SubscriptionStatus } from './subscription';

export type BillingQuery = Readonly<{
  /** Matches the organization name. */
  search: string
  status: SubscriptionStatus | null
  planId: string | null
  page: number
  pageSize: number
}>;

/** The table does not sort by header, so its order is fixed and never reaches the URL. */
const FIXED_SORT: Sort<'fixed'> = { field: 'fixed', direction: 'asc' };

function isSubscriptionStatus(value: string | null): value is SubscriptionStatus {
  return SUBSCRIPTION_STATUSES.some((status) => status === value);
}

/** Turns URL search params into a query. Unknown or malformed values fall back to defaults. */
export function parseBillingQuery(params: URLSearchParams): BillingQuery {
  const status = params.get('status');
  const planId = params.get('plan');
  return {
    search: params.get('q')?.trim() ?? '',
    status: isSubscriptionStatus(status) ? status : null,
    planId: planId === null || planId === '' ? null : planId,
    ...parsePaging(params),
  };
}

/** The inverse of {@link parseBillingQuery}: values equal to the default are left out of the URL. */
export function serializeBillingQuery(query: BillingQuery): URLSearchParams {
  const params = new URLSearchParams();
  if (query.search !== '') {
    params.set('q', query.search);
  }
  if (query.status !== null) {
    params.set('status', query.status);
  }
  if (query.planId !== null) {
    params.set('plan', query.planId);
  }
  for (const [key, value] of serializePaging({ ...query, sort: FIXED_SORT }, FIXED_SORT)) {
    params.set(key, value);
  }
  return params;
}

export function hasSubscriptionFilters(query: BillingQuery): boolean {
  return query.search !== '' || query.status !== null || query.planId !== null;
}

/** Filters `subscriptions`, orders them by organization name and slices one page. */
export function querySubscriptions(
  subscriptions: readonly Subscription[],
  query: BillingQuery,
  orgNames: ReadonlyMap<string, string>,
): ListPage<Subscription> {
  const nameOf = (subscription: Subscription): string => orgNames.get(subscription.orgId) ?? '';
  const needle = query.search.toLowerCase();
  const matching = subscriptions
    .filter((subscription) => query.status === null || subscription.status === query.status)
    .filter((subscription) => query.planId === null || subscription.planId === query.planId)
    .filter((subscription) => needle === '' || nameOf(subscription).toLowerCase().includes(needle))
    .sort((left, right) => nameOf(left).localeCompare(nameOf(right)));
  return paginate(matching, query.page, query.pageSize);
}

/** A subscription as the billing table shows it, with what the store joins from plans and the loader supplies. */
export type SubscriptionRow = Subscription & Readonly<{
  orgName: string
  planName: string
  /** Cents per period. */
  amount: number
}>;
