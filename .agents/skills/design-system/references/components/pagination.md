# Pagination

`Pagination` is a bar for paging through a list: the range on screen, a page size choice, and first, previous, next
and last page controls.

Source: `packages/ds/src/components/pagination/Pagination.tsx`.

## Role

- Use `Pagination` under a list or table that shows one page of many.
- It holds no data. The caller owns `page` and `perPage` and slices its own items.
- Use [`Tabs`](tabs.md) to switch between views, not pages of one list.

## Markup

`Pagination` is a compound component with five parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`Flex`](flex.md) | Holds the state and lays out the row; never wraps |
| `Info` | [`Text`](text.md) | The range, such as `Showing 1-10 of 200` |
| `Separator` | [`Separator`](separator.md) | A vertical line that leaves the row with the part it follows |
| `PageSize` | [`Flex`](flex.md) | A label and a [`Select`](select.md) of page sizes, labelled `Items per page` |
| `Controls` | [`Toolbar.Root`](toolbar.md) | First, previous, a page input, next, and last |

- Each part has `data-pagination` set to `root`, `info`, `separator`, `page-size`, or `controls`.
- Every part except `Root` is an [`Overflow.Item`](overflow.md), and `Root` is an `Overflow.List` with `fill`. The row
  measures the full width of its host, so render it in a host whose width does not depend on its content.
- While the parts do not fit, `PageSize` and its `Separator` leave first. Then `Info` shortens to `1-10 of 200`,
  then leaves. `Controls` stays, pushed to the end of the row.
- A child that is not one of the parts is not measured: wrap it in an `Overflow.Item`.
- The page count is at least 1, so an empty list still has a first page. With no items the range is `0-0 of 0`.
- The first and previous buttons are disabled on the first page, and the next and last on the last page.
- The page input takes digits only. It applies on blur or Enter, clamped between 1 and the last page.
- `Info` mounts both the full and the short form: do not set an `id` on the part or inside either content.
- `Info` and `Controls` throw when rendered outside `Pagination.Root`.
- `PageSize` `onChange` receives the new size. Reset the page there: the old page may no longer exist.

## Examples

A bar with every part:

```tsx
import { Pagination } from '@workspace/ds/pagination';
import { useState } from 'react';

const [page, setPage] = useState(1);
const [perPage, setPerPage] = useState(10);

<Pagination.Root page={page} setPage={setPage} perPage={perPage} totalCount={42}>
  <Pagination.Info />
  <Pagination.Separator />
  <Pagination.PageSize
    value={perPage}
    onChange={(size) => {
      setPerPage(size);
      setPage(1);
    }}
  />
  <Pagination.Controls />
</Pagination.Root>
```

Custom text for the range, with a short form for a narrow row:

```tsx
<Pagination.Info collapsed="42 users">Showing all 42 users</Pagination.Info>
```

Other page sizes and a label, with `perPage` starting at an offered size and the page reset on a change:

```tsx
const [perPage, setPerPage] = useState(25);

<Pagination.PageSize
  value={perPage}
  options={[25, 50, 100]}
  label="Rows:"
  onChange={(size) => {
    setPerPage(size);
    setPage(1);
  }}
/>
```

## API reference

### Pagination.Root

`Pagination.Root.Props` is `Flex.Props` without `wrap`, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `page` | `number` | required | The current page, from 1 |
| `setPage` | `(page: number) => void` | required | Called with the page asked for, within 1 and the last page |
| `perPage` | `number` | required | Items per page |
| `totalCount` | `number` | required | Items across all pages |
| `align` | See [`Flex`](flex.md) | `center` | Cross-axis alignment |
| `gap` | See [`Flex`](flex.md) | `md` | Space between parts |

### Other parts

| Part | Props |
| --- | --- |
| `Pagination.Info` | `Text.Props` plus `collapsed` |
| `Pagination.Separator` | `Separator.Props` without `orientation`, plus `follows` |
| `Pagination.PageSize` | `Flex.Props` without `children` and `onChange`, plus the props below |
| `Pagination.Controls` | `Toolbar.Root.Props` without `children`; `size` sizes the strip |

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `Info` `collapsed` | `ReactNode` | The range without `Showing`, with no `children` | Shown while the row is too narrow |
| `Separator` `follows` | `string` | `page-size` | The `Overflow.Item` value of the part the line leaves with |
| `PageSize` `value` | `number` | required | The chosen size |
| `PageSize` `onChange` | `(size: number) => void` | required | Called with the size picked |
| `PageSize` `options` | `readonly number[]` | `[10, 20, 50]` | The sizes offered |
| `PageSize` `label` | `ReactNode` | `Per page:` | The text before the select |

Children of `Info` replace the text `Showing <range>`; without `collapsed` they have no short form.
