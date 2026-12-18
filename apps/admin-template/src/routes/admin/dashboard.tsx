import { Stack } from '@workspace/ds/stack';
import { type ShouldRevalidateFunctionArgs, useRevalidator } from 'react-router';

import { isSettingsNavigation } from '../../features/account/model/settings-location';
import { LoadFailed } from '../../features/dashboard/components/dashboard-empty';
import { DashboardFrame } from '../../features/dashboard/components/dashboard-frame';
import { OverviewGrid } from '../../features/dashboard/components/dashboard-grid';
import { KpiCards } from '../../features/dashboard/components/kpi-cards';
import { RangeControls } from '../../features/dashboard/components/range-controls';
import { useDashboardData } from '../../features/dashboard/hooks/use-dashboard-data';
import { useSelectRange } from '../../features/dashboard/hooks/use-dashboard-range';
import type { OverviewData } from '../../features/dashboard/model/dashboard';
import { shouldDemoError } from '../../features/dashboard/model/demo';
import { isMetricOnlyChange } from '../../features/dashboard/model/metric';
import { type DashboardRange, parseDashboardRange } from '../../features/dashboard/model/range';
import { loadOverview } from '../../features/dashboard/server/dashboard.server';
import { toUtcDay, type UtcDay } from '../../lib/utc-day';
import type { Route } from './+types/dashboard';

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Dashboard' }];
}

type OverviewLoaderData = Readonly<{
  /** The UTC day the response describes. The controls and the data use the same one, also across midnight. */
  today: UtcDay
  range: DashboardRange
  overview: Promise<OverviewData>
}>;

async function loadOverviewData(
  searchParams: URLSearchParams,
  request: Readonly<{ now: number, today: UtcDay, range: DashboardRange }>,
): Promise<OverviewData> {
  if (shouldDemoError(searchParams)) {
    throw new Error('The dashboard service did not respond.');
  }
  return loadOverview(request);
}

/** Parses the URL once. The promise is returned unawaited: the route renders at once and the data streams in. */
export function loader({ request }: Route.LoaderArgs): OverviewLoaderData {
  const { searchParams } = new URL(request.url);
  const now = Date.now();
  const today = toUtcDay(now);
  const range = parseDashboardRange(searchParams, today);
  return { today, range, overview: loadOverviewData(searchParams, { now, today, range }) };
}

export function shouldRevalidate(args: ShouldRevalidateFunctionArgs): boolean {
  const { currentUrl, nextUrl, defaultShouldRevalidate } = args;
  // A metric change only picks another series of the data on screen, so it loads nothing.
  const isSkipped = isSettingsNavigation(currentUrl, nextUrl) || isMetricOnlyChange(currentUrl, nextUrl);
  return !isSkipped && defaultShouldRevalidate;
}

export default function DashboardOverviewPage({ loaderData }: Route.ComponentProps): React.ReactElement {
  const { today, range, overview } = loaderData;
  const result = useDashboardData(overview);
  const selectRange = useSelectRange();
  const { revalidate } = useRevalidator();
  const refresh = (): void => void revalidate();
  const isBusy = result.status === 'loading' || result.status === 'refreshing';

  return (
    <DashboardFrame
      tab="overview"
      controls={{ generatedAt: result.data?.generatedAt ?? null, isBusy, onRefresh: refresh }}
    >
      <Stack gap="lg" aria-busy={isBusy}>
        {result.status === 'failed'
          ? <LoadFailed onRetry={refresh} />
          : (
              <>
                <RangeControls range={range} today={today} onSelect={selectRange} />
                <KpiCards data={result.data} />
                <OverviewGrid data={result.data} />
              </>
            )}
      </Stack>
    </DashboardFrame>
  );
}

export function ErrorBoundary(): React.ReactElement {
  const { revalidate } = useRevalidator();
  return (
    <DashboardFrame tab="overview">
      <LoadFailed onRetry={() => void revalidate()} />
    </DashboardFrame>
  );
}
