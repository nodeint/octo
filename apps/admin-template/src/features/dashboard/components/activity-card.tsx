import { Icon } from '@workspace/ds/icon';
import { Item } from '@workspace/ds/item';
import { Text } from '@workspace/ds/text';
import { Link } from 'react-router';

import { formatRelative } from '../../users/model/user-time';
import { ACTIVITY_LIMIT, type ActivityItem, type ActivityKind } from '../model/activity';
import type { DashboardData } from '../model/dashboard';
import { ListCard, ListCardSkeleton, ListEmptyText, ListRows } from './list-card';

/** Rem held for each row, so the card is as tall loading, full or empty. A row is 55 px. */
const ROW_REM = 3.75;
const TITLE = 'Recent activity';
const DESCRIPTION = 'Sample events, whatever the range.';
const SPAN = { base: 1, lg: 2 } as const;

const EVENTS: Readonly<Record<ActivityKind, Readonly<{ icon: Icon.Name, text: string }>>> = {
  payment_failed: { icon: 'triangle-alert', text: 'A payment failed' },
  trial_started: { icon: 'sparkles', text: 'Started a trial' },
  plan_changed: { icon: 'refresh-cw', text: 'Changed plan' },
  subscription_started: { icon: 'circle-check', text: 'Started a subscription' },
  subscription_canceled: { icon: 'x', text: 'Canceled the subscription' },
  organization_suspended: { icon: 'octagon-x', text: 'Was suspended' },
};

function ActivityRow({ item, now }: { item: ActivityItem, now: number }): React.JSX.Element {
  return (
    <Item.Root>
      <Icon name={EVENTS[item.kind].icon} />
      <Item.Content>
        <Item.Title>
          <Item.Trigger render={<Link to={`/admin/organizations/${item.orgId}`} />}>{item.orgName}</Item.Trigger>
        </Item.Title>
        <Item.Description>{EVENTS[item.kind].text}</Item.Description>
      </Item.Content>
      <Item.Actions>
        <Text variant="caption" emphasis="muted">{formatRelative(item.occurredAt, now)}</Text>
      </Item.Actions>
    </Item.Root>
  );
}

/** The eight newest sample events. The app has no event log, so actions in it add none. */
export function ActivityCard({ data }: { data: DashboardData | null }): React.JSX.Element {
  if (data === null) {
    return (
      <ListCardSkeleton title={TITLE} description={DESCRIPTION} span={SPAN} rows={ACTIVITY_LIMIT} rowRem={ROW_REM} />
    );
  }
  const now = Date.parse(data.generatedAt);
  const { activity } = data;
  return (
    <ListCard title={TITLE} description={DESCRIPTION} span={SPAN} rows={ACTIVITY_LIMIT} rowRem={ROW_REM}>
      {activity.length === 0
        ? <ListEmptyText label={TITLE}>No activity yet.</ListEmptyText>
        : (
            <ListRows label={TITLE}>
              {activity.map((item) => <ActivityRow key={item.id} item={item} now={now} />)}
            </ListRows>
          )}
    </ListCard>
  );
}
