import { Stack } from '@workspace/ds/stack';
import { type ShouldRevalidateFunctionArgs, useRevalidator } from 'react-router';

import type { BreadcrumbHandle } from '../../components/route-breadcrumb';
import { isSettingsNavigation } from '../../features/account/model/settings-location';
import { LoadFailed } from '../../features/dashboard/components/dashboard-empty';
import { DashboardFrame } from '../../features/dashboard/components/dashboard-frame';
import { OperationsGrid } from '../../features/dashboard/components/dashboard-grid';
import { useDashboardData } from '../../features/dashboard/hooks/use-dashboard-data';
import type { OperationsData } from '../../features/dashboard/model/dashboard';
import { shouldDemoError } from '../../features/dashboard/model/demo';
import { loadOperations } from '../../features/dashboard/server/dashboard.server';
import type { Route } from './+types/dashboard-operations';

export const handle = { breadcrumb: 'Operations' } satisfies BreadcrumbHandle;

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Dashboard · Operations' }];
}

type OperationsLoaderData = Readonly<{ operations: Promise<OperationsData> }>;

async function loadOperationsData(searchParams: URLSearchParams): Promise<OperationsData> {
  if (shouldDemoError(searchParams)) {
    throw new Error('The dashboard service did not respond.');
  }
  return loadOperations(Date.now());
}

/** The promise is returned unawaited: the route renders at once and the data streams in. */
export function loader({ request }: Route.LoaderArgs): OperationsLoaderData {
  return { operations: loadOperationsData(new URL(request.url).searchParams) };
}

export function shouldRevalidate(args: ShouldRevalidateFunctionArgs): boolean {
  const { currentUrl, nextUrl, defaultShouldRevalidate } = args;
  return !isSettingsNavigation(currentUrl, nextUrl) && defaultShouldRevalidate;
}

export default function DashboardOperationsPage({ loaderData }: Route.ComponentProps): React.ReactElement {
  const result = useDashboardData(loaderData.operations);
  const { revalidate } = useRevalidator();
  const refresh = (): void => void revalidate();
  const isBusy = result.status === 'loading' || result.status === 'refreshing';

  return (
    <DashboardFrame
      tab="operations"
      controls={{ generatedAt: result.data?.generatedAt ?? null, isBusy, onRefresh: refresh }}
    >
      <Stack gap="lg" aria-busy={isBusy}>
        {result.status === 'failed' ? <LoadFailed onRetry={refresh} /> : <OperationsGrid data={result.data} />}
      </Stack>
    </DashboardFrame>
  );
}

export function ErrorBoundary(): React.ReactElement {
  const { revalidate } = useRevalidator();
  return (
    <DashboardFrame tab="operations">
      <LoadFailed onRetry={() => void revalidate()} />
    </DashboardFrame>
  );
}
