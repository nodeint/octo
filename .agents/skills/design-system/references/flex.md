# Flex

`Flex` is a flex container with full control of direction, alignment, justification, and wrapping.
It is a `Box`, so it takes every [`Box`](box.md) prop, including `gap`.

Source: `packages/ds/src/components/flex/Flex.tsx`.

## Role

- Use `Flex` when the layout needs a specific flex setting: `justify`, a reversed direction, `baseline` alignment,
  or `inline`.
- Use [`Stack`](stack.md) for a plain row or column with one gap.
- Use [`Grid`](grid.md) for equal columns.

## Markup

`Flex` is a single component that renders a `div` with `data-box="root"` and `data-layout="flex"`.

- `direction`, `align`, `justify`, and `wrap` become `data-flex-*` attributes read by `Flex.css`.
- `inline` becomes `data-flex-inline` and renders `inline-flex`.
- `basis`, `grow`, and `shrink` are inline styles on the container, for when the `Flex` is itself a flex item.
  A `style` prop wins over them.
- Without props the box is a row with no gap, and children stretch on the cross axis.

## Examples

A toolbar with a title at the start and actions at the end:

```tsx
import { Flex } from '@workspace/ds/flex';

<Flex align="center" justify="space-between" gap="md">
  <Text>Title</Text>
  <Button>Save</Button>
</Flex>
```

A wrapping row of badges:

```tsx
<Flex wrap="wrap" gap="xs">
  <Badge>One</Badge>
  <Badge>Two</Badge>
</Flex>
```

A text column that truncates beside fixed actions, using the `flex` prop of `Box` on the child:

```tsx
<Flex align="center" gap="md">
  <Box flex="fill">A long name</Box>
  <Button>Open</Button>
</Flex>
```

## API reference

`Flex.Props<Element>` is `Box.Props<Element>` plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `direction` | `row`, `column`, `row-reverse`, `column-reverse` | `row` | The main axis |
| `align` | `flex-start`, `center`, `flex-end`, `stretch`, `baseline` | `stretch` | The cross axis |
| `justify` | `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly` | `flex-start` | The main axis |
| `wrap` | `nowrap`, `wrap`, `wrap-reverse` | `nowrap` | Whether children wrap |
| `inline` | `boolean` | `false` | Renders `inline-flex` |
| `basis` | Any CSS `flex-basis` | none | Of the container, as a flex item |
| `grow` | Any CSS `flex-grow` | none | Of the container, as a flex item |
| `shrink` | Any CSS `flex-shrink` | none | Of the container, as a flex item |
| `gap` | See [`Box`](box.md) | none | Space between children |

The value types are exported as `Flex.Direction`, `Flex.Align`, `Flex.Justify`, and `Flex.Wrap`.
