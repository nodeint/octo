# DataGrid

`DataGrid` shows the rows of a TanStack Table instance as a grid of items.

Source: `packages/ds/src/components/data-grid/`.

## Role

- Use `DataGrid` for rows shown as cards or tiles that need table state: filtering, selection, or paging.
- Use [`DataTable`](data-table.md) to show the rows as a table. To switch views, render `DataGrid.Content` in place
  of `DataTable.Content` under one `Root`. The page owns the choice.
- Use [`Grid`](grid.md) for items that need no table state.

## Markup

`DataGrid` is a compound component with four parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`DataTable.Root`](data-table.md) | The same component |
| `Filter` | [`DataTable.Filter`](data-table.md) | The same component |
| `Content` | [`Grid`](grid.md) | One item for each row of the current page |
| `Pagination` | [`DataTable.Pagination`](data-table.md) | The same component |

- `Content` wraps its grid in a frame with `data-data-grid="frame"`. The grid has `data-data-grid` set to
  `content`, or to `placeholder` while it shows placeholders.
- With `loading` and no rows, `Content` repeats `skeleton`, one for each row of the page size, up to 10. The
  placeholder grid is `aria-hidden`.
- With `loading` and rows, the items stay, dimmed and inert under a [`Spinner`](spinner.md).
- Without rows and not loading, the grid and its frame are not rendered. With `empty` unset, a centered
  [`Box`](box.md) shows `No results.`. A supplied `empty` renders as is, with no wrapper.
- `Content` throws outside `Root`.

## Examples

Cards with selection and pages, where `table` comes from `useTable` as for [`DataTable`](data-table.md):

```tsx
import { Box } from '@workspace/ds/box';
import { DataGrid } from '@workspace/ds/data-grid';
import { DataTable } from '@workspace/ds/data-table';
import { Flex } from '@workspace/ds/flex';
import { Skeleton } from '@workspace/ds/skeleton';
import { Text } from '@workspace/ds/text';

<DataGrid.Root table={table} loading={loading}>
  <DataGrid.Content<User>
    columns={{ base: 1, sm: 2 }}
    gap="sm"
    skeleton={<Box bordered radius="md" p="md"><Skeleton size="sm" /></Box>}
  >
    {(row) => (
      <Box bordered radius="md" p="md">
        <Flex gap="sm" align="center">
          <DataTable.SelectRow row={row} />
          <Text>{row.original.email}</Text>
        </Flex>
      </Box>
    )}
  </DataGrid.Content>
  <DataGrid.Pagination />
</DataGrid.Root>
```

## API reference

`Root`, `Filter`, and `Pagination` take the props of the [`DataTable`](data-table.md) parts of the same name.

### DataGrid.Content

`DataGrid.Content.Props<TData>` is `Grid.Props` without `children`, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `children` | `(row) => ReactNode` | required | Renders the item of one row |
| `skeleton` | `ReactNode` | required | One placeholder item |
| `empty` | `ReactNode` | A centered `No results.` | Shown without rows |

Name the row type as the type argument, as in `<DataGrid.Content<User>>`. It is not checked against the `Root`
table.
