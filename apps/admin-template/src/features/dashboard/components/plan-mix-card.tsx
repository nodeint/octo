import { Card } from '@workspace/ds/card';
import { Chart, type ChartConfig } from '@workspace/ds/chart';
import { DescriptionList } from '@workspace/ds/description-list';
import { Dot } from '@workspace/ds/dot';
import { Flex } from '@workspace/ds/flex';
import { Grid } from '@workspace/ds/grid';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { Pie, PieChart, Tooltip } from 'recharts';

import { formatMoney } from '../../plans/model/plan-money';
import type { OverviewData } from '../model/dashboard';
import { MAX_SLICES, type PlanMix } from '../model/plan-mix';
import { ChartCardSkeleton } from './chart-card-skeleton';

const TITLE = 'Plan mix';
const SPAN = 1;
const DESCRIPTION = 'Subscribers per plan now, whatever the range.';
const INNER_RADIUS = '55%';
/** The list area always holds the most rows a mix can have, so the card keeps its height in every state. */
const LIST_ROWS = MAX_SLICES;
const FILLER_ROWS = Array.from({ length: LIST_ROWS }, (_, index) => index);

const integers = new Intl.NumberFormat('en-US');

function toConfig(mix: PlanMix): ChartConfig {
  const config: ChartConfig = {};
  for (const [index, slice] of mix.slices.entries()) {
    config[slice.key] = { label: slice.name, color: `var(--chart-${index + 1})` };
  }
  return config;
}

function toRow(slice: PlanMix['slices'][number]): Record<string, string | number> {
  return { ...slice, fill: `var(--color-${slice.key})` };
}

function toRows(mix: PlanMix): readonly Record<string, string | number>[] {
  return mix.slices.map(toRow);
}

function PlanMixChart({ mix }: { mix: PlanMix }): React.JSX.Element {
  const config = React.useMemo(() => toConfig(mix), [mix]);
  const rows = React.useMemo(() => toRows(mix), [mix]);
  return (
    <Chart.Root config={config} height="sm" role="group" aria-label="Subscribers per plan">
      <PieChart>
        <Tooltip isAnimationActive={false} content={<Chart.TooltipContent nameKey="key" hideLabel />} />
        <Pie data={[...rows]} dataKey="subscribers" nameKey="key" innerRadius={INNER_RADIUS} />
      </PieChart>
    </Chart.Root>
  );
}

/** Subscribers per plan right now, and each plan's MRR. It ignores the range. */
export function PlanMixCard({ data }: { data: OverviewData | null }): React.JSX.Element {
  if (data === null) {
    return <ChartCardSkeleton title={TITLE} description={DESCRIPTION} height="sm" span={SPAN} listRows={LIST_ROWS} />;
  }
  const { planMix } = data;
  return (
    <Grid.Item span={SPAN} render={<Card.Root size="md" />}>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>{TITLE}</Card.Title>
          <Card.Description>{DESCRIPTION}</Card.Description>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content>
        <Stack gap="md">
          {planMix.slices.length === 0
            ? (
                <Flex height="sm" align="center" justify="center">
                  <Text variant="body-sm" emphasis="muted">No subscribers yet.</Text>
                </Flex>
              )
            : <PlanMixChart mix={planMix} />}
          <DescriptionList.Root size="sm">
            {planMix.slices.map((slice, index) => (
              <DescriptionList.Item key={slice.key}>
                <DescriptionList.Label emphasis="strong">
                  <Dot style={{ backgroundColor: `var(--chart-${index + 1})` }} />
                  <Text overflow="truncate" emphasis="subtle" >{slice.name}</Text>
                </DescriptionList.Label>
                <DescriptionList.Value numeric>
                  {integers.format(slice.subscribers)} · {formatMoney(slice.mrr)}/mo
                </DescriptionList.Value>
              </DescriptionList.Item>
            ))}
            {FILLER_ROWS.slice(planMix.slices.length).map((row) => (
              <DescriptionList.Item key={`filler-${row}`} aria-hidden>
                <DescriptionList.Label>{'\u00a0'}</DescriptionList.Label>
              </DescriptionList.Item>
            ))}
          </DescriptionList.Root>
        </Stack>
      </Card.Content>
    </Grid.Item>
  );
}
