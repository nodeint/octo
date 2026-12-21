import { Badge } from '@workspace/ds/badge';
import type { Dot } from '@workspace/ds/dot';
import { Empty } from '@workspace/ds/empty';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';
import { Table } from '@workspace/ds/table';
import { Text } from '@workspace/ds/text';
import { Link } from 'react-router';

import { formatDateTime, formatRelative } from '../../users/model/user-time';
import { ACTIVITY_STATE_LABELS, type ActivityEntry, type ActivityState } from '../model/activity';
import { CONVERSATION_PATH } from '../model/paths';
import { PageHeader } from './page-header';

const TONES: Readonly<Record<ActivityState, Dot.Tone>> = {
  rejected: 'base',
  waiting: 'info',
  running: 'info',
  done: 'success',
  failed: 'destructive',
  'not-run': 'warning',
};

function StateCell({ entry }: { entry: ActivityEntry }): React.JSX.Element {
  return (
    <Stack gap="xxs" align="start">
      <Badge tone={TONES[entry.state]} emphasis="solid-subtle">{ACTIVITY_STATE_LABELS[entry.state]}</Badge>
      {entry.error === null ? null : <Text variant="caption" emphasis="muted">{entry.error}</Text>}
    </Stack>
  );
}

function ConversationCell({ conversationId }: { conversationId: string | null }): React.JSX.Element {
  return conversationId === null
    ? <Text variant="body-sm" emphasis="muted">Deleted</Text>
    : <Text variant="body-sm" render={<Link to={`${CONVERSATION_PATH}/${conversationId}`} />}>Open</Text>;
}

function EntryRow({ entry, now }: { entry: ActivityEntry, now: number }): React.JSX.Element {
  return (
    <Table.Row>
      <Table.Cell><Text variant="body-sm" title={formatDateTime(entry.decidedAt)}>{formatRelative(entry.decidedAt, now)}</Text></Table.Cell>
      <Table.Cell>{entry.approver}</Table.Cell>
      <Table.Cell>
        <Stack gap="xxs">
          <Text variant="label" render={<Link to={entry.target.to} />}>{entry.target.label}</Text>
          <Text variant="caption" emphasis="muted">{entry.operation}</Text>
        </Stack>
      </Table.Cell>
      <Table.Cell><StateCell entry={entry} /></Table.Cell>
      <Table.Cell>{entry.finishedAt === null ? '—' : formatDateTime(entry.finishedAt)}</Table.Cell>
      <Table.Cell><ConversationCell conversationId={entry.conversationId} /></Table.Cell>
    </Table.Row>
  );
}

function NoActivity(): React.JSX.Element {
  return (
    <Empty.Root bordered={false} width="full" py="2xl">
      <Empty.Media size="md"><Icon name="history" /></Empty.Media>
      <Empty.Header>
        <Empty.Title>No decisions yet</Empty.Title>
        <Empty.Description>Approve or reject a change the assistant proposes, and it is listed here.</Empty.Description>
      </Empty.Header>
    </Empty.Root>
  );
}

type ActivityViewProps = Readonly<{ entries: readonly ActivityEntry[], now: number }>;

/** Every change the admin approved or rejected, from the moment of the decision. */
export function ActivityView({ entries, now }: ActivityViewProps): React.JSX.Element {
  return (
    <Stack gap="xl">
      <PageHeader title="Activity" description="Every change you approved or rejected, and how it ended." />
      {entries.length === 0 ? <NoActivity /> : <ActivityTable entries={entries} now={now} />}
    </Stack>
  );
}

function ActivityTable({ entries, now }: ActivityViewProps): React.JSX.Element {
  return (
    <Table.Container>
      <Table.Root>
        <Table.Caption>Approved and rejected changes, the latest first</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.Head>Decided</Table.Head>
            <Table.Head>Approver</Table.Head>
            <Table.Head>Change</Table.Head>
            <Table.Head>State</Table.Head>
            <Table.Head>Finished</Table.Head>
            <Table.Head>Conversation</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {entries.map((entry) => <EntryRow key={entry.id} entry={entry} now={now} />)}
        </Table.Body>
      </Table.Root>
    </Table.Container>
  );
}
