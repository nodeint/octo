import { Box } from '@workspace/ds/box';
import { DataTable } from '@workspace/ds/data-table';
import { Stack } from '@workspace/ds/stack';

import { PAGE_SIZE_OPTIONS } from '../../../lib/list-query';
import type { OrganizationsData, OrganizationsDataState } from '../hooks/use-organizations-data';
import { LoadFailed, NoMatchingOrganizations, NoOrganizations } from './organizations-empty';

type OrganizationsContentProps = Readonly<{
  result: OrganizationsDataState
  onRetry: () => void
  onAdd: () => void
  onClear: () => void
  isBusy: boolean
}>;

type EmptyProps = Omit<OrganizationsContentProps, 'result' | 'onRetry'> & Readonly<{ data: OrganizationsData }>;

function OrganizationsEmpty({ data, onAdd, onClear, isBusy }: EmptyProps): React.JSX.Element {
  return data.counts.all === 0
    ? <NoOrganizations onAdd={onAdd} isBusy={isBusy} />
    : <NoMatchingOrganizations onClear={onClear} />;
}

/** The table and its pagination, or the error if the first load failed. Needs a surrounding `DataTable.Root`. */
export function OrganizationsContent(props: OrganizationsContentProps): React.JSX.Element {
  const { result, onRetry, onAdd, onClear, isBusy } = props;
  if (result.status === 'failed') {
    return <LoadFailed onRetry={onRetry} />;
  }
  const { data } = result;
  const empty = data === null
    ? null
    : <OrganizationsEmpty data={data} onAdd={onAdd} onClear={onClear} isBusy={isBusy} />;
  return (
    <Box>
      <Stack gap="lg">
        <DataTable.Content empty={empty} />
        <DataTable.Pagination pageSizeOptions={PAGE_SIZE_OPTIONS} />
      </Stack>
    </Box>
  );
}
