# InputGroup

`InputGroup` is a field with icon, text, or button addons beside its input or textarea.

Source: `packages/ds/src/components/input-group/InputGroup.tsx`.

## Role

- Use `InputGroup` for a search box with an icon, a price with a currency, a URL with a prefix, or a field with a
  clear button.
- Use [`Input`](input.md) or [`Textarea`](textarea.md) alone when the field has no addon.
- Use [`SensitiveInput`](sensitive-input.md) for a password or an API key; it builds on `InputGroup`.

## Markup

`InputGroup` is a compound component with four parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `Flex` (`<div role="group">`) | Owns the border, the fill, and the focus ring |
| `Addon` | `Flex` (`<div role="group">`) | Holds icons, `Text`, or `Button` beside the field |
| `Button` | [`Button`](button.md) | A button inside an addon; `ghost` unless `variant` is set |
| `Text` | `<span>` | A short text such as `$` or `https://` |

- `Root` sets `data-input-group="root"`, `data-input-group-size`, `data-variant`, and `data-field-width`. It sets the
  `--group-*` tokens its fields and addon buttons read.
- `Root` and `Addon` are `Flex`, so they take every `Box` prop. `variant` and `width` on `Root` keep the group's
  meaning, so `Box`'s own `variant` and `width` are not passed through.
- `Addon`, `Button`, and `Text` set `data-input-group` to `addon`, `button`, or `text`.
  `Addon` also sets `data-align`.
- Put an [`Input`](input.md) or [`Textarea`](textarea.md) directly in `Root`. It draws no border of its own and takes
  the group's size.
- `inline-start` and `inline-end` addons sit beside the field. `block-start` and `block-end` addons sit above or
  under it, and make the group a column.
- Pressing an addon, except a button in it, focuses the input.
- `Button` takes the group's item step, one below the group's size, so it fits inside the border.

## Examples

A search field with a leading icon and a trailing button:

```tsx
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { InputGroup } from '@workspace/ds/input-group';

<InputGroup.Root>
  <InputGroup.Addon>
    <Icon name="search" />
  </InputGroup.Addon>
  <Input placeholder="Search" aria-label="Search" />
  <InputGroup.Addon align="inline-end">
    <InputGroup.Button>Search</InputGroup.Button>
  </InputGroup.Addon>
</InputGroup.Root>
```

A price with text addons:

```tsx
<InputGroup.Root width="md">
  <InputGroup.Addon>
    <InputGroup.Text>$</InputGroup.Text>
  </InputGroup.Addon>
  <Input aria-label="Price" placeholder="0.00" />
  <InputGroup.Addon align="inline-end">
    <InputGroup.Text>USD</InputGroup.Text>
  </InputGroup.Addon>
</InputGroup.Root>
```

An icon-only clear button:

```tsx
<InputGroup.Root size="sm">
  <Input aria-label="Filter" />
  <InputGroup.Addon align="inline-end">
    <InputGroup.Button shape="icon" aria-label="Clear">
      <Icon name="x" />
    </InputGroup.Button>
  </InputGroup.Addon>
</InputGroup.Root>
```

## API reference

### InputGroup.Root

`InputGroup.Root.Props` is every `Box` prop except `variant` and `width`, plus the props below. A `tone` or `emphasis`
prop replaces the paint that `variant` sets.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `outline`, `ghost`, `field`, `glass` | `outline` | The border and fill; `ghost` has no border, fill, or focus ring; `glass` is a translucent fill over the backdrop, for a surface that already floats |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | One step of the control scale; the field inside takes it |
| `width` | `hug`, `xs` to `5xl`, `full`, `screen` | unset | `hug` fits the content; unset fills the parent |

The invalid ring stays with every variant.

### Other parts

| Part | Props |
| --- | --- |
| `InputGroup.Addon` | Every `Box` prop, plus `align`: `inline-start` (default), `inline-end`, `block-start`, `block-end`. An `onClick` you pass runs before the focus of the input |
| `InputGroup.Button` | [`Button.Props`](button.md) without `size` and `type`, plus `size` (`xs` default, `sm`, `md`) and `type` (`button` default) |
| `InputGroup.Text` | Native `<span>` props |

The value types are exported as `InputGroup.Variant`, `InputGroup.Size`, `InputGroup.AddonAlign`, and
`InputGroup.ButtonSize`.
