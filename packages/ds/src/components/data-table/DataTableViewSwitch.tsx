'use client';

import type * as React from 'react';

import { Icon } from '../icon';
import { Toggle } from '../toggle';
import { ToggleGroup } from '../toggle-group';
import { useDataTableContext, type View } from './DataTableContext';

function isView(value: unknown): value is View {
  return value === 'table' || value === 'grid';
}

/** Two toggles that change the view of `Root` between `Content` and `Grid`. One of them is always pressed. */
function ViewSwitch({ labels, ...props }: ViewSwitch.Props): React.JSX.Element {
  const { view, setView } = useDataTableContext('DataTable.ViewSwitch');
  return (
    <ToggleGroup<View>
      data-data-table="view-switch"
      aria-label="View"
      {...props}
      value={[view]}
      onValueChange={([next]) => {
        // Pressing the active toggle reports no value.
        if (isView(next)) setView(next);
      }}
    >
      <Toggle value="table" shape="icon" aria-label={labels?.table ?? 'Table view'}><Icon name="list" /></Toggle>
      <Toggle value="grid" shape="icon" aria-label={labels?.grid ?? 'Grid view'}><Icon name="grid" /></Toggle>
    </ToggleGroup>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.ViewSwitch.Props`
namespace ViewSwitch {
  export type Props = Omit<
    ToggleGroup.Props<View>,
    'children' | 'value' | 'defaultValue' | 'onValueChange' | 'multiple'
  > & {
    /** The accessible names of the two toggles. */
    labels?: Readonly<Partial<Record<View, string>>>
  };
}

export { ViewSwitch };
