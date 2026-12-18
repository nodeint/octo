import { Stack } from '@workspace/ds/stack';
import { type ShouldRevalidateFunctionArgs, useRevalidator } from 'react-router';

import type { BreadcrumbHandle } from '../../components/route-breadcrumb';
import { isSettingsNavigation } from '../../features/account/model/settings-location';
import { LoadFailed } from '../../features/billing/components/billing-empty';
import { InvoicesHeader } from '../../features/billing/components/invoices-header';
import { InvoicesSection } from '../../features/billing/components/invoices-section';
import { type InvoicesData, useInvoicesData } from '../../features/billing/hooks/use-invoices-data';
import { useInvoicesList } from '../../features/billing/hooks/use-invoices-list';
import { parseInvoiceQuery } from '../../features/billing/model/invoice-query';
import { listInvoices } from '../../features/billing/server/invoice-store.server';
import { listOrganizationNames } from '../../features/organizations/server/organization-store.server';
import type { Route } from './+types/invoices';

export const handle = { breadcrumb: 'Invoices' } satisfies BreadcrumbHandle;

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Invoices' }];
}

/** `?demo=error` makes the page fail, so the error state can be seen. The loader joins organization names (D6). */
async function loadInvoices(searchParams: URLSearchParams): Promise<InvoicesData> {
  if (searchParams.get('demo') === 'error') {
    throw new Error('The billing service did not respond.');
  }
  return listInvoices(parseInvoiceQuery(searchParams), listOrganizationNames());
}

/** Returns the promise unawaited: the route renders at once and the invoices stream in behind it. */
export function loader({ request }: Route.LoaderArgs): { invoices: Promise<InvoicesData> } {
  return { invoices: loadInvoices(new URL(request.url).searchParams) };
}

export function shouldRevalidate(args: ShouldRevalidateFunctionArgs): boolean {
  const { currentUrl, nextUrl, defaultShouldRevalidate } = args;
  return !isSettingsNavigation(currentUrl, nextUrl) && defaultShouldRevalidate;
}

export default function InvoicesPage({ loaderData }: Route.ComponentProps): React.ReactElement {
  const result = useInvoicesData(loaderData.invoices);
  const { revalidate } = useRevalidator();
  const list = useInvoicesList();

  return (
    <Stack gap="xl">
      <InvoicesHeader />
      <InvoicesSection result={result} list={list} onRetry={() => void revalidate()} />
    </Stack>
  );
}

export function ErrorBoundary(): React.ReactElement {
  const { revalidate } = useRevalidator();
  return (
    <Stack gap="lg">
      <InvoicesHeader />
      <LoadFailed onRetry={() => void revalidate()} />
    </Stack>
  );
}
