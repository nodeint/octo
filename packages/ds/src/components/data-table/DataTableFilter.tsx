'use client';

import type * as React from 'react';

import { Input } from '../input';
import { getColumnOrThrow, useDataTable } from './DataTableContext';

/** A text input that filters one column. */
function Filter({ columnId, ...props }: Filter.Props): React.JSX.Element {
  const column = getColumnOrThrow(useDataTable('DataTable.Filter'), columnId);
  const filterValue = column.getFilterValue();
  return (
    <Input
      data-data-table="filter"
      value={typeof filterValue === 'string' ? filterValue : ''}
      onValueChange={(value) => column.setFilterValue(value)}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Filter.Props`
namespace Filter {
  export type Props = Omit<Input.Props, 'value' | 'onValueChange'> & {
    /** The id of the column to filter. */
    columnId: string
  };
}

export { Filter };
