# Dot

`Dot` is a small filled circle that marks a status or an unread state.

Source: `packages/ds/src/components/dot/Dot.tsx`.

## Role

- Use `Dot` for a status or unread mark beside a label.
- Use [`Badge`](badge.md) when the mark needs text.

## Markup

`Dot` renders one `<span>`.

- It has `data-dot="root"`, `data-dot-size`, `data-slot="dot"`, and `data-paint`.
- Its diameter is a quarter of the height of the control of the same size.
- It is decorative: without `aria-label` it has `aria-hidden`. Pair it with a text label.
- Where it stands alone, pass `role="img"` and `aria-label`.

## Examples

A status in color and in words:

```tsx
import { Dot } from '@workspace/ds/dot';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

<Stack orientation="horizontal" align="center" gap="xs">
  <Dot tone="success" />
  <Text>Online</Text>
</Stack>
```

A mark with no label beside it:

```tsx
<Dot role="img" aria-label="Unread" />
```

## API reference

`Dot.Props` is the `span` props plus `render` and the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `tone` | A surface tone, such as `success` or `blue` | `primary` | Painted solid |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | The control size it follows |

The value types are exported as `Dot.Tone` and `Dot.Size`.
