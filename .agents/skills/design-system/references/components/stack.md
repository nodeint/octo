# Stack

`Stack` is a row or column of children with one gap.
It is a `Box`, so it takes every [`Box`](box.md) prop.

Source: `packages/ds/src/components/stack/Stack.tsx`.

## Role

- Use `Stack` as the default way to space children: a form body, a list of sections, a row of buttons.
- Use [`Flex`](flex.md) when you need `justify`, a reversed direction, or `baseline` alignment.
- Use [`Grid`](grid.md) for equal columns.

## Markup

`Stack` is a single component that renders a `div` with `data-box="root"` and `data-stack="root"`.

- `orientation` becomes `data-orientation`, `align` becomes `data-stack-align`, and `wrap` becomes
  `data-stack-wrap`.
- `styles/recipes/stack.css` makes the element a flex container.
- The gap defaults to `xs`; pass `gap` to change it.
- Children stretch across the cross axis when vertical and are centered when horizontal, unless `align` is set.

## Examples

A vertical stack of form fields:

```tsx
import { Stack } from '@workspace/ds/stack';

<Stack gap="md">
  <Field.Root>...</Field.Root>
  <Field.Root>...</Field.Root>
</Stack>
```

A row of actions that wraps:

```tsx
<Stack orientation="horizontal" wrap gap="sm">
  <Button>Save</Button>
  <Button variant="outline">Cancel</Button>
</Stack>
```

A column with children at the start of the cross axis:

```tsx
<Stack align="start">
  <Badge>New</Badge>
  <Text>Body</Text>
</Stack>
```

## API reference

`Stack.Props<Element>` is `Box.Props<Element>` plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `orientation` | `vertical`, `horizontal` | `vertical` | The axis the children run along |
| `align` | `start`, `center`, `end` | `stretch` when vertical, `center` when horizontal | The cross axis |
| `wrap` | `boolean` | `false` | Children wrap when they do not fit |
| `gap` | See [`Box`](box.md) | `xs` | Space between children |

The value types are exported as `Stack.Orientation` and `Stack.Align`.
