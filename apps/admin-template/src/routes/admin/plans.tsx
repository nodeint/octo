import { Stack } from '@workspace/ds/stack';
import { type ShouldRevalidateFunctionArgs, useRevalidator } from 'react-router';

import type { BreadcrumbHandle } from '../../components/route-breadcrumb';
import { isSettingsNavigation } from '../../features/account/model/settings-location';
import { getSubscriberCounts, recordBillingTotals } from '../../features/billing/server/subscription-store.server';
import { PlanFormDialog } from '../../features/plans/components/plan-form-dialog';
import { PlansContent } from '../../features/plans/components/plans-content';
import { LoadFailed } from '../../features/plans/components/plans-empty';
import { PlansFilter } from '../../features/plans/components/plans-filter';
import { PlansHeader } from '../../features/plans/components/plans-header';
import { usePlanFilter } from '../../features/plans/hooks/use-plan-filter';
import { usePlanMutations } from '../../features/plans/hooks/use-plan-mutations';
import { type PlansData, usePlansData } from '../../features/plans/hooks/use-plans-data';
import type { Plan } from '../../features/plans/model/plan';
import type { PlanActionResult } from '../../features/plans/model/plan-action';
import { parsePlanQuery } from '../../features/plans/model/plan-query';
import { normalizePlanInput, type PlanInput, validatePlanInput } from '../../features/plans/model/plan-rules';
import { handlePlanAction } from '../../features/plans/server/plan-action.server';
import { listPlans } from '../../features/plans/server/plan-store.server';
import { useFormTarget } from '../../lib/use-form-target';
import type { Route } from './+types/plans';

export const handle = { breadcrumb: 'Plans' } satisfies BreadcrumbHandle;

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Plans' }];
}

/** `?demo=error` makes the list fail, so the error state can be seen. */
async function loadPlans(searchParams: URLSearchParams): Promise<PlansData> {
  if (searchParams.get('demo') === 'error') {
    throw new Error('The plan service did not respond.');
  }
  const list = await listPlans(parsePlanQuery(searchParams));
  return { ...list, subscriberCounts: getSubscriberCounts() };
}

/** Returns the promise unawaited: the route renders at once and the plans stream in behind it. */
export function loader({ request }: Route.LoaderArgs): { plans: Promise<PlansData> } {
  return { plans: loadPlans(new URL(request.url).searchParams) };
}

export function shouldRevalidate(args: ShouldRevalidateFunctionArgs): boolean {
  const { currentUrl, nextUrl, defaultShouldRevalidate } = args;
  return !isSettingsNavigation(currentUrl, nextUrl) && defaultShouldRevalidate;
}

export async function action({ request }: Route.ActionArgs): Promise<PlanActionResult> {
  const result = await handlePlanAction(await request.formData());
  if (result.ok) {
    // A price change moves MRR, which the daily ledger of subscriptions must follow.
    recordBillingTotals();
  }
  return result;
}

export default function PlansPage({ loaderData }: Route.ComponentProps): React.ReactElement {
  const result = usePlansData(loaderData.plans);
  const { revalidate } = useRevalidator();
  const { query, setFilter } = usePlanFilter();
  const form = useFormTarget<Plan>();
  const { open, close } = form;
  const mutations = usePlanMutations({ onSucceeded: close });
  const { submit, setArchived, setFormErrors } = mutations;

  const { isSubmitting } = mutations;

  // One change at a time: a result closes whichever form is open when it arrives, so it must not outlive its own.
  const startForm = (plan: Plan | null): void => {
    if (!isSubmitting) {
      setFormErrors({});
      open(plan);
    }
  };

  const changeArchived = (plan: Plan, isArchived: boolean): void => {
    if (!isSubmitting) {
      setArchived(plan.id, isArchived);
    }
  };

  /** Checks the form here first, so an obvious mistake does not wait for a round trip. */
  const submitForm = (values: PlanInput): void => {
    const input = normalizePlanInput(values);
    const { errors } = validatePlanInput(input, []);
    setFormErrors(errors ?? {});
    if (errors === null) {
      submit({
        ...input,
        intent: form.target === null ? 'create' : 'update',
        ...(form.target === null ? {} : { id: form.target.id }),
      });
    }
  };

  return (
    <Stack gap="xl">
      <PlansHeader onAdd={() => startForm(null)} isBusy={isSubmitting} />
      <Stack gap="md">
        <PlansFilter value={query.filter} counts={result.data?.counts ?? null} onValueChange={setFilter} />
        <PlansContent
          result={result}
          onRetry={() => void revalidate()}
          onAdd={() => startForm(null)}
          onShowAll={() => setFilter('all')}
          onEdit={startForm}
          onSetArchived={changeArchived}
          isBusy={isSubmitting}
        />
      </Stack>
      <PlanFormDialog
        plan={form.target}
        isOpen={form.isOpen}
        onOpenChange={(isOpen) => (isOpen ? undefined : close())}
        errors={mutations.formErrors}
        isSubmitting={mutations.isSubmitting}
        onSubmit={submitForm}
      />
    </Stack>
  );
}

export function ErrorBoundary(): React.ReactElement {
  const { revalidate } = useRevalidator();
  return (
    <Stack gap="lg">
      <PlansHeader />
      <LoadFailed onRetry={() => void revalidate()} />
    </Stack>
  );
}
