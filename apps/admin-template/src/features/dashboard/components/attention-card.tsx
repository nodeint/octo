import { Avatar } from '@workspace/ds/avatar';
import { Badge } from '@workspace/ds/badge';
import { Flex } from '@workspace/ds/flex';
import { Item } from '@workspace/ds/item';
import { LinkButton } from '@workspace/ds/link-button';
import { Link } from 'react-router';

import { toInitials } from '../../organizations/model/organization';
import { type Attention, type AttentionReason, MAX_ATTENTION_ROWS } from '../model/attention';
import type { DashboardData } from '../model/dashboard';
import { ListCard, ListCardSkeleton, ListEmptyText, ListRows } from './list-card';

/**
 * Rem held for each row, so the card is as tall loading, full or empty.
 * A row whose three badges wrap to three lines is 102 px plus its gap, the tallest; a row with one line is 54 px.
 */
const ROW_REM = 6.75;
const TITLE = 'Needs attention';
const DESCRIPTION = 'Organizations to look at now, whatever the range.';
const SPAN = 1;
const FOOTER_LINES = 3;

const REASONS: Readonly<Record<AttentionReason, Readonly<{ label: string, tone: 'warning' | 'info' | 'base' }>>> = {
  past_due: { label: 'Past due', tone: 'warning' },
  trial_ending: { label: 'Trial ending', tone: 'info' },
  trial_ended: { label: 'Trial ended', tone: 'info' },
  suspended: { label: 'Suspended', tone: 'base' },
};

function AttentionRow({ row }: { row: Attention['rows'][number] }): React.JSX.Element {
  return (
    <Item.Root>
      <Avatar.Root>
        <Avatar.Fallback tone={row.color}>{toInitials(row.name)}</Avatar.Fallback>
      </Avatar.Root>
      <Item.Content>
        <Item.Title>
          <Item.Trigger render={<Link to={`/admin/organizations/${row.orgId}`} />}>{row.name}</Item.Trigger>
        </Item.Title>
        <Flex gap="xs" wrap="wrap">
          {row.reasons.map((reason) => (
            <Badge key={reason} tone={REASONS[reason].tone} emphasis="solid-subtle">{REASONS[reason].label}</Badge>
          ))}
        </Flex>
      </Item.Content>
    </Item.Root>
  );
}

function AttentionFooter({ counts }: { counts: Attention['counts'] }): React.JSX.Element {
  return (
    <Flex direction="column" align="flex-start" gap="xs">
      <LinkButton render={<Link to="/admin/billing?status=past_due" />}>Past due ({counts.pastDue})</LinkButton>
      <LinkButton render={<Link to="/admin/billing?status=trialing" />}>Trialing ({counts.trialing})</LinkButton>
      <LinkButton render={<Link to="/admin/organizations?status=suspended" />}>
        Suspended ({counts.suspended})
      </LinkButton>
    </Flex>
  );
}

/** Up to six organizations that are past due, in a trial that is ending or ended, or suspended. */
export function AttentionCard({ data }: { data: DashboardData | null }): React.JSX.Element {
  if (data === null) {
    return (
      <ListCardSkeleton
        title={TITLE}
        description={DESCRIPTION}
        span={SPAN}
        rows={MAX_ATTENTION_ROWS}
        rowRem={ROW_REM}
        footerLines={FOOTER_LINES}
      />
    );
  }
  const { rows, counts } = data.attention;
  return (
    <ListCard
      title={TITLE}
      description={DESCRIPTION}
      span={SPAN}
      rows={MAX_ATTENTION_ROWS}
      rowRem={ROW_REM}
      footer={<AttentionFooter counts={counts} />}
    >
      {rows.length === 0
        ? <ListEmptyText label={TITLE}>Nothing needs attention</ListEmptyText>
        : <ListRows label={TITLE}>{rows.map((row) => <AttentionRow key={row.orgId} row={row} />)}</ListRows>}
    </ListCard>
  );
}
