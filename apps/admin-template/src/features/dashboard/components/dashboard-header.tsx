import { Button } from '@workspace/ds/button';
import { Header } from '@workspace/ds/header';
import { Icon } from '@workspace/ds/icon';
import { Spinner } from '@workspace/ds/spinner';
import { Text } from '@workspace/ds/text';

import type { UtcDay } from '../../../lib/utc-day';
import type { DashboardRange } from '../model/range';
import { RangeControls } from './range-controls';

const timeFormat = new Intl.DateTimeFormat('en-US', { timeStyle: 'short' });

export type DashboardControls = Readonly<{
  range: DashboardRange
  today: UtcDay
  /** When the data on screen was made, or `null` before the first load. */
  generatedAt: string | null
  isBusy: boolean
  onSelectRange: (range: DashboardRange) => void
  onRefresh: () => void
}>;

/** The page title, and the range, update time and refresh when `controls` is given. */
export function DashboardHeader({ controls }: { controls?: DashboardControls }): React.JSX.Element {
  return (
    <Header.Root size="lg">
      <Header.Content>
        <Header.Title>Dashboard</Header.Title>
        <Header.Description>How the business is doing.</Header.Description>
      </Header.Content>
      {controls === undefined
        ? null
        : (
            <Header.Action wrap align="start">
              <RangeControls range={controls.range} today={controls.today} onSelect={controls.onSelectRange} />
              {controls.generatedAt === null
                ? null
                : (
                    <Text variant="caption" emphasis="muted">
                      Updated {timeFormat.format(new Date(controls.generatedAt))}
                    </Text>
                  )}
              <Button variant="outline" disabled={controls.isBusy} onClick={controls.onRefresh}>
                {controls.isBusy ? <Spinner size="sm" /> : <Icon name="refresh-cw" />} Refresh
              </Button>
            </Header.Action>
          )}
    </Header.Root>
  );
}
