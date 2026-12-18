import { Grid } from '@workspace/ds/grid';

import type { DashboardData } from '../model/dashboard';
import { ActivityCard } from './activity-card';
import { AttentionCard } from './attention-card';
import { GrowthCard } from './growth-card';
import { PlanMixCard } from './plan-mix-card';
import { RecentInvoicesCard } from './recent-invoices-card';
import { RevenueCard } from './revenue-card';
import { TopOrganizationsCard } from './top-organizations-card';

/** The seven blocks under the KPI cards, in reading order. `null` until the first load finishes. */
export function DashboardGrid({ data }: { data: DashboardData | null }): React.JSX.Element {
  return (
    <Grid columns={{ base: 1, lg: 3 }} gap="md">
      <RevenueCard data={data} />
      <PlanMixCard data={data} />
      <GrowthCard data={data} />
      <AttentionCard data={data} />
      <ActivityCard data={data} />
      <TopOrganizationsCard data={data} />
      <RecentInvoicesCard data={data} />
    </Grid>
  );
}
