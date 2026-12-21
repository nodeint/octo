import { Avatar } from '@workspace/ds/avatar';
import { Badge } from '@workspace/ds/badge';
import { Card } from '@workspace/ds/card';
import { Flex } from '@workspace/ds/flex';
import { Grid } from '@workspace/ds/grid';
import { LinkButton } from '@workspace/ds/link-button';
import { Skeleton } from '@workspace/ds/skeleton';
import { Table } from '@workspace/ds/table';
import { Text } from '@workspace/ds/text';
import { Link } from 'react-router';

import { toInitials } from '../../organizations/model/organization';
import { formatMoney } from '../../plans/model/plan-money';
import { formatDay } from '../../users/model/user-time';
import { type Attention, type AttentionReason } from '../model/attention';
import type { OperationsData } from '../model/dashboard';

const TITLE = 'Needs attention';
const DESCRIPTION = 'Organizations to look at now, most urgent first.';
const SPAN = { base: 1, lg: 2 } as const;
const SKELETON_ROWS = 4;
const CHARS_NAME = 16;
const CHARS_REASON = 12;
const CHARS_CELL = 8;
const NONE = '—';

const REASONS: Readonly<Record<AttentionReason, Readonly<{ label: string, tone: 'warning' | 'info' | 'base' }>>> = {
  past_due: { label: 'Past due', tone: 'warning' },
  trial_ending: { label: 'Trial ending', tone: 'info' },
  trial_ended: { label: 'Trial ended', tone: 'info' },
  suspended: { label: 'Suspended', tone: 'base' },
};

/** Links to the lists the counts cover. The counts are of every match, not of the rows below. */
function AttentionLinks({ counts }: { counts: Attention['counts'] }): React.JSX.Element {
  return (
    <Flex gap="md" wrap="wrap">
      <LinkButton render={<Link to="/admin/billing?status=past_due" />}>Past due ({counts.pastDue})</LinkButton>
      <LinkButton render={<Link to="/admin/billing?status=trialing" />}>Trialing ({counts.trialing})</LinkButton>
      <LinkButton render={<Link to="/admin/organizations?status=suspended" />}>
        Suspended ({counts.suspended})
      </LinkButton>
    </Flex>
  );
}

function AttentionRow({ row }: { row: Attention['rows'][number] }): React.JSX.Element {
  return (
    <Table.Row>
      <Table.Cell>
        <Flex gap="sm" align="center">
          <Avatar.Root>
            <Avatar.Fallback tone={row.color}>{toInitials(row.name)}</Avatar.Fallback>
          </Avatar.Root>
          <Link to={`/admin/organizations/${row.orgId}`}><Text variant="body-sm" overflow="no-wrap">{row.name}</Text></Link>
        </Flex>
      </Table.Cell>
      <Table.Cell>
        <Flex gap="xs" wrap="wrap">
          {row.reasons.map((reason) => (
            <Badge key={reason} tone={REASONS[reason].tone} emphasis="solid-subtle">{REASONS[reason].label}</Badge>
          ))}
        </Flex>
      </Table.Cell>
      <Table.Cell><Text variant="body-sm" overflow="no-wrap">{row.planName ?? NONE}</Text></Table.Cell>
      <Table.Cell textAlign="end">
        <Text variant="body-sm" numeric overflow="no-wrap">{row.mrr === 0 ? NONE : `${formatMoney(row.mrr)}/mo`}</Text>
      </Table.Cell>
      <Table.Cell textAlign="end">
        <Text variant="body-sm" numeric overflow="no-wrap">{row.periodEnd === null ? NONE : formatDay(row.periodEnd)}</Text>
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
      <Table.Cell><Skeleton shape="text" chars={CHARS_REASON} /></Table.Cell>
      <Table.Cell><Skeleton shape="text" chars={CHARS_CELL} /></Table.Cell>
      <Table.Cell textAlign="end"><Skeleton shape="text" chars={CHARS_CELL} /></Table.Cell>
      <Table.Cell textAlign="end"><Skeleton shape="text" chars={CHARS_CELL} /></Table.Cell>
    </Table.Row>
  );
}

function AttentionTable({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <Table.Container bordered={false}>
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.Head>Organization</Table.Head>
            <Table.Head>Reasons</Table.Head>
            <Table.Head>Plan</Table.Head>
            <Table.Head textAlign="end">MRR</Table.Head>
            <Table.Head textAlign="end">Ends</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>{children}</Table.Body>
      </Table.Root>
    </Table.Container>
  );
}

function AttentionBody({ attention }: { attention: Attention | undefined }): React.JSX.Element {
  if (attention === undefined) {
    return (
      <AttentionTable>
        {Array.from({ length: SKELETON_ROWS }, (_, index) => <SkeletonRow key={index} />)}
      </AttentionTable>
    );
  }
  if (attention.rows.length === 0) {
    return <Text variant="body-sm" emphasis="muted">Nothing needs attention.</Text>;
  }
  return <AttentionTable>{attention.rows.map((row) => <AttentionRow key={row.orgId} row={row} />)}</AttentionTable>;
}

/** Up to six organizations that are past due, in a trial that is ending or ended, or suspended. */
export function AttentionCard({ data }: { data: OperationsData | null }): React.JSX.Element {
  const attention = data?.attention;
  return (
    <Grid.Item span={SPAN} render={<Card.Root size="md" />}>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>{TITLE}</Card.Title>
          <Card.Description>{DESCRIPTION}</Card.Description>
        </Card.HeaderContent>
        {attention === undefined
          ? null
          : <Card.HeaderAction><AttentionLinks counts={attention.counts} /></Card.HeaderAction>}
      </Card.Header>
      <Card.Content bleed={['x', 'bottom']}>
        <AttentionBody attention={attention} />
      </Card.Content>
    </Grid.Item>
  );
}
