import { Stack } from '@workspace/ds/stack';
import { Tabs } from '@workspace/ds/tabs';
import {
  data,
  isRouteErrorResponse,
  type ShouldRevalidateFunctionArgs,
  useRevalidator,
  useRouteError,
  useSearchParams,
} from 'react-router';

import { LoadFailed } from '../../../components/load-failed';
import type { BreadcrumbHandle } from '../../../components/route-breadcrumb';
import { isSettingsNavigation } from '../../../features/account/model/settings-location';
import { OrganizationBilling } from '../../../features/billing/components/organization-billing';
import { SubscriptionDialogsView } from '../../../features/billing/components/subscription-dialogs';
import { useSubscriptionDialogs } from '../../../features/billing/hooks/use-subscription-dialogs';
import type { BillingActionResult } from '../../../features/billing/model/billing-action';
import type { Invoice } from '../../../features/billing/model/invoice';
import type { Subscription } from '../../../features/billing/model/subscription';
import { listInvoicesForOrg } from '../../../features/billing/server/invoice-store.server';
import { handleBillingAction } from '../../../features/billing/server/subscription-action.server';
import { findSubscriptionsForOrgs } from '../../../features/billing/server/subscription-store.server';
import { OrganizationDetailHeader } from '../../../features/organizations/components/organization-detail-header';
import { OrganizationFormDialog } from '../../../features/organizations/components/organization-form-dialog';
import { OrganizationMembers } from '../../../features/organizations/components/organization-members';
import { OrganizationNotFound } from '../../../features/organizations/components/organization-not-found';
import { OrganizationOverview } from '../../../features/organizations/components/organization-overview';
import { useOrganizationMutations } from '../../../features/organizations/hooks/use-organization-mutations';
import type { Organization } from '../../../features/organizations/model/organization';
import type { OrganizationActionResult } from '../../../features/organizations/model/organization-action';
import { isOrganizationTabChange } from '../../../features/organizations/model/organization-location';
import {
  normalizeOrganizationInput,
  type OrganizationInput,
  validateOrganizationInput,
} from '../../../features/organizations/model/organization-rules';
import { handleOrganizationAction } from '../../../features/organizations/server/organization-action.server';
import { findOrganization } from '../../../features/organizations/server/organization-store.server';
import type { Plan } from '../../../features/plans/model/plan';
import { findPlan, listActivePlans } from '../../../features/plans/server/plan-store.server';
import { useFormTarget } from '../../../lib/use-form-target';
import type { Route } from './+types/detail';

export const handle = { breadcrumb: 'Organization' } satisfies BreadcrumbHandle;

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Organization' }];
}

const NOT_FOUND = 404;

const TABS = ['overview', 'members', 'billing'] as const;
type Tab = (typeof TABS)[number];

const TAB_LABELS: Readonly<Record<Tab, string>> = { overview: 'Overview', members: 'Members', billing: 'Billing' };

function isTab(value: unknown): value is Tab {
  return TABS.some((tab) => tab === value);
}

type OrganizationDetail = Readonly<{
  organization: Organization
  subscription: Subscription
  plan: Plan
  invoices: readonly Invoice[]
  activePlans: readonly Plan[]
}>;

/** The detail joins organizations, billing and plans here, in the loader (D6). An unknown id is a 404. */
export function loader({ params }: Route.LoaderArgs): OrganizationDetail {
  const organization = findOrganization(params.orgId);
  if (organization === undefined) {
    // The design routes a missing organization to ErrorBoundary with a thrown 404 response, which this rule rejects.
    // eslint-disable-next-line @typescript-eslint/only-throw-error -- approved: React Router needs the thrown response
    throw data('Organization not found', { status: NOT_FOUND });
  }
  const subscription = findSubscriptionsForOrgs([organization.id]).get(organization.id);
  if (subscription === undefined) {
    throw new Error(`Organization ${organization.id} has no subscription.`);
  }
  const plan = findPlan(subscription.planId);
  if (plan === undefined) {
    throw new Error(`Subscription ${subscription.id} references missing plan ${subscription.planId}.`);
  }
  const invoices = listInvoicesForOrg(organization.id);
  return { organization, subscription, plan, invoices, activePlans: listActivePlans() };
}

export function shouldRevalidate(args: ShouldRevalidateFunctionArgs): boolean {
  const { currentUrl, nextUrl, defaultShouldRevalidate } = args;
  const isFree = isSettingsNavigation(currentUrl, nextUrl) || isOrganizationTabChange(currentUrl, nextUrl);
  return !isFree && defaultShouldRevalidate;
}

