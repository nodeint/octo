import { Avatar } from '@workspace/ds/avatar';
import { Badge } from '@workspace/ds/badge';
import { Card } from '@workspace/ds/card';
import { Flex } from '@workspace/ds/flex';
import { Grid } from '@workspace/ds/grid';
import { Icon } from '@workspace/ds/icon';
import { Skeleton } from '@workspace/ds/skeleton';
import { Table } from '@workspace/ds/table';
import { Text } from '@workspace/ds/text';
import { Link } from 'react-router';

import { toInitials } from '../../organizations/model/organization';
import { formatRelative } from '../../users/model/user-time';
import type { ActivityItem, ActivityKind } from '../model/activity';
import type { OperationsData } from '../model/dashboard';

const TITLE = 'Recent activity';
const DESCRIPTION = 'Sample events, newest first.';
const SPAN = { base: 1, lg: 2 } as const;
const SKELETON_ROWS = 5;
const CHARS_EVENT = 16;
const CHARS_NAME = 14;
const CHARS_TIME = 8;

type EventTone = 'destructive' | 'warning' | 'info' | 'success' | 'base';

const EVENTS: Readonly<Record<ActivityKind, Readonly<{ icon: Icon.Name, text: string, tone: EventTone }>>> = {
  payment_failed: { icon: 'triangle-alert', text: 'Payment failed', tone: 'destructive' },
  trial_started: { icon: 'sparkles', text: 'Started a trial', tone: 'info' },
  plan_changed: { icon: 'refresh-cw', text: 'Changed plan', tone: 'base' },
  subscription_started: { icon: 'circle-check', text: 'Started a subscription', tone: 'success' },
  subscription_canceled: { icon: 'x', text: 'Canceled the subscription', tone: 'warning' },
  organization_suspended: { icon: 'octagon-x', text: 'Was suspended', tone: 'warning' },
};

function ActivityRow({ item, now }: { item: ActivityItem, now: number }): React.JSX.Element {
  const event = EVENTS[item.kind];
  return (
    <Table.Row>
      <Table.Cell>
        <Flex gap="sm" align="center">
          <Avatar.Root>
            <Avatar.Fallback tone={item.orgColor}>{toInitials(item.orgName)}</Avatar.Fallback>
          </Avatar.Root>
          <Link to={`/admin/organizations/${item.orgId}`}>
            <Text variant="body-sm" overflow="no-wrap">{item.orgName}</Text>
          </Link>
        </Flex>
      </Table.Cell>
      <Table.Cell>
        <Badge tone={event.tone} emphasis="solid-subtle">
          <Icon name={event.icon} /> {event.text}
        </Badge>
      </Table.Cell>
      <Table.Cell textAlign="end">
        <Text variant="body-sm" emphasis="muted" overflow="no-wrap">{formatRelative(item.occurredAt, now)}</Text>
      </Table.Cell>
    </Table.Row>
  );
}

function SkeletonRow(): React.JSX.Element {
  return (
    <Table.Row>
      <Table.Cell>
        <Flex gap="sm" align="center">
          <Avatar.Root><Skeleton shape="circle" /></Avatar.Root>
          <Skeleton shape="text" chars={CHARS_NAME} />
        </Flex>
      </Table.Cell>
      <Table.Cell><Skeleton shape="text" chars={CHARS_EVENT} /></Table.Cell>
      <Table.Cell textAlign="end"><Skeleton shape="text" chars={CHARS_TIME} /></Table.Cell>
    </Table.Row>
  );
}

function ActivityTable({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <Table.Container bordered={false}>
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.Head>Organization</Table.Head>
            <Table.Head>Event</Table.Head>
            <Table.Head textAlign="end">When</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>{children}</Table.Body>
      </Table.Root>
    </Table.Container>
  );
}

function ActivityBody({ data }: { data: OperationsData | null }): React.JSX.Element {
  if (data === null) {
    return (
      <ActivityTable>
        {Array.from({ length: SKELETON_ROWS }, (_, index) => <SkeletonRow key={index} />)}
      </ActivityTable>
    );
  }
  if (data.activity.length === 0) {
    return <Text variant="body-sm" emphasis="muted">No activity yet.</Text>;
  }
  const now = Date.parse(data.generatedAt);
  return (
    <ActivityTable>
      {data.activity.map((item) => <ActivityRow key={item.id} item={item} now={now} />)}
    </ActivityTable>
  );
}

/** The eight newest sample events. The app has no event log, so actions in it add none. */
export function ActivityCard({ data }: { data: OperationsData | null }): React.JSX.Element {
  return (
    <Grid.Item span={SPAN} render={<Card.Root size="md" />}>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>{TITLE}</Card.Title>
          <Card.Description>{DESCRIPTION}</Card.Description>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content bleed={['x', 'bottom']}>
        <ActivityBody data={data} />
      </Card.Content>
    </Grid.Item>
  );
}
