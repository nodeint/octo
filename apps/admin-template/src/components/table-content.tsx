import { Box } from '@workspace/ds/box';
import { DataTable } from '@workspace/ds/data-table';
import { Stack } from '@workspace/ds/stack';

import { PAGE_SIZE_OPTIONS } from '../lib/list-query';

type TableContentProps = Readonly<{
  /** What the table shows when it has no row, or `null` while the first load runs. */
  empty: React.ReactNode
  /** Shown instead of the table when the first load failed. */
  failed: React.ReactNode | null
}>;

/** The table and its pagination, or the failure. Needs a surrounding `DataTable.Root`. */
export function TableContent({ empty, failed }: TableContentProps): React.JSX.Element {
  if (failed !== null) {
    return <>{failed}</>;
  }
  return (
    <Box>
      <Stack gap="lg">
        <DataTable.Content empty={empty} />
        <DataTable.Pagination pageSizeOptions={PAGE_SIZE_OPTIONS} />
      </Stack>
    </Box>
  );
}
