import { Grid } from '@workspace/ds/grid';

import type { OperationsData, OverviewData } from '../model/dashboard';
import { ActivityCard } from './activity-card';
import { AttentionCard } from './attention-card';
import { GrowthCard } from './growth-card';
import { PlanMixCard } from './plan-mix-card';
import { RecentInvoicesCard } from './recent-invoices-card';
import { RevenueCard } from './revenue-card';
import { TopOrganizationsCard } from './top-organizations-card';

const COLUMNS = { base: 1, lg: 3 } as const;

/** The three charts of the Overview tab under the KPI cards. They follow the range. `null` until the first load. */
export function OverviewGrid({ data }: { data: OverviewData | null }): React.JSX.Element {
  return (
    <Grid columns={COLUMNS} gap="md">
      <RevenueCard data={data} />
      <PlanMixCard data={data} />
      <GrowthCard data={data} />
    </Grid>
  );
}

/** The four lists of the Operations tab. None of them follows the range. `null` until the first load. */
export function OperationsGrid({ data }: { data: OperationsData | null }): React.JSX.Element {
  return (
    <Grid columns={COLUMNS} gap="md">
      <AttentionCard data={data} />
      <TopOrganizationsCard data={data} />
      <ActivityCard data={data} />
      <RecentInvoicesCard data={data} />
    </Grid>
  );
}
