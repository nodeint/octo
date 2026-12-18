import { Item } from '@workspace/ds/item';
import { LinkButton } from '@workspace/ds/link-button';
import { Text } from '@workspace/ds/text';
import { Link } from 'react-router';

import { InvoiceStatusBadge } from '../../billing/components/invoice-status-badge';
import type { InvoiceRow } from '../../billing/model/invoice-query';
import { formatMoney } from '../../plans/model/plan-money';
import { formatDay } from '../../users/model/user-time';
import type { DashboardData } from '../model/dashboard';
import { ListCard, ListCardSkeleton, ListEmptyText, ListRows } from './list-card';

/**
 * Rem held for each row, so the card is as tall loading, full or empty.
 * A row is 55 px.
 */
const ROW_REM = 3.75;
const TITLE = 'Recent invoices';
const DESCRIPTION = 'The five newest, whatever the range.';
const SPAN = 'full';
const INVOICE_ROWS = 5;

function InvoiceRowItem({ invoice }: { invoice: InvoiceRow }): React.JSX.Element {
  return (
    <Item.Root>
      <Item.Content>
        <Item.Title>{invoice.number}</Item.Title>
        <Item.Description><Text variant="description" overflow="truncate" title={invoice.orgName}>{invoice.orgName}</Text></Item.Description>
      </Item.Content>
      <Item.Actions>
        <InvoiceStatusBadge status={invoice.status} />
        <Text variant="body-sm" emphasis="muted">{formatDay(invoice.issuedAt)}</Text>
        <Text variant="body-sm" numeric>{formatMoney(invoice.amount)}</Text>
      </Item.Actions>
    </Item.Root>
  );
}

/** The five newest invoices, with a link to the full list. */
export function RecentInvoicesCard({ data }: { data: DashboardData | null }): React.JSX.Element {
  if (data === null) {
    return (
      <ListCardSkeleton
        title={TITLE}
        description={DESCRIPTION}
        span={SPAN}
        rows={INVOICE_ROWS}
        rowRem={ROW_REM}
        footerLines={1}
      />
    );
  }
  const { invoices } = data;
  return (
    <ListCard
      title={TITLE}
      description={DESCRIPTION}
      span={SPAN}
      rows={INVOICE_ROWS}
      rowRem={ROW_REM}
      footer={<LinkButton render={<Link to="/admin/invoices" />}>View all invoices</LinkButton>}
    >
      {invoices.length === 0
        ? <ListEmptyText label={TITLE}>No invoices yet.</ListEmptyText>
        : (
            <ListRows label={TITLE}>
              {invoices.map((invoice) => <InvoiceRowItem key={invoice.id} invoice={invoice} />)}
            </ListRows>
          )}
    </ListCard>
  );
}
