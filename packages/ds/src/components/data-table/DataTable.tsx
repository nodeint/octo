'use client';

import { Checkbox as CheckboxPrimitive } from 'react-aria-components/Checkbox';
import { Collection } from 'react-aria-components/Collection';
import type { Selection, SortDescriptor } from 'react-aria-components/Table';
import {
  Cell as CellPrimitive,
  Column as ColumnPrimitive,
  ColumnResizer as ColumnResizerPrimitive,
  ResizableTableContainer as ContainerPrimitive,
  Row as RowPrimitive,
  Table as TablePrimitive,
  TableBody as BodyPrimitive,
  TableFooter as FooterPrimitive,
  TableHeader as HeaderPrimitive,
  TableLoadMoreItem as LoadMorePrimitive,
  useTableOptions,
} from 'react-aria-components/Table';

import { Box } from '../box';
import { Flex } from '../flex';
import { Icon } from '../icon';
import { Spinner } from '../spinner';
import { Text } from '../text';

function toSortIcon(direction: 'ascending' | 'descending' | undefined): Icon.Props['name'] {
  if (direction === undefined) {
    return 'chevrons-up-down';
  }
  return direction === 'ascending' ? 'chevron-up' : 'chevron-down';
}

/** The scrolling frame and the table. Resizing is reported on the frame, so its callbacks are taken here. */
function Root({ onResizeStart, onResize, onResizeEnd, ...props }: Root.Props): React.JSX.Element {
  return (
    <ContainerPrimitive
      data-data-table="container"
      onResizeStart={onResizeStart}
      onResize={onResize}
      onResizeEnd={onResizeEnd}
    >
      <TablePrimitive data-data-table="root" {...props} />
    </ContainerPrimitive>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Root.Props`
namespace Root {
  export type Props = React.ComponentProps<typeof TablePrimitive>
    & Pick<React.ComponentProps<typeof ContainerPrimitive>, 'onResizeStart' | 'onResize' | 'onResizeEnd'>;
}

/** The check box of a selection cell. React Aria drives its state; the box wears the shared checkbox paint. */
function SelectionCheckbox(): React.JSX.Element {
  return (
    <CheckboxPrimitive slot="selection" data-data-table="checkbox">
      {({ isSelected, isIndeterminate, isFocusVisible, isDisabled }) => (
        <span
          data-checkbox="root"
          data-choice-control="root"
          data-checked={isSelected && !isIndeterminate ? '' : undefined}
          data-indeterminate={isIndeterminate ? '' : undefined}
          data-disabled={isDisabled ? '' : undefined}
          data-focus-visible={isFocusVisible ? '' : undefined}
        >
          {(isSelected || isIndeterminate) && (
            <span data-checkbox="indicator" data-indeterminate={isIndeterminate ? '' : undefined}>
              <Icon name="check" size="xs" />
              <Icon name="minus" size="xs" />
            </span>
          )}
        </span>
      )}
    </CheckboxPrimitive>
  );
}

/**
 * The header row of columns. With `selectionMode` on the table it adds the check column in front, holding a
 * select-all box when selection is multiple. Give it `columns` and a render function for a dynamic header.
 */
function Header<Item extends object>({ columns, children, ...props }: Header.Props<Item>): React.JSX.Element {
  const { selectionBehavior, selectionMode } = useTableOptions();
  return (
    <HeaderPrimitive data-data-table="header" {...props}>
      {selectionBehavior === 'toggle' && (
        <ColumnPrimitive
          data-data-table="selection-column"
          width={36}
          minWidth={36}
          focusMode="child"
          allowsArrowNavigation
        >
          <Box py="sm" ps="sm">{selectionMode === 'multiple' && <SelectionCheckbox />}</Box>
        </ColumnPrimitive>
      )}
      <Collection items={columns}>{children}</Collection>
    </HeaderPrimitive>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Header.Props`
namespace Header {
  export type Props<Item extends object> = React.ComponentProps<typeof HeaderPrimitive<Item>>;
}

/**
 * A column header. `allowsSorting` makes it a sort button that shows its direction; `allowsResizing` adds a drag
 * handle on its end edge, which needs the table inside `DataTable.Root` (always the case).
 */
function Column({ allowsResizing = false, children, ...props }: Column.Props): React.JSX.Element {
  return (
    <ColumnPrimitive data-data-table="column" {...props}>
      {({ allowsSorting, sortDirection }) => (
        <Flex.Root align="center" gap="xs" px="sm" py="sm">
          <Text variant="label" overflow="truncate" render={<div />}>{children}</Text>
          {allowsSorting && (
            <Icon name={toSortIcon(sortDirection)} size="xs" emphasis={sortDirection === undefined ? 'subtle' : 'strong'} />
          )}
          {allowsResizing && <ColumnResizerPrimitive data-data-table="resizer" />}
        </Flex.Root>
      )}
    </ColumnPrimitive>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Column.Props`
namespace Column {
  export type Props = Omit<React.ComponentProps<typeof ColumnPrimitive>, 'children'> & {
    children?: React.ReactNode
    /** Adds a drag handle on the end edge. The column then takes `width`, `defaultWidth`, `minWidth`, `maxWidth`. */
    allowsResizing?: boolean
  };
}

/**
 * The rows. Pass `renderEmptyState` for what shows when there are no rows, and `items` with a render function
 * for a dynamic list.
 */
function Body<Item extends object>({ renderEmptyState, ...props }: Body.Props<Item>): React.JSX.Element {
  return (
    <BodyPrimitive
      data-data-table="body"
      renderEmptyState={renderEmptyState && ((state) => (
        <Box p="lg">
          <Text align="center" emphasis="subtle" render={<div />}>{renderEmptyState(state)}</Text>
        </Box>
      ))}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Body.Props`
namespace Body {
  export type Props<Item extends object> = React.ComponentProps<typeof BodyPrimitive<Item>>;
}

/** A row. With `selectionMode` on the table it adds the check cell in front. */
function Row<Item extends object>({ columns, children, ...props }: Row.Props<Item>): React.JSX.Element {
  const { selectionBehavior } = useTableOptions();
  return (
    <RowPrimitive data-data-table="row" columns={columns} {...props}>
      {selectionBehavior === 'toggle' && (
        <CellPrimitive data-data-table="selection-cell" focusMode="child" allowsArrowNavigation>
          <Box py="sm" ps="sm"><SelectionCheckbox /></Box>
        </CellPrimitive>
      )}
      <Collection items={columns}>{children}</Collection>
    </RowPrimitive>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Row.Props`
namespace Row {
  export type Props<Item extends object> = React.ComponentProps<typeof RowPrimitive<Item>>;
}

function Cell({ children, ...props }: Cell.Props): React.JSX.Element {
  return (
    <CellPrimitive data-data-table="cell" {...props}>
      <Box p="sm">
        <Text overflow="truncate" render={<div />}>{children}</Text>
      </Box>
    </CellPrimitive>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Cell.Props`
namespace Cell {
  export type Props = Omit<React.ComponentProps<typeof CellPrimitive>, 'children'> & { children?: React.ReactNode };
}

/** Rows after the body, such as a total. Its cells may span columns with `colSpan`. */
function Footer<Item extends object>(props: Footer.Props<Item>): React.JSX.Element {
  return <FooterPrimitive data-data-table="footer" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Footer.Props`
namespace Footer {
  export type Props<Item extends object> = React.ComponentProps<typeof FooterPrimitive<Item>>;
}

/**
 * Put it last in `DataTable.Body`. It calls `onLoadMore` when scrolled near the end, and shows a spinner while
 * `isLoading`.
 */
function LoadMore({ children, ...props }: LoadMore.Props): React.JSX.Element {
  return (
    <LoadMorePrimitive data-data-table="load-more" {...props}>
      <Flex.Root justify="center" p="sm">{children ?? <Spinner aria-label="Loading more" />}</Flex.Root>
    </LoadMorePrimitive>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.LoadMore.Props`
namespace LoadMore {
  export type Props = React.ComponentProps<typeof LoadMorePrimitive>;
}

export type { Selection, SortDescriptor };
export { Body, Cell, Column, Footer, Header, LoadMore, Root, Row };
