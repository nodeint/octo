import { Card } from '@workspace/ds/card';
import { Grid } from '@workspace/ds/grid';
import { Skeleton } from '@workspace/ds/skeleton';
import { Text } from '@workspace/ds/text';

import { formatMoney } from '../../plans/model/plan-money';
import type { DashboardData } from '../model/dashboard';
import type { Kpi, KpiSet } from '../model/kpi';
import { describeRange } from '../model/range-label';
import { KpiChangeText } from './kpi-change';
import { KpiTrend } from './kpi-trend';

const NO_VALUE = '—';
const CHURN_DECIMALS = 1;

const integers = new Intl.NumberFormat('en-US');

type CardSpec = Readonly<{
  key: keyof KpiSet
  title: string
  format: (value: number) => string
  isRiseGood: boolean
}>;

const CARDS: readonly CardSpec[] = [
  { key: 'mrr', title: 'MRR', format: formatMoney, isRiseGood: true },
  { key: 'active', title: 'Active subscriptions', format: (value) => integers.format(value), isRiseGood: true },
  { key: 'newCustomers', title: 'New customers', format: (value) => integers.format(value), isRiseGood: true },
  { key: 'churn', title: 'Monthly churn', format: (value) => `${value.toFixed(CHURN_DECIMALS)}%`, isRiseGood: false },
];

type KpiCardProps = Readonly<{ spec: CardSpec, kpi: Kpi, data: DashboardData }>;

function KpiCard({ spec, kpi, data }: KpiCardProps): React.JSX.Element {
  return (
    <Card.Root size="md">
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>{spec.title}</Card.Title>
          <Card.Description>{describeRange(data.range)}</Card.Description>
          <Text variant="title-lg" numeric>{kpi.value === null ? NO_VALUE : spec.format(kpi.value)}</Text>
          <KpiChangeText
            change={kpi.change}
            isRiseGood={spec.isRiseGood}
            comparison={`vs previous ${data.range.days} days`}
          />
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content>
        <KpiTrend trend={kpi.trend} />
      </Card.Content>
    </Card.Root>
  );
}

function KpiCardSkeleton({ title }: { title: string }): React.JSX.Element {
  return (
    <Card.Root size="md">
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>{title}</Card.Title>
          <Card.Description><Skeleton shape="text" chars={12} /></Card.Description>
          <Text variant="title-lg" numeric><Skeleton shape="text" chars={6} /></Text>
          <Text variant="caption"><Skeleton shape="text" chars={16} /></Text>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content>
        <Skeleton height="xs" />
      </Card.Content>
    </Card.Root>
  );
}

type KpiCardsProps = Readonly<{
  /** `null` until the first load finishes. */
  data: DashboardData | null
}>;

/** MRR, active subscriptions, new customers and monthly churn, each against the span before. */
export function KpiCards({ data }: KpiCardsProps): React.JSX.Element {
  return (
    <Grid columns={{ base: 1, sm: 2, lg: 4 }} gap="md">
      {CARDS.map((spec) => (
        data === null
          ? <KpiCardSkeleton key={spec.key} title={spec.title} />
          : <KpiCard key={spec.key} spec={spec} kpi={data.kpis[spec.key]} data={data} />
      ))}
    </Grid>
  );
}
