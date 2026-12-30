# InputGroup

`InputGroup` is a field with items beside its input: an icon, text, or a button. It is a `ControlGroup` in its `inset`
layout, so the items sit inside one frame at the item step.

Source: `packages/ds/src/components/input-group/InputGroup.tsx`.

## Role

- Use `InputGroup` for a search box with an icon, a price with a currency, a URL with a prefix, or a field with a
  clear button.
- Use [`Input`](input.md) alone when the field has no item beside it.
- Use [`SensitiveInput`](sensitive-input.md) for a password or an API key; it builds on `InputGroup`.
- A multi-line field has no `InputGroup`: put the actions under a [`Textarea`](textarea.md) in a `Flex` row.

## Markup

`InputGroup.Root` is the only part. The items are plain children of the group, next to the `Input`:

| Item | Use |
| --- | --- |
| [`Input`](input.md) | The field; it draws no border or fill of its own and takes the group's size |
| `Icon` | An icon before or after the field |
| [`ControlGroup.Text`](control-group.md) | A short text such as `$` or `https://` |
| [`Button`](button.md) | An action; `variant="ghost"` sits inside the frame without a border |
| `kbd` or [`Kbd`](kbd.md) | A key hint |

- `InputGroup.Root` sets `data-input-group="root"`, `data-variant`, and `data-field-width`, and renders
  `ControlGroup.Root variant="inset"`. It sets the frame's paint and the ring it draws for a field inside.
- Items keep their own look. A `Button` takes the group's item step (`--group-item-*`); its own `size` does not change its
  height inside the group.
- Items are a row: the group has no block layout and no `align` prop.
- Clicking an item does not focus the input.

## Examples

A search field with a leading icon and a trailing button:

```tsx
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { InputGroup } from '@workspace/ds/input-group';

<InputGroup.Root>
  <Icon name="search" />
  <Input placeholder="Search" aria-label="Search" />
  <Button variant="ghost" size="xs">Search</Button>
</InputGroup.Root>
```

A price with text items:

```tsx
import { ControlGroup } from '@workspace/ds/control-group';

<InputGroup.Root width="md">
  <ControlGroup.Text>$</ControlGroup.Text>
  <Input aria-label="Price" placeholder="0.00" />
  <ControlGroup.Text>USD</ControlGroup.Text>
</InputGroup.Root>
```

An icon-only clear button:

```tsx
<InputGroup.Root size="sm">
  <Input aria-label="Filter" />
  <Button variant="ghost" shape="icon" aria-label="Clear">
    <Icon name="x" />
  </Button>
</InputGroup.Root>
```

## API reference

### InputGroup.Root

`InputGroup.Root.Props` is every `ControlGroup.Root` prop except the frame and layout props the group sets itself
(`variant`, `size`, `width`, `tone`, `emphasis`, `bordered`, `orientation`, `divided`, `contrast`), plus the props below.
`Box` style props such as `px` are not accepted.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `outline`, `ghost`, `field`, `glass` | `outline` | The border and fill; `ghost` has no border, fill, or focus ring; `glass` is a translucent fill over the backdrop, for a surface that already floats |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | One step of the control scale; the items inside take the item step, one below it |
| `width` | `hug`, `xs` to `5xl`, `full`, `screen` | unset | `hug` fits the content; unset fills the parent |

The invalid ring stays with every variant.

The value types are exported as `InputGroup.Variant` and `InputGroup.Size`.
