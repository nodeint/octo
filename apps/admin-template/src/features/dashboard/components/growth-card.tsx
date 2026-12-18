import { Card } from '@workspace/ds/card';
import { Chart, type ChartConfig } from '@workspace/ds/chart';
import { Grid } from '@workspace/ds/grid';
import * as React from 'react';
import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from 'recharts';

import type { DashboardData } from '../model/dashboard';
import type { GrowthBucket, GrowthUnit } from '../model/growth';
import { describeRange, formatUtcDay, formatUtcDayShort } from '../model/range-label';
import { ChartCardSkeleton } from './chart-card-skeleton';

const TITLE = 'Subscription growth';
const SPAN = { base: 1, lg: 2 } as const;
const DESCRIPTION = 'New subscriptions include trials. The tooltip shows the net change.';
const BAR_RADIUS = 4;
const Y_AXIS_WIDTH = 32;

const CONFIG = {
  created: { label: 'New', color: 'var(--chart-1)' },
  canceled: { label: 'Canceled', color: 'var(--chart-2)' },
} satisfies ChartConfig;

const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

/** The axis label follows the granularity of the bucketing, so a partial bucket reads like its neighbors. */
function toAxisLabel(bucket: GrowthBucket, unit: GrowthUnit): string {
  return unit === 'month'
    ? monthFormat.format(new Date(`${bucket.from}T00:00:00Z`))
    : formatUtcDayShort(bucket.from);
}

function formatNet(net: number): string {
  if (net === 0) {
    return 'Net 0';
  }
  return `Net ${net > 0 ? '+' : '-'}${Math.abs(net)}`;
}

function toRow(bucket: GrowthBucket, unit: GrowthUnit): Readonly<Record<string, string | number>> {
  const dates = bucket.from === bucket.to
    ? formatUtcDay(bucket.from)
    : `${formatUtcDay(bucket.from)} – ${formatUtcDay(bucket.to)}`;
  return {
    label: toAxisLabel(bucket, unit),
    heading: `${dates} · ${formatNet(bucket.created - bucket.canceled)}`,
    created: bucket.created,
    canceled: bucket.canceled,
  };
}

function toRows(data: DashboardData | null): readonly Readonly<Record<string, string | number>>[] {
  const rows: Readonly<Record<string, string | number>>[] = [];
  for (const bucket of data?.growth.buckets ?? []) {
    rows.push(toRow(bucket, data?.growth.unit ?? 'day'));
  }
  return rows;
}

/** New and canceled subscriptions over the span. Trials count as new subscriptions. */
export function GrowthCard({ data }: { data: DashboardData | null }): React.JSX.Element {
  const rows = React.useMemo(() => toRows(data), [data]);
  if (data === null) {
    return <ChartCardSkeleton title={TITLE} description={DESCRIPTION} height="md" span={SPAN} />;
  }
  return (
    <Grid.Item span={SPAN} render={<Card.Root size="md" />}>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>{TITLE}</Card.Title>
          <Card.Description>{DESCRIPTION}</Card.Description>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content>
        <Chart.Root
          config={CONFIG}
          height="md"
          role="group"
          aria-label={`${TITLE}, ${describeRange(data.range)}`}
        >
          <BarChart data={[...rows]}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} minTickGap={16} />
            <YAxis width={Y_AXIS_WIDTH} tickLine={false} axisLine={false} allowDecimals={false} />
            <Tooltip isAnimationActive={false} content={<Chart.TooltipContent labelKey="heading" />} />
            <Legend content={<Chart.LegendContent />} />
            <Bar dataKey="created" fill="var(--color-created)" radius={BAR_RADIUS} />
            <Bar dataKey="canceled" fill="var(--color-canceled)" radius={BAR_RADIUS} />
          </BarChart>
        </Chart.Root>
      </Card.Content>
    </Grid.Item>
  );
}
