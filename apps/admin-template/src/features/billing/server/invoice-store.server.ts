import type { ListPage } from '../../../lib/list-query';
import { getMockStore, simulateLatency } from '../../../lib/mock-store.server';
import { createSeedPlans } from '../../plans/server/plan-seed';
import type { Invoice } from '../model/invoice';
import { type InvoiceQuery, type InvoiceRow, queryInvoices } from '../model/invoice-query';
import { createSeedInvoices } from './invoice-seed';
import { createSeedSubscriptions } from './subscription-seed';

type Store = { invoices: Invoice[] };

declare module '../../../lib/mock-store.server' {
  interface MockStores {
    invoices: Store
  }
}

function getStore(): Store {
  return getMockStore('invoices', () => {
    const now = Date.now();
    return { invoices: createSeedInvoices(createSeedSubscriptions(now), createSeedPlans(now), now) };
  });
}

/** One page of invoices. `orgNames` is the loader's join, since billing does not read organizations (D6). */
export async function listInvoices(
  query: InvoiceQuery,
  orgNames: ReadonlyMap<string, string>,
): Promise<ListPage<InvoiceRow>> {
  await simulateLatency();
  const page = queryInvoices(getStore().invoices, query);
  return { ...page, rows: page.rows.map((invoice) => ({ ...invoice, orgName: orgNames.get(invoice.orgId) ?? 'Unknown organization' })) };
}

/** Every invoice. Reads without waiting, like `listAllSubscriptions`. */
export function listAllInvoices(): readonly Invoice[] {
  return getStore().invoices;
}

/** The invoices of one organization, newest first. Reads without waiting, for code already part of a request. */
export function listInvoicesForOrg(orgId: string): readonly Invoice[] {
  return getStore().invoices
    .filter((invoice) => invoice.orgId === orgId)
    .sort((left, right) => Date.parse(right.issuedAt) - Date.parse(left.issuedAt));
}

/** The newest `limit` invoices, in the order of `queryInvoices`. Joins no names and reads without waiting. */
export function listRecentInvoices(limit: number): readonly Invoice[] {
  return queryInvoices(getStore().invoices, { status: null, page: 1, pageSize: limit }).rows;
}
