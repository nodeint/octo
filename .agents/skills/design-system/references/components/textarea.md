# Textarea

`Textarea` is a multi-line text field.

Source: `packages/ds/src/components/textarea/Textarea.tsx`.

## Role

- Use `Textarea` for text of several lines, such as a message or a note.
- Use [`Input`](input.md) for one line.
- For a message box with actions, put the actions in a `Flex` row under the `Textarea`: `InputGroup` has no block layout.
- Use [`Field`](field.md) to give it a label, a description, and an error.

## Markup

`Textarea` is a single component that renders a native `<textarea>`.

- It renders a `Control.Field` as a `<textarea>`. It sets `data-textarea="root"`, `data-control="field"`, and
  `data-control-size`, which is `md` unless `size` says otherwise.
- `width` becomes `data-field-width`. Without it, the field fills its parent.
- The height grows with the content (`field-sizing: content`) from a minimum height; the user can resize it
  unless a group holds it.
- It is a native `<textarea>` and does not read the state of a [`Field.Root`](field.md). Pass `disabled` and
  `aria-invalid` on the textarea itself; the label and the error still come from the field.

## Examples

A message with a label and a hint:

```tsx
import { Field } from '@workspace/ds/field';
import { Textarea } from '@workspace/ds/textarea';

<Field.Root>
  <Field.Header>
    <Field.Label htmlFor="message">Message</Field.Label>
    <Field.Description>Enter your message below.</Field.Description>
  </Field.Header>
  <Textarea id="message" placeholder="Type your message here." />
</Field.Root>
```

A field with a set width:

```tsx
<Textarea width="md" aria-label="Notes" />
```

## API reference

`Textarea.Props` is the native `<textarea>` props without `width`, plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `width` | `hug`, `xs` to `5xl`, `full`, `screen` | unset | `hug` fits the content; unset fills the parent |

Pass `rows`, `disabled`, `readOnly`, `aria-invalid`, and the other native attributes as usual. Set `disabled` and
`aria-invalid` here even inside a `Field.Root`, and associate the label with `htmlFor` and `id`.
Pass `size` (`xs`, `sm`, `md`, `lg`) to change the size of a single textarea; it defaults to `md`.