/** The form says which feature it is for with a `domain` field, because both submit to this route. */
type DetailActionResult = OrganizationActionResult | BillingActionResult;

export async function action({ request }: Route.ActionArgs): Promise<DetailActionResult> {
  const form = await request.formData();
  const domain = form.get('domain');
  if (domain === 'billing') {
    return handleBillingAction(form);
  }
  if (domain === 'organization') {
    return handleOrganizationAction(form);
  }
  throw new Error('The request names an unknown domain.');
}

/** The open tab lives in `?tab=`, so a reload keeps it. */
function useTabParam(): [Tab, (next: unknown) => void] {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const tab = isTab(tabParam) ? tabParam : 'overview';
  const setTab = (next: unknown): void => {
    if (isTab(next)) {
      setSearchParams(next === 'overview' ? {} : { tab: next }, { replace: true, preventScrollReset: true });
    }
  };
  return [tab, setTab];
}

const ORGANIZATION_FIELDS = { domain: 'organization' } as const;
const BILLING_FIELDS = { domain: 'billing' } as const;

export default function OrganizationDetailPage({ loaderData }: Route.ComponentProps): React.ReactElement {
  const { organization, subscription, plan, invoices, activePlans } = loaderData;
  const [tab, setTab] = useTabParam();
  const form = useFormTarget<Organization>();
  const { open, close } = form;
  const mutations = useOrganizationMutations({ onSucceeded: close, baseFields: ORGANIZATION_FIELDS });
  const dialogs = useSubscriptionDialogs(BILLING_FIELDS);
  const isBusy = mutations.isSubmitting || dialogs.mutations.isSubmitting;
  const { setFormErrors } = mutations;

  const startEdit = (): void => {
    if (!isBusy) {
      setFormErrors({});
      open(organization);
    }
  };

  const setSuspended = (isSuspended: boolean): void => {
    if (!isBusy) {
      mutations.setStatus(organization.id, isSuspended ? 'suspended' : 'active');
    }
  };

  /** Checks the form here first, so an obvious mistake does not wait for a round trip. */
  const submitForm = (values: OrganizationInput): void => {
    const input = normalizeOrganizationInput(values);
    const { errors } = validateOrganizationInput(input, [], organization.id);
    setFormErrors(errors ?? {});
    if (errors === null) {
      mutations.submit({ ...input, intent: 'update', id: organization.id });
    }
  };

  const target = { ...subscription, orgName: organization.name };

  return (
    <Stack gap="xl">
      <OrganizationDetailHeader
        organization={organization}
        isBusy={isBusy}
        onEdit={startEdit}
        onSetSuspended={setSuspended}
      />
      <Tabs.Root
        value={tab}
        onValueChange={setTab}
      >
        <Tabs.List>
          <Tabs.Indicator />
          {TABS.map((name) => <Tabs.Tab key={name} value={name}>{TAB_LABELS[name]}</Tabs.Tab>)}
        </Tabs.List>
        <Tabs.Panel value="overview">
          <OrganizationOverview organization={organization} subscription={subscription} plan={plan} />
        </Tabs.Panel>
        <Tabs.Panel value="members">
          <OrganizationMembers members={organization.members} />
        </Tabs.Panel>
        <Tabs.Panel value="billing">
          <OrganizationBilling
            subscription={target}
            plan={plan}
            invoices={invoices}
            isBusy={isBusy}
            onChangePlan={dialogs.startChange}
            onCancel={dialogs.startCancel}
          />
        </Tabs.Panel>
      </Tabs.Root>
      <OrganizationFormDialog
        organization={form.target}
        plans={[]}
        isOpen={form.isOpen}
        onOpenChange={(isOpen) => (isOpen ? undefined : close())}
        errors={mutations.formErrors}
        isSubmitting={mutations.isSubmitting}
        onSubmit={submitForm}
      />
      <SubscriptionDialogsView dialogs={dialogs} activePlans={activePlans} />
    </Stack>
  );
}

export function ErrorBoundary(): React.ReactElement {
  const error = useRouteError();
  const { revalidate } = useRevalidator();
  if (isRouteErrorResponse(error) && error.status === NOT_FOUND) {
    return <OrganizationNotFound />;
  }
  return (
    <LoadFailed
      title="Could not load the organization"
      description="The organization service did not respond. Try again in a moment."
      onRetry={() => void revalidate()}
    />
  );
}
