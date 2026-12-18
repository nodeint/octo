import { Avatar } from '@workspace/ds/avatar';
import { Item } from '@workspace/ds/item';
import { Text } from '@workspace/ds/text';
import { Link } from 'react-router';

import { toInitials } from '../../organizations/model/organization';
import { formatMoney } from '../../plans/model/plan-money';
import type { OperationsData } from '../model/dashboard';
import { TOP_ORGANIZATION_LIMIT, type TopOrganization } from '../model/top-organizations';
import { ListCard, ListCardSkeleton, ListEmptyText, ListRows } from './list-card';

/**
 * Rem held for each row, so the card is as tall loading, full or empty.
 * A row is 55 px.
 */
const ROW_REM = 3.75;
const TITLE = 'Top organizations';
const DESCRIPTION = 'By MRR now, whatever the range.';
const SPAN = 1;

function TopRow({ row }: { row: TopOrganization }): React.JSX.Element {
  return (
    <Item.Root>
      <Avatar.Root>
        <Avatar.Fallback tone={row.color}>{toInitials(row.name)}</Avatar.Fallback>
      </Avatar.Root>
      <Item.Content>
        <Item.Title>
          <Item.Trigger render={<Link to={`/admin/organizations/${row.orgId}`} />}>{row.name}</Item.Trigger>
        </Item.Title>
        <Item.Description><Text variant="description" overflow="truncate" title={row.planName}>{row.planName}</Text></Item.Description>
      </Item.Content>
      <Item.Actions>
        <Text variant="body-sm" numeric>{formatMoney(row.mrr)}/mo</Text>
      </Item.Actions>
    </Item.Root>
  );
}

/** The five organizations with the most MRR. One without MRR is left out. */
export function TopOrganizationsCard({ data }: { data: OperationsData | null }): React.JSX.Element {
  if (data === null) {
    return (
      <ListCardSkeleton
        title={TITLE}
        description={DESCRIPTION}
        span={SPAN}
        rows={TOP_ORGANIZATION_LIMIT}
        rowRem={ROW_REM}
      />
    );
  }
  const rows = data.topOrganizations;
  return (
    <ListCard title={TITLE} description={DESCRIPTION} span={SPAN} rows={TOP_ORGANIZATION_LIMIT} rowRem={ROW_REM}>
      {rows.length === 0
        ? <ListEmptyText label={TITLE}>No organization pays yet.</ListEmptyText>
        : <ListRows label={TITLE}>{rows.map((row) => <TopRow key={row.orgId} row={row} />)}</ListRows>}
    </ListCard>
  );
}
