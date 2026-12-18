import { Grid } from '@workspace/ds/grid';

import type { DashboardData } from '../model/dashboard';
import { GrowthCard } from './growth-card';
import { PlanMixCard } from './plan-mix-card';
import { RevenueCard } from './revenue-card';

/** Revenue, plan mix and subscription growth. `null` until the first load finishes. */
export function DashboardCharts({ data }: { data: DashboardData | null }): React.JSX.Element {
  return (
    <Grid columns={{ base: 1, lg: 3 }} gap="md">
      <RevenueCard data={data} />
      <PlanMixCard data={data} />
      <GrowthCard data={data} />
    </Grid>
  );
}
