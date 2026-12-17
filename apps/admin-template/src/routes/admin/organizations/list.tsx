import { DataTable } from '@workspace/ds/data-table';
import { Stack } from '@workspace/ds/stack';
import { type ShouldRevalidateFunctionArgs, useRevalidator } from 'react-router';

import { isSettingsNavigation } from '../../../features/account/model/settings-location';
import { findSubscriptionsForOrgs } from '../../../features/billing/server/subscription-store.server';
import { OrganizationFormDialog } from '../../../features/organizations/components/organization-form-dialog';
import { OrganizationsContent } from '../../../features/organizations/components/organizations-content';
import { LoadFailed } from '../../../features/organizations/components/organizations-empty';
import { OrganizationsHeader } from '../../../features/organizations/components/organizations-header';
import { useOrganizationsTable } from '../../../features/organizations/components/organizations-table';
import { OrganizationsToolbar } from '../../../features/organizations/components/organizations-toolbar';
import { useOrganizationMutations } from '../../../features/organizations/hooks/use-organization-mutations';
import {
  type OrganizationsData,
  useOrganizationsData,
} from '../../../features/organizations/hooks/use-organizations-data';
import { useOrganizationsList } from '../../../features/organizations/hooks/use-organizations-list';
import type { Organization, OrganizationRow } from '../../../features/organizations/model/organization';
import type { OrganizationActionResult } from '../../../features/organizations/model/organization-action';
import { parseOrganizationQuery } from '../../../features/organizations/model/organization-query';
import {
  normalizeOrganizationInput,
  type OrganizationInput,
  validateOrganizationInput,
} from '../../../features/organizations/model/organization-rules';
import { handleOrganizationAction } from '../../../features/organizations/server/organization-action.server';
import { listOrganizations } from '../../../features/organizations/server/organization-store.server';
import { findPlan, listActivePlans } from '../../../features/plans/server/plan-store.server';
import type { ListPage } from '../../../lib/list-query';
import { useFormTarget } from '../../../lib/use-form-target';
import type { Route } from './+types/list';

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Organizations' }];
}

const EMPTY_PAGE: ListPage<OrganizationRow> = { rows: [], total: 0, page: 1, pageCount: 1 };

/** Adds what the list shows from billing and plans to the rows of one page (D6: the loader owns the join). */
function annotate(organizations: readonly Organization[]): OrganizationRow[] {
  const subscriptions = findSubscriptionsForOrgs(organizations.map((organization) => organization.id));
  return organizations.map((organization) => {
    const subscription = subscriptions.get(organization.id);
    if (subscription === undefined) {
      throw new Error(`Organization ${organization.id} has no subscription.`);
    }
    const plan = findPlan(subscription.planId);
    if (plan === undefined) {
      throw new Error(`Subscription ${subscription.id} of organization ${organization.id} references missing plan ${subscription.planId}.`);
    }
    return {
      ...organization,
      planName: plan.name,
      subscriptionStatus: subscription.status,
      memberCount: organization.members.length,
    };
  });
}

/** `?demo=error` makes the list fail, so the error state can be seen. */
async function loadOrganizations(searchParams: URLSearchParams): Promise<OrganizationsData> {
  if (searchParams.get('demo') === 'error') {
    throw new Error('The organization service did not respond.');
  }
  const { page, counts } = await listOrganizations(parseOrganizationQuery(searchParams));
  return { page: { ...page, rows: annotate(page.rows) }, counts, activePlans: listActivePlans() };
}

/** Returns the promise unawaited: the route renders at once and the organizations stream in behind it. */
export function loader({ request }: Route.LoaderArgs): { organizations: Promise<OrganizationsData> } {
  return { organizations: loadOrganizations(new URL(request.url).searchParams) };
}

export function shouldRevalidate(args: ShouldRevalidateFunctionArgs): boolean {
  const { currentUrl, nextUrl, defaultShouldRevalidate } = args;
  return !isSettingsNavigation(currentUrl, nextUrl) && defaultShouldRevalidate;
}

export async function action({ request }: Route.ActionArgs): Promise<OrganizationActionResult> {
  return handleOrganizationAction(await request.formData());
}

export default function OrganizationsPage({ loaderData }: Route.ComponentProps): React.ReactElement {
  const result = useOrganizationsData(loaderData.organizations);
  const { revalidate } = useRevalidator();
  const list = useOrganizationsList();
  const form = useFormTarget<Organization>();
  const { open, close } = form;
  const mutations = useOrganizationMutations({ onSucceeded: close });
  const { submit, setStatus, setFormErrors, isSubmitting } = mutations;

  // One change at a time: a result closes whichever form is open when it arrives, so it must not outlive its own.
  const startForm = (organization: Organization | null): void => {
    if (!isSubmitting) {
      setFormErrors({});
      open(organization);
    }
  };

  const changeSuspended = (organization: Organization, isSuspended: boolean): void => {
    if (!isSubmitting) {
      setStatus(organization.id, isSuspended ? 'suspended' : 'active');
    }
  };

  /** Checks the form here first, so an obvious mistake does not wait for a round trip. */
  const submitForm = (values: OrganizationInput): void => {
    const input = normalizeOrganizationInput(values);
    const { errors } = validateOrganizationInput(input, [], form.target?.id);
    setFormErrors(errors ?? {});
    if (errors === null) {
      submit({
        ...input,
        intent: form.target === null ? 'create' : 'update',
        ...(form.target === null ? {} : { id: form.target.id }),
      });
    }
  };

  const table = useOrganizationsTable({
    list,
    page: result.data?.page ?? EMPTY_PAGE,
    isBusy: isSubmitting,
    onEdit: startForm,
    onSetSuspended: changeSuspended,
  });

  return (
    <Stack gap="xl">
      <OrganizationsHeader onAdd={() => startForm(null)} isBusy={isSubmitting} />
      <DataTable.Root table={table} loading={result.status === 'loading' || result.status === 'refreshing'}>
        <OrganizationsToolbar
          query={list.query}
          hasFilters={list.hasFilters}
          onSearchChange={(search) => list.updateQuery({ search })}
          onStatusChange={(status) => list.updateQuery({ status })}
          onClear={list.clearFilters}
        />
        <OrganizationsContent
          result={result}
          onRetry={() => void revalidate()}
          onAdd={() => startForm(null)}
          onClear={list.clearFilters}
          isBusy={isSubmitting}
        />
      </DataTable.Root>
      <OrganizationFormDialog
        organization={form.target}
        plans={result.data?.activePlans ?? []}
        isOpen={form.isOpen}
        onOpenChange={(isOpen) => (isOpen ? undefined : close())}
        errors={mutations.formErrors}
        isSubmitting={isSubmitting}
        onSubmit={submitForm}
      />
    </Stack>
  );
}

export function ErrorBoundary(): React.ReactElement {
  const { revalidate } = useRevalidator();
  return (
    <Stack gap="lg">
      <OrganizationsHeader />
      <LoadFailed onRetry={() => void revalidate()} />
    </Stack>
  );
}
