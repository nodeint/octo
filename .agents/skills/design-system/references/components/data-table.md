# DataTable

`DataTable` shows a TanStack Table instance as a [`Table`](table.md), with sorting, row selection, filtering,
pagination, column resizing, and column pinning.

Source: `packages/ds/src/components/data-table/`.

## Role

- Use `DataTable` for rows that need any of those features.
- Use [`Table`](table.md) for rows that need none of them.
- Use [`DataGrid`](data-grid.md) to show the same rows as a grid of items.

## Markup

`DataTable` is a compound component with seven parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`Stack`](stack.md) | Holds the table for the parts and stacks them |
| `Filter` | [`Input`](input.md) | Filters one column |
| `Content` | [`Box`](box.md) | A frame around a scrolling [`Table.Root`](table.md): header, page rows, and footer |
| `Pagination` | [`Pagination.Root`](pagination.md) | Bound to the table |
| `ColumnHeader` | [`DropdownMenu`](dropdown-menu.md) | On a sortable column, a title that opens a menu; else the title |
| `SelectAll` | [`Checkbox.Root`](checkbox.md) | Selects every row of the current page |
| `SelectRow` | [`Checkbox.Root`](checkbox.md) | Selects one row |

- `Root` and `Filter` set `data-data-table` to `root` and `filter`.
- `ColumnHeader` sets it to `column-header` on its menu trigger, which only a sortable column has.
- The menu sorts ascending or descending. It also has `Hide` when `column.getCanHide()` is true.
- The `Content` frame has `data-data-table="content"`. Inside it, a [`ScrollArea`](scroll-area.md) marked
  `container` holds the `Table.Root` marked `table`.
- Inside the table, `data-data-table` also marks the `body` of rows, a resizable header's `title`, each `resizer`,
  each `skeleton-row`, and the `filler` elements. A selected row has `data-selected`.
- A sorted column header has `aria-sort`.
- Without rows and not loading, `Content` keeps the header and shows `empty`.
- Without rows, the footer is hidden, and `Pagination` turns invisible and keeps its space.
- With `loading` and no rows, `Content` shows placeholder rows, one for each row of the page size, up to 10.
- With `loading` and rows, the rows stay, dimmed and inert under a [`Spinner`](spinner.md).
- `SelectAll` is disabled while its `Root` is loading, with or without rows.
- `SelectRow` is disabled when `row.getCanSelect()` is false.
- The footer shows only when a column defines `footer`.
- Each column is as wide as its `size`, 150 by default, and an empty filler column takes the width left free.
- A leaf column that can resize has a handle on its header, for drag or keyboard. A group or placeholder header
  has none. Set `enableResizing: false` to remove the handle.
- A resize stops at the larger of `minSize` and 48, and at `maxSize` when set. A double click on the handle
  restores the column's `size`.
- Columns in the `columnPinning` state stay at the `start` or `end` while the others scroll.
- A change of page or page size scrolls back to the start of `Root` when that start is above the visible area.
- `Filter`, `Content`, and `Pagination` throw outside `DataTable.Root`. `Filter` throws for an unknown column.
- The header menu hides only its own column. For a menu that shows and hides all columns, build one with
  [`DropdownMenu`](dropdown-menu.md).

## Examples

A table with a filter, selection, and pages:

```tsx
import { createColumnHelper, useTable } from '@tanstack/react-table';
import { DataTable, type DataTableFeatures, dataTableFeatures } from '@workspace/ds/data-table';

type User = { id: string; email: string };

const columnHelper = createColumnHelper<DataTableFeatures, User>();

const columns = columnHelper.columns([
  columnHelper.display({
    id: 'select',
    size: 48,
    enableResizing: false,
    enableHiding: false,
    header: ({ table }) => <DataTable.SelectAll table={table} />,
    cell: ({ row }) => <DataTable.SelectRow row={row} />,
  }),
  columnHelper.accessor('email', {
    header: ({ column }) => <DataTable.ColumnHeader column={column} title="Email" />,
  }),
]);

const table = useTable({
  features: dataTableFeatures,
  columns,
  data: users,
  getRowId: (user) => user.id,
  initialState: { pagination: { pageIndex: 0, pageSize: 10 } },
});

<DataTable.Root table={table}>
  <DataTable.Filter columnId="email" aria-label="Filter emails" placeholder="Filter emails..." />
  <DataTable.Content />
  <DataTable.Pagination />
</DataTable.Root>
```

Rows that scroll under a header and footer that stay in view:

```tsx
<DataTable.Content maxHeight="lg" stickyHeader stickyFooter />
```

Pinned columns, set in the table state:

```tsx
const table = useTable({
  features: dataTableFeatures,
  columns,
  data: users,
  initialState: {
    pagination: { pageIndex: 0, pageSize: 10 },
    columnPinning: { start: ['select'], end: [] },
  },
});
```

## API reference

Import `DataTable`, `dataTableFeatures`, and the `DataTableFeatures` type from `@workspace/ds/data-table`.
Pass `dataTableFeatures` as `features` to `useTable`, and `DataTableFeatures` as the first type argument of
`createColumnHelper`. For server-side data, set `manualPagination`, `manualSorting`, or `manualFiltering` on the
table, and `rowCount` with manual pagination.

### DataTable.Root

`DataTable.Root.Props<TData>` is `Stack.Props` plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `table` | The instance from `useTable` | required | Built with `dataTableFeatures` |
| `loading` | `boolean` | `false` | The rows are on their way |
| `gap` | See [`Stack`](stack.md) | `md` | Space between parts |

### DataTable.Content

`DataTable.Content.Props` is `Table.Root.Props` plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `empty` | `ReactNode` | `No results.` | Shown in the body without rows |
| `stickyHeader` | `boolean` | `false` | Keeps the header in view; needs `maxHeight` |
| `stickyFooter` | `boolean` | `false` | Keeps the footer in view; needs `maxHeight` |
| `maxHeight` | `Box` `maxHeight` | unset | The frame's tallest height before the rows scroll |

`children` go first inside the table, such as a [`Table.Caption`](table.md).

### Other parts

| Part | Props |
| --- | --- |
| `DataTable.Filter` | `Input.Props` without `value` and `onValueChange`, plus `columnId` (required) |
| `DataTable.Pagination` | `Pagination.Root.Props` without its four state props, plus `pageSizeOptions` |
| `DataTable.ColumnHeader` | `column` and `title` (`ReactNode`), both required |
| `DataTable.SelectAll` | `table` (required), from the header context; also works outside `Root` |
| `DataTable.SelectRow` | `row` (required), from the cell context |

The four state props are `page`, `setPage`, `perPage`, and `totalCount`. `pageSizeOptions` sets the `options` of
[`Pagination.PageSize`](pagination.md). `children` replace the default `Info`, `Separator`, `PageSize`, and
`Controls`.
