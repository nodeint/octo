import { Card } from '@workspace/ds/card';
import { Chart, type ChartConfig } from '@workspace/ds/chart';
import { Grid } from '@workspace/ds/grid';
import { Toggle } from '@workspace/ds/toggle';
import { ToggleGroup } from '@workspace/ds/toggle-group';
import * as React from 'react';
import { Area, CartesianGrid, ComposedChart, Legend, Line, Tooltip, XAxis, YAxis } from 'recharts';

import { formatMoney } from '../../plans/model/plan-money';
import { useDashboardMetric } from '../hooks/use-dashboard-metric';
import type { DashboardData } from '../model/dashboard';
import { isMetric, type Metric,METRIC_LABELS, METRICS } from '../model/metric';
import { describeRange, formatUtcDay, formatUtcDayShort } from '../model/range-label';
import { readMetric, type SeriesRow } from '../model/series';
import { ChartCardSkeleton } from './chart-card-skeleton';

const SPAN = { base: 1, lg: 2 } as const;
const Y_AXIS_WIDTH = 64;
const FILL_OPACITY = 0.15;

const DESCRIPTION = 'Each day against the same day of the span before.';
const TITLES: Readonly<Record<Metric, string>> = { mrr: 'MRR over time', active: 'Active subscriptions over time' };
const integers = new Intl.NumberFormat('en-US');

function formatValue(metric: Metric, value: number): string {
  return metric === 'mrr' ? formatMoney(value) : integers.format(value);
}

function toRows(series: readonly SeriesRow[], metric: Metric): readonly Record<string, string | number>[] {
  const rows: Record<string, string | number>[] = [];
  for (const row of series) {
    rows.push({ date: row.date, previousDate: row.previousDate, ...readMetric(row, metric) });
  }
  return rows;
}

function readText(source: unknown, field: string): string {
  const value: unknown = typeof source === 'object' && source !== null ? Reflect.get(source, field) : undefined;
  return typeof value === 'string' ? value : '';
}

type MetricToggleProps = Readonly<{ metric: Metric, onSelect: (metric: Metric) => void }>;

function MetricToggle({ metric, onSelect }: MetricToggleProps): React.JSX.Element {
  return (
    <ToggleGroup<Metric>
      aria-label="Metric"
      variant="outline"
      size="sm"
      value={[metric]}
      onValueChange={([next]: readonly unknown[]) => {
        // Pressing the selected metric reports no value, so it does nothing.
        if (isMetric(next) && next !== metric) {
          onSelect(next);
        }
      }}
    >
      {METRICS.map((key) => <Toggle key={key} value={key}>{METRIC_LABELS[key]}</Toggle>)}
    </ToggleGroup>
  );
}

type RevenueChartProps = Readonly<{ data: DashboardData, metric: Metric }>;

function RevenueChart({ data, metric }: RevenueChartProps): React.JSX.Element {
  const { range, series } = data;
  const rows = React.useMemo(() => toRows(series, metric), [series, metric]);
  const currentLabel = describeRange(range);
  const previousLabel = `Previous ${range.days} days`;
  const config = React.useMemo<ChartConfig>(() => ({
    current: { label: currentLabel, color: 'var(--chart-1)' },
    previous: { label: previousLabel, color: 'var(--base-fg-muted)' },
  }), [currentLabel, previousLabel]);

  return (
    <Chart.Root
      config={config}
      height="lg"
      role="group"
      aria-label={`${TITLES[metric]}, ${describeRange(range)} and the ${range.days} days before`}
    >
      <ComposedChart data={[...rows]}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          minTickGap={24}
          tickMargin={8}
          tickFormatter={(day: string) => formatUtcDayShort(day)}
        />
        <YAxis
          width={Y_AXIS_WIDTH}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          domain={['auto', 'auto']}
          tickFormatter={(value: number) => formatValue(metric, value)}
        />
        <Tooltip
          isAnimationActive={false}
          content={<Chart.TooltipContent />}
          labelFormatter={(day) => (typeof day === 'string' ? formatUtcDay(day) : '')}
          formatter={(value, name, item) => [
            formatValue(metric, Number(value)),
            name === 'previous' ? `${previousLabel}: ${formatUtcDay(readText(item.payload, 'previousDate'))}` : currentLabel,
          ]}
        />
        <Legend content={<Chart.LegendContent />} wrapperStyle={{ paddingTop: 12 }} />
        <Area
          dataKey="current"
          name="current"
          type="monotone"
          stroke="var(--color-current)"
          fill="var(--color-current)"
          fillOpacity={FILL_OPACITY}
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="previous"
          name="previous"
          type="monotone"
          stroke="var(--color-previous)"
          strokeWidth={2}
          strokeDasharray="4 4"
          dot={false}
        />
      </ComposedChart>
    </Chart.Root>
  );
}

/** The main chart: the chosen metric over the span, and the span before it. The metric comes from the URL. */
export function RevenueCard({ data }: { data: DashboardData | null }): React.JSX.Element {
  const [metric, selectMetric] = useDashboardMetric();
  if (data === null) {
    return (
      <ChartCardSkeleton
        title={TITLES[metric]}
        description={DESCRIPTION}
        action={<MetricToggle metric={metric} onSelect={selectMetric} />}
        height="lg"
        span={SPAN}
      />
    );
  }
  return (
    <Grid.Item span={SPAN} render={<Card.Root size="md" />}>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>{TITLES[metric]}</Card.Title>
          <Card.Description>{DESCRIPTION}</Card.Description>
        </Card.HeaderContent>
        <Card.HeaderAction>
          <MetricToggle metric={metric} onSelect={selectMetric} />
        </Card.HeaderAction>
      </Card.Header>
      <Card.Content>
        <RevenueChart data={data} metric={metric} />
      </Card.Content>
    </Grid.Item>
  );
}
