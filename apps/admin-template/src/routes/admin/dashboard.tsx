import { Stack } from '@workspace/ds/stack';
import { type ShouldRevalidateFunctionArgs, useRevalidator } from 'react-router';

import { isSettingsNavigation } from '../../features/account/model/settings-location';
import { DashboardCharts } from '../../features/dashboard/components/dashboard-charts';
import { LoadFailed } from '../../features/dashboard/components/dashboard-empty';
import { DashboardHeader } from '../../features/dashboard/components/dashboard-header';
import { KpiCards } from '../../features/dashboard/components/kpi-cards';
import { useDashboardData } from '../../features/dashboard/hooks/use-dashboard-data';
import { useSelectRange } from '../../features/dashboard/hooks/use-dashboard-range';
import type { DashboardData } from '../../features/dashboard/model/dashboard';
import { isMetricOnlyChange } from '../../features/dashboard/model/metric';
import { type DashboardRange, parseDashboardRange } from '../../features/dashboard/model/range';
import { loadDashboard } from '../../features/dashboard/server/dashboard.server';
import { toUtcDay, type UtcDay } from '../../lib/utc-day';
import type { Route } from './+types/dashboard';

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Dashboard' }];
}

type DashboardLoaderData = Readonly<{
  /** The UTC day the response describes. The controls and the data use the same one, also across midnight. */
  today: UtcDay
  range: DashboardRange
  dashboard: Promise<DashboardData>
}>;

/** `?demo=error` makes the page fail, so the error state can be seen. */
async function loadDashboardData(
  searchParams: URLSearchParams,
  request: Readonly<{ now: number, today: UtcDay, range: DashboardRange }>,
): Promise<DashboardData> {
  if (searchParams.get('demo') === 'error') {
    throw new Error('The dashboard service did not respond.');
  }
  return loadDashboard(request);
}

/** Parses the URL once. The promise is returned unawaited: the route renders at once and the data streams in. */
export function loader({ request }: Route.LoaderArgs): DashboardLoaderData {
  const { searchParams } = new URL(request.url);
  const now = Date.now();
  const today = toUtcDay(now);
  const range = parseDashboardRange(searchParams, today);
  return { today, range, dashboard: loadDashboardData(searchParams, { now, today, range }) };
}

export function shouldRevalidate(args: ShouldRevalidateFunctionArgs): boolean {
  const { currentUrl, nextUrl, defaultShouldRevalidate } = args;
  // A metric change only picks another series of the data on screen, so it loads nothing.
  const isSkipped = isSettingsNavigation(currentUrl, nextUrl) || isMetricOnlyChange(currentUrl, nextUrl);
  return !isSkipped && defaultShouldRevalidate;
}

export default function DashboardPage({ loaderData }: Route.ComponentProps): React.ReactElement {
  const { today, range, dashboard } = loaderData;
  const result = useDashboardData(dashboard);
  const selectRange = useSelectRange();
  const { revalidate } = useRevalidator();
  const refresh = (): void => void revalidate();
  const isBusy = result.status === 'loading' || result.status === 'refreshing';

  return (
    <Stack gap="xl">
      <DashboardHeader
        controls={{
          range,
          today,
          generatedAt: result.data?.generatedAt ?? null,
          isBusy,
          onSelectRange: selectRange,
          onRefresh: refresh,
        }}
      />
      <Stack gap="lg" aria-busy={isBusy}>
        {result.status === 'failed'
          ? <LoadFailed onRetry={refresh} />
          : (
              <>
                <KpiCards data={result.data} />
                <DashboardCharts data={result.data} />
              </>
            )}
      </Stack>
    </Stack>
  );
}

export function ErrorBoundary(): React.ReactElement {
  const { revalidate } = useRevalidator();
  return (
    <Stack gap="lg">
      <DashboardHeader />
      <LoadFailed onRetry={() => void revalidate()} />
    </Stack>
  );
}
