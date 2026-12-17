import { Card } from '@workspace/ds/card';
import { Grid } from '@workspace/ds/grid';
import { Skeleton } from '@workspace/ds/skeleton';
import { Text } from '@workspace/ds/text';

import { formatMoney } from '../../plans/model/plan-money';
import type { BillingStats as Stats } from '../model/subscription';

type StatsProps = Readonly<{
  /** `null` until the first load finishes. */
  stats: Stats | null
}>;

const TILES: readonly { label: string, description: string, read: (stats: Stats) => string }[] = [
  { label: 'MRR', description: 'Monthly recurring revenue', read: (stats) => formatMoney(stats.mrr) },
  { label: 'Active', description: 'Paying subscriptions', read: (stats) => String(stats.active) },
  { label: 'Trialing', description: 'In their trial', read: (stats) => String(stats.trialing) },
  { label: 'Past due', description: 'Payment overdue', read: (stats) => String(stats.pastDue) },
];

/** MRR and the number of subscriptions that are active, trialing or past due. */
export function BillingStats({ stats }: StatsProps): React.JSX.Element {
  return (
    <Grid columns={{ base: 2, lg: 4 }} gap="md" aria-busy={stats === null}>
      {TILES.map((tile) => (
        <Card.Root key={tile.label} size="md">
          <Card.Header>
            <Card.HeaderContent>
              <Card.Title>{tile.label}</Card.Title>
              <Card.Description>{tile.description}</Card.Description>
              <Text variant="title-lg" numeric>
                {stats === null ? <Skeleton shape="text" chars={4} /> : tile.read(stats)}
              </Text>
            </Card.HeaderContent>
          </Card.Header>
        </Card.Root>
      ))}
    </Grid>
  );
}
