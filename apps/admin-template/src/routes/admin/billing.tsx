import { Stack } from '@workspace/ds/stack';
import { Tabs } from '@workspace/ds/tabs';
import { type ShouldRevalidateFunctionArgs, useRevalidator } from 'react-router';

import type { BreadcrumbHandle } from '../../components/route-breadcrumb';
import { isSettingsNavigation } from '../../features/account/model/settings-location';
import { LoadFailed } from '../../features/billing/components/billing-empty';
import { BillingHeader } from '../../features/billing/components/billing-header';
import { BillingStats } from '../../features/billing/components/billing-stats';
import { InvoicesSection } from '../../features/billing/components/invoices-section';
import { SubscriptionDialogsView } from '../../features/billing/components/subscription-dialogs';
import { SubscriptionsSection } from '../../features/billing/components/subscriptions-section';
import { type BillingData, useBillingData } from '../../features/billing/hooks/use-billing-data';
import { useBillingList } from '../../features/billing/hooks/use-billing-list';
import { useSubscriptionDialogs } from '../../features/billing/hooks/use-subscription-dialogs';
import type { BillingActionResult } from '../../features/billing/model/billing-action';
import { BILLING_TABS, type BillingTab, parseBillingQuery } from '../../features/billing/model/billing-query';
import { listInvoices } from '../../features/billing/server/invoice-store.server';
import { handleBillingAction } from '../../features/billing/server/subscription-action.server';
import { getBillingStats, listSubscriptions } from '../../features/billing/server/subscription-store.server';
import { listOrganizationNames } from '../../features/organizations/server/organization-store.server';
import { listActivePlans, listAllPlans } from '../../features/plans/server/plan-store.server';
import type { Route } from './+types/billing';

export const handle = { breadcrumb: 'Subscriptions' } satisfies BreadcrumbHandle;

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Subscriptions' }];
}

/** `?demo=error` makes the page fail, so the error state can be seen. The loader joins organization names (D6). */
async function loadBilling(searchParams: URLSearchParams): Promise<BillingData> {
  if (searchParams.get('demo') === 'error') {
    throw new Error('The billing service did not respond.');
  }
  const query = parseBillingQuery(searchParams);
  const orgNames = listOrganizationNames();
  const [subscriptions, invoices] = await Promise.all([
    query.tab === 'subscriptions' ? listSubscriptions(query, orgNames) : null,
    query.tab === 'invoices' ? listInvoices(query, orgNames) : null,
  ]);
  return { stats: getBillingStats(), subscriptions, invoices, plans: listAllPlans(), activePlans: listActivePlans() };
}

/** Returns the promise unawaited: the route renders at once and the billing data streams in behind it. */
export function loader({ request }: Route.LoaderArgs): { billing: Promise<BillingData> } {
  return { billing: loadBilling(new URL(request.url).searchParams) };
}

export function shouldRevalidate(args: ShouldRevalidateFunctionArgs): boolean {
  const { currentUrl, nextUrl, defaultShouldRevalidate } = args;
  return !isSettingsNavigation(currentUrl, nextUrl) && defaultShouldRevalidate;
}

export async function action({ request }: Route.ActionArgs): Promise<BillingActionResult> {
  return handleBillingAction(await request.formData());
}

const TAB_LABELS: Readonly<Record<BillingTab, string>> = { subscriptions: 'Subscriptions', invoices: 'Invoices' };

function isBillingTab(value: unknown): value is BillingTab {
  return BILLING_TABS.some((tab) => tab === value);
}

export default function BillingPage({ loaderData }: Route.ComponentProps): React.ReactElement {
  const result = useBillingData(loaderData.billing);
  const { revalidate } = useRevalidator();
  const list = useBillingList();
  const dialogs = useSubscriptionDialogs();
  const retry = (): void => void revalidate();

  return (
    <Stack gap="xl">
      <BillingHeader />
      <BillingStats stats={result.data?.stats ?? null} />
      <Tabs.Root value={list.query.tab} onValueChange={(tab) => (isBillingTab(tab) ? list.setTab(tab) : undefined)}>
        <Tabs.List>
          <Tabs.Indicator />
          {BILLING_TABS.map((tab) => <Tabs.Tab key={tab} value={tab}>{TAB_LABELS[tab]}</Tabs.Tab>)}
        </Tabs.List>
        <Tabs.Panel value="subscriptions">
          <SubscriptionsSection result={result} list={list} dialogs={dialogs} onRetry={retry} />
        </Tabs.Panel>
        <Tabs.Panel value="invoices">
          <InvoicesSection result={result} list={list} onRetry={retry} />
        </Tabs.Panel>
      </Tabs.Root>
      <SubscriptionDialogsView dialogs={dialogs} activePlans={result.data?.activePlans ?? []} />
    </Stack>
  );
}

export function ErrorBoundary(): React.ReactElement {
  const { revalidate } = useRevalidator();
  return (
    <Stack gap="lg">
      <BillingHeader />
      <LoadFailed onRetry={() => void revalidate()} />
    </Stack>
  );
}
