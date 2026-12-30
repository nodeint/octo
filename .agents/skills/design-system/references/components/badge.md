# Badge

`Badge` is a small pill for a status, a count, or a label.

Source: `packages/ds/src/components/badge/Badge.tsx`.

## Role

- Use `Badge` when a status or a count needs text.
- Use [`Dot`](dot.md) for a mark without text.
- Use [`Button`](button.md) for an action, and [`Kbd`](kbd.md) for a key.

## Markup

`Badge` renders one `<span>` through [`Control.Box`](control.md), so it takes the control sizes and paint of the actions beside it.

- It has `data-badge="root"`, `data-slot="badge"`, `data-control-size`, `data-tone`, and `data-emphasis`.
- A bordered badge has `data-bordered`.
- An [`Icon`](icon.md) or a [`Spinner`](spinner.md) before or after the text takes the badge size.
- Pass `render` with a link to make the badge navigable. A link badge is not focusable by its own paint: it has no focus ring.

## Examples

A status with an icon:

```tsx
import { Badge } from '@workspace/ds/badge';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

<Badge variant="success">
  <Icon name="check" />
  Verified
</Badge>
```

A swatch color with no border:

```tsx
<Badge tone="blue" emphasis="solid-subtle">Beta</Badge>
```

A count beside its label:

```tsx
<Stack orientation="horizontal" align="center" gap="xs">
  <Text>Open issues</Text>
  <Badge variant="secondary">12</Badge>
</Stack>
```

## API reference

`Badge.Props` is the `span` props plus `render` and the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | See below | `outline` | A preset paint |
| `tone` | A surface tone | unset | Applies only with `emphasis` |
| `emphasis` | A surface emphasis | unset | Applies only with `tone` |
| `size` | `xs`, `sm`, `md`, `lg` | `xs` | The control height step |
| `bordered` | `boolean` | unset | Unset, only `variant="outline"` draws a border |

The variants are `primary`, `contrast`, `secondary`, `destructive`, `outline`, `plain`, `subtle`, `success`,
`warning`, and `info`.

The value types are exported as `Badge.Size` and `Badge.Variant`.
