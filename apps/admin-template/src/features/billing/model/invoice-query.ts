import { type ListPage, paginate, parsePaging, serializePaging, type Sort } from '../../../lib/list-query';
import { type Invoice, type InvoiceStatus, isInvoiceStatus } from './invoice';

export type InvoiceQuery = Readonly<{
  status: InvoiceStatus | null
  page: number
  pageSize: number
}>;

/** The table does not sort by header, so its order is fixed and never reaches the URL. */
const FIXED_SORT: Sort<'fixed'> = { field: 'fixed', direction: 'asc' };

/** Turns URL search params into a query. Unknown or malformed values fall back to defaults. */
export function parseInvoiceQuery(params: URLSearchParams): InvoiceQuery {
  const status = params.get('status');
  return { status: isInvoiceStatus(status) ? status : null, ...parsePaging(params) };
}

/** The inverse of {@link parseInvoiceQuery}: values equal to the default are left out of the URL. */
export function serializeInvoiceQuery(query: InvoiceQuery): URLSearchParams {
  const params = new URLSearchParams();
  if (query.status !== null) {
    params.set('status', query.status);
  }
  for (const [key, value] of serializePaging({ ...query, sort: FIXED_SORT }, FIXED_SORT)) {
    params.set(key, value);
  }
  return params;
}

/** Filters `invoices`, newest first, and slices one page. */
export function queryInvoices(invoices: readonly Invoice[], query: InvoiceQuery): ListPage<Invoice> {
  const matching = invoices
    .filter((invoice) => query.status === null || invoice.status === query.status)
    .sort((left, right) => (
      Date.parse(right.issuedAt) - Date.parse(left.issuedAt) || right.number.localeCompare(left.number)
    ));
  return paginate(matching, query.page, query.pageSize);
}

export type InvoiceRow = Invoice & Readonly<{ orgName: string }>;
