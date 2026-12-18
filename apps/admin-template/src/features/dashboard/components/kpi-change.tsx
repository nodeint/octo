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
  if (change.unit === 'points') {
    return `${sign}${amount} pts`;
  }
  const percent = `${sign}${amount}%`;
  return change.difference === undefined ? percent : `${change.difference > 0 ? '+' : '-'}${Math.abs(change.difference)} (${percent})`;
}

function directionIcon(direction: 'up' | 'down'): Icon.Name {
  return direction === 'up' ? 'arrow-up' : 'arrow-down';
}

/** How a KPI moved. An icon, a sign and text say it, so color is never the only signal. */
export function KpiChangeText({ change, isRiseGood, comparison }: KpiChangeTextProps): React.JSX.Element {
  const direction = getChangeDirection(change);
  if (change === null || direction === null) {
    return <Text variant="caption" emphasis="muted">No earlier data</Text>;
  }
  const isFlat = direction === 'flat';
  const isGood = (direction === 'up') === isRiseGood;
  const tone = isGood ? 'success' : 'destructive';
  const emphasis = isFlat ? 'subtle' : undefined;
  const icon: Icon.Name = isFlat ? 'minus' : directionIcon(direction);
  const text = isFlat ? 'No change' : describeChange(change, direction);
  return (
    <Stack orientation="horizontal" gap="xs" align="center" wrap>
      <Stack orientation="horizontal" gap="xxs" align="center">
        <Icon name={icon} size="xs" tone={isFlat ? undefined : tone} emphasis={emphasis} />
        <Text variant="caption" tone={isFlat ? undefined : tone} emphasis={emphasis}>{text}</Text>
      </Stack>
      <Text variant="caption" emphasis="muted">{comparison}</Text>
    </Stack>
  );
}
