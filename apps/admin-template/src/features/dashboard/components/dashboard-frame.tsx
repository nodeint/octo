import { Stack } from '@workspace/ds/stack';
import { Tabs } from '@workspace/ds/tabs';
import { Link } from 'react-router';

import { type DashboardControls, DashboardHeader } from './dashboard-header';

export type DashboardTab = 'overview' | 'operations';

const TAB_PATHS: Readonly<Record<DashboardTab, string>> = {
  overview: '/admin',
  operations: '/admin/operations',
};

type DashboardFrameProps = Readonly<{
  tab: DashboardTab
  /** Absent when the page failed before it had data to refresh. */
  controls?: DashboardControls
  children: React.ReactNode
}>;

/**
 * The title and the tabs every dashboard page shares. Each tab is a route of its own, so a back press returns to the
 * tab before and a tab loads only its own data.
 */
export function DashboardFrame({ tab, controls, children }: DashboardFrameProps): React.JSX.Element {
  return (
    <Stack gap="xl">
      <DashboardHeader controls={controls} />
      <Tabs.Root value={tab}>
        <Stack gap="lg">
          <Tabs.List variant="line" aria-label="Dashboard">
            <Tabs.Indicator />
            <Tabs.Tab value="overview" render={<Link to={TAB_PATHS.overview} />}>Overview</Tabs.Tab>
            <Tabs.Tab value="operations" render={<Link to={TAB_PATHS.operations} />}>Operations</Tabs.Tab>
          </Tabs.List>
          {children}
        </Stack>
      </Tabs.Root>
    </Stack>
  );
}
