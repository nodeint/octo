'use client';

import * as React from 'react';

import { getHiddenRanges, type ResponsiveRun } from '../../lib/responsive';
import { Icon } from '../icon';
import { Toggle } from '../toggle';
import { ToggleGroup } from '../toggle-group';
import { useDataTableContext, type View } from './DataTableContext';

function isView(value: unknown): value is View {
  return value === 'table' || value === 'grid';
}

/**
 * A single pair keeps its key when the view changes, so the pressed toggle keeps focus. The pairs of several ranges
 * have their own, so the one left after hydration mounts fresh and does not animate from another pair's pressed state.
 */
function getRunKey(runs: readonly ResponsiveRun<View>[], run: ResponsiveRun<View>): string {
  return runs.length === 1 ? 'single' : run.ranges.join(' ');
}

function getHiddenRangesOfOthers(runs: readonly ResponsiveRun<View>[], shown: ResponsiveRun<View>): string | undefined {
  return getHiddenRanges(runs, (run) => run === shown);
}

/** The caller's `render` for another pair of the same switch: without the `id` it puts on the element. */
function withoutId(render: ViewSwitch.Props['render']): ViewSwitch.Props['render'] {
  if (typeof render === 'function') return (props, state) => removeId(render(props, state));
  return render && removeId(render);
}

function removeId(element: React.ReactElement): React.ReactElement {
  return React.isValidElement<{ id?: string }>(element) ? React.cloneElement(element, { id: undefined }) : element;
}

/**
 * Two toggles that change the view of `Root` between `Content` and `Grid`. One of them is always pressed. Before
 * hydration a view per breakpoint renders one pair per change of view, and CSS shows the pair of the viewport.
 */
function ViewSwitch({ labels, id, render, ...props }: ViewSwitch.Props): React.JSX.Element {
  const { viewRuns, setView } = useDataTableContext('DataTable.ViewSwitch');
  const changeView = ([next]: readonly unknown[]) => {
    // Pressing the active toggle reports no value.
    if (isView(next)) setView(next);
  };
  return (
    <>
      {viewRuns.map((run, index) => (
        <ToggleGroup<View>
          key={getRunKey(viewRuns, run)}
          data-data-table="view-switch"
          data-data-table-hide={getHiddenRangesOfOthers(viewRuns, run)}
          aria-label="View"
          id={index === 0 ? id : undefined}
          render={index === 0 ? render : withoutId(render)}
          {...props}
          value={[run.value]}
          onValueChange={changeView}
        >
          <Toggle value="table" shape="icon" aria-label={labels?.table ?? 'Table view'}><Icon name="list" /></Toggle>
          <Toggle value="grid" shape="icon" aria-label={labels?.grid ?? 'Grid view'}><Icon name="grid" /></Toggle>
        </ToggleGroup>
      ))}
    </>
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
