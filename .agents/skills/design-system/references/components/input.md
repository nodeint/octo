# Input

`Input` is a single-line text field.

Source: `packages/ds/src/components/input/Input.tsx`.

## Role

- Use `Input` for one line of text, an email, a number, a search term, or a file.
- Use [`Textarea`](textarea.md) for several lines.
- Use [`InputGroup`](input-group.md) when the field needs an icon, a text, or a button beside it.
- Use [`SensitiveInput`](sensitive-input.md) for a password or an API key.
- Use [`Field`](field.md) to give the input a label, a description, and an error.

## Markup

`Input` is a single component that renders a native `<input>` through the Base UI input.

- It renders a `Control.Field` as an `<input>` (see [`Control`](control.md)). It sets `data-input="root"`, `data-control="field"`,
  and `data-control-size`, which is `md` unless `size` says otherwise.
- `width` becomes `data-field-width`. Without it, the input fills its parent.
- Inside a [`Field.Root`](field.md), the input takes the field's `invalid` and `disabled` state.
- Inside an [`InputGroup.Root`](input-group.md), the group draws the border, the fill, and the focus ring, and the
  input only keeps its text and takes the group's size.
- A file input sets `data-has-value` once a file is chosen.

## Examples

A text field with a label:

```tsx
import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';

<Field.Root>
  <Field.Label htmlFor="email">Email</Field.Label>
  <Input id="email" type="email" placeholder="m@example.com" />
</Field.Root>
```

A field that fits its content:

```tsx
<Input width="hug" aria-label="Code" defaultValue="A-123" />
```

A controlled field:

```tsx
const [name, setName] = React.useState('');

<Input aria-label="Name" value={name} onValueChange={setName} />
```

## API reference

`Input.Props` is the native `<input>` props without `width`, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `width` | `hug`, `xs` to `5xl`, `full`, `screen` | unset | `hug` fits the content; unset fills the parent |
| `onValueChange` | `(value: string) => void` | unset | Base UI callback; use it for a controlled input |
| `render` | Base UI `render` | unset | Replaces the rendered `<input>`; the function form receives the field state |

Pass `type`, `disabled`, `readOnly`, `aria-invalid`, and the other native attributes as usual.
Pass `size` (`xs`, `sm`, `md`, `lg`) to change the size of a single input; it defaults to `md`.
