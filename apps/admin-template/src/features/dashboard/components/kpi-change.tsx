import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { getChangeDirection, type KpiChange } from '../model/kpi';

const DECIMALS = 1;

type KpiChangeTextProps = Readonly<{
  change: KpiChange
  /** Whether a rise is good news: churn rising is not. */
  isRiseGood: boolean
  /** "vs previous 30 days". */
  comparison: string
}>;

function describeChange(change: NonNullable<KpiChange>, direction: 'up' | 'down'): string {
  const sign = direction === 'up' ? '+' : '-';
  const amount = Math.abs(change.amount).toFixed(DECIMALS);
  return change.unit === 'percent' ? `${sign}${amount}%` : `${sign}${amount} pts`;
}

/** How a KPI moved. An icon, a sign and text say it, so color is never the only signal. */
export function KpiChangeText({ change, isRiseGood, comparison }: KpiChangeTextProps): React.JSX.Element {
  const direction = getChangeDirection(change);
  if (change === null || direction === null) {
    return <Text variant="caption" emphasis="muted">No earlier data</Text>;
  }
  if (direction === 'flat') {
    return (
      <Stack orientation="horizontal" gap="xs" wrap>
        <Text variant="caption" emphasis="subtle"><Icon name="minus" size="xs" /> No change</Text>
        <Text variant="caption" emphasis="muted">{comparison}</Text>
      </Stack>
    );
  }
  const tone = (direction === 'up') === isRiseGood ? 'success' : 'destructive';
  const name: Icon.Name = direction === 'up' ? 'arrow-up' : 'arrow-down';
  return (
    <Stack orientation="horizontal" gap="xs" wrap>
      <Text variant="caption" tone={tone}>
        <Icon name={name} size="xs" /> {describeChange(change, direction)}
      </Text>
      <Text variant="caption" emphasis="muted">{comparison}</Text>
    </Stack>
  );
}
