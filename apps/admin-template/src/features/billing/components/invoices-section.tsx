import { Button } from '@workspace/ds/button';
import { DataTable } from '@workspace/ds/data-table';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';

import { TableContent } from '../../../components/table-content';
import { usePagedTable } from '../../../lib/use-paged-table';
import { OptionSelect, type SelectOption } from '../../users/shared/option-select';
import type { BillingDataState } from '../hooks/use-billing-data';
import type { BillingList } from '../hooks/use-billing-list';
import type { InvoiceRow } from '../model/billing-query';
import { INVOICE_STATUS_LABELS, INVOICE_STATUSES, type InvoiceStatus } from '../model/invoice';
import { BillingEmpty, LoadFailed } from './billing-empty';
import { INVOICES_COLUMNS } from './invoices-columns';

const STATUS_OPTIONS: readonly SelectOption<InvoiceStatus | 'all'>[] = [
  { label: 'All statuses', value: 'all' },
  ...INVOICE_STATUSES.map((status) => ({ label: INVOICE_STATUS_LABELS[status], value: status })),
];

const EMPTY_PAGE = { rows: [] as InvoiceRow[], total: 0, page: 1, pageCount: 1 };

type InvoicesSectionProps = Readonly<{
  result: BillingDataState
  list: BillingList
  onRetry: () => void
}>;

/** The status filter, the table of invoices and its pagination. */
export function InvoicesSection({ result, list, onRetry }: InvoicesSectionProps): React.JSX.Element {
  const { query, updateQuery } = list;
  const table = usePagedTable({
    columns: INVOICES_COLUMNS,
    page: result.data?.invoices ?? EMPTY_PAGE,
    pageSize: query.pageSize,
    getRowId: (row) => row.id,
    onPageChange: (page, pageSize) => updateQuery({ page, pageSize }),
  });
  const empty = result.data === null
    ? null
    : <BillingEmpty kind="invoices" hasFilters={list.hasInvoiceFilters} onClear={list.clearFilters} />;

  return (
    <DataTable.Root table={table} loading={result.status === 'loading' || result.status === 'refreshing'}>
      <Stack gap="lg">
        <Flex gap="sm" align="center" wrap="wrap">
          <OptionSelect
            options={STATUS_OPTIONS}
            value={query.invoiceStatus ?? 'all'}
            aria-label="Filter by status"
            width="sm"
            onValueChange={(status) => updateQuery({ invoiceStatus: status === 'all' ? null : status })}
          />
          {list.hasInvoiceFilters ? <Button variant="outline" onClick={list.clearFilters}><Icon name="x" /> Clear</Button> : null}
        </Flex>
        <TableContent empty={empty} failed={result.status === 'failed' ? <LoadFailed onRetry={onRetry} /> : null} />
      </Stack>
    </DataTable.Root>
  );
}
