# Grid

`Grid` is a set of equal columns for cards or tiles. `Grid.Item` spans columns, with a span per breakpoint.
Both are a `Box`, so they take every [`Box`](box.md) prop.

Source: `packages/ds/src/components/grid/Grid.tsx`.

## Role

- Use `Grid` for equal columns, such as a card grid or a set of stats.
- Use `Grid.Item` only for a child that must cover more than one column.
- Use [`Stack`](stack.md) or [`Flex`](flex.md) for a single row or column.

## Markup

`Grid` is a compound component: `Grid` and `Grid.Item`. Each renders a `div` with `data-box="root"`.

- `Grid` adds `data-grid="root"` and `data-columns`, `data-columns-sm`, `data-columns-md`, and `data-columns-lg`.
  `Grid.css` turns them into `repeat(n, minmax(0, 1fr))`.
- `Grid.Item` adds `data-grid="item"` and `data-span`, `data-span-sm`, `data-span-md`, and `data-span-lg`.
  An item has `min-width: 0`, so content can shrink.
- Breakpoint values apply from that viewport width up, so `base` is the smallest.
- Do not render a `Grid.Item` as a `Grid`: both use `data-grid`. Nest the grid inside the item.

## Examples

Three equal columns:

```tsx
import { Grid } from '@workspace/ds/grid';

<Grid columns={3} gap="lg">
  <Card.Root>...</Card.Root>
  <Card.Root>...</Card.Root>
  <Card.Root>...</Card.Root>
</Grid>
```

Columns that change with the viewport, and a full-width header:

```tsx
<Grid columns={{ base: 1, md: 2, lg: 4 }}>
  <Grid.Item span="full">
    <Text>Heading</Text>
  </Grid.Item>
  <Box>One</Box>
  <Box>Two</Box>
</Grid>
```

An item that spans two columns from `md`:

```tsx
<Grid columns={4}>
  <Grid.Item span={{ base: 1, md: 2 }}>Wide</Grid.Item>
  <Box>Narrow</Box>
</Grid>
```

## API reference

### Grid

`Grid.Props<Element>` is `Box.Props<Element>` plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `columns` | `1` to `6`, or `{ base?, sm?, md?, lg? }` of the same | `1` | Equal columns, or a count per breakpoint |
| `gap` | See [`Box`](box.md) | `md` | Space between rows and columns |

`Grid.COLUMN_COUNTS` names the counts: `two`, `three`, `four`, `five`, `six`.

### Grid.Item

`Grid.Item.Props<Element>` is `Box.Props<Element>` plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `span` | `1` to `6`, `full`, or `{ base?, sm?, md?, lg? }` of the same | `1` | Columns covered; `full` is the whole row |

A numeric `span` must not exceed the column count of the grid at that breakpoint.

The value types are exported as `Grid.Columns`, `Grid.ResponsiveColumns`, `Grid.Span`, and `Grid.ResponsiveSpan`.
