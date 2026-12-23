# Field

`Field` is a form control with its label, description, and error.

Source: `packages/ds/src/components/field/Field.tsx`.

## Role

- Use `Field` around every form control: [`Input`](input.md), [`Textarea`](textarea.md),
  [`InputGroup`](input-group.md), [`SensitiveInput`](sensitive-input.md), and [`OtpField`](otp-field.md).
- Set `invalid` and `disabled` once on `Field.Root`. It passes them to the label, the error, and the controls that
  read the Base UI field state, such as [`Input`](input.md) and [`OtpField`](otp-field.md).
  A native [`Textarea`](textarea.md) does not: set `disabled` and `aria-invalid` on it as well.
- Use `Field.Set` for a group of related fields with a title, and `Field.Group` to space fields.
- Use [`Label`](label.md) for a control that is not part of a form.

## Markup

`Field` is a compound component with sixteen parts. Most are a [`Stack`](stack.md) or a [`Text`](text.md).

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`Stack`](stack.md) | One field; `role="group"` |
| `Label` | `<label>` | The name of the control; it finds a Base UI control by itself, but needs `htmlFor` for a native one |
| `Description` | `<p>` | A hint under the label |
| `Error` | `<div role="alert">` | Renders only while the field is invalid |
| `ErrorList` | `<ul>` | Several messages in one `Field.Error` |
| `Header` | [`Stack`](stack.md) | Groups a label and a description |
| `Content` | [`Stack`](stack.md) | Groups a header, a description, and an error beside a control |
| `Title` | [`Text`](text.md) | A label-sized title that is not a `<label>` |
| `ChoiceCard` | `<label>` | A bordered card around a whole `Field.Root` with a checkbox or radio |
| `Group` | [`Stack`](stack.md) | Spaces fields; the container for `responsive` fields |
| `Separator` | [`Stack`](stack.md) | A row that divides fields |
| `SeparatorContent` | [`Text`](text.md) | The text between two separators |
| `Set` | `<fieldset>` | A group of related fields |
| `SetHeader` | [`Stack`](stack.md) | Groups a set title and a set description |
| `SetTitle` | `<div>` as the `<legend>` | The title of a set |
| `SetDescription` | `<p>` | The description of a set |

- Each part has `data-field` set to its name in kebab case, such as `root`, `set-title`, or `choice-card`.
- `Root` also sets `data-field-orientation`. Base UI sets `data-invalid` and `data-disabled` on the parts.
- `Error` renders nothing while the field is valid. It shows for `invalid` on `Root` or a failed validation.
- A `vertical` field stacks its parts. A `horizontal` field puts the control beside the label, and a `Content` or
  `Header` then takes the room the label would.
- A `responsive` field is vertical until its `Field.Group` is at least `28rem` wide, then horizontal.
  Put `responsive` fields inside a `Field.Group`.
- A control with a `width` keeps it in a horizontal field, and the label takes the rest of the row. The exception is a
  text field beside a `Content` or `Header`: it grows to share the row with them, so its `width` does not fix it.
- Put a `SetHeader` first in a `Set`.

## Examples

A field with a label, a hint, and an error:

```tsx
import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';

<Field.Root invalid>
  <Field.Header>
    <Field.Label htmlFor="email">Email</Field.Label>
    <Field.Description>We only use it to send receipts.</Field.Description>
  </Field.Header>
  <Input id="email" type="email" />
  <Field.Error>Enter a valid email address.</Field.Error>
</Field.Root>
```

A horizontal field with its text beside the control:

```tsx
<Field.Root orientation="horizontal">
  <Field.Content>
    <Field.Header>
      <Field.Label htmlFor="notify">Notifications</Field.Label>
      <Field.Description>Email me about new activity.</Field.Description>
    </Field.Header>
  </Field.Content>
  <Switch.Root id="notify" />
</Field.Root>
```

A set of fields with a divider:

```tsx
<Field.Set>
  <Field.SetHeader>
    <Field.SetTitle>Account</Field.SetTitle>
    <Field.SetDescription>Choose how we reach you.</Field.SetDescription>
  </Field.SetHeader>
  <Field.Group>
    <Field.Root orientation="responsive">...</Field.Root>
    <Field.Separator>
      <Separator />
      <Field.SeparatorContent>or</Field.SeparatorContent>
      <Separator />
    </Field.Separator>
    <Field.Root orientation="responsive">...</Field.Root>
  </Field.Group>
</Field.Set>
```

## API reference

### Field.Root

`Field.Root.Props` is the Base UI field root props plus the prop below. It renders a `Stack` that fills its
container; pass `render` with a `Stack` to change its spacing.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `orientation` | `vertical`, `horizontal`, `responsive` | `vertical` | Where the control sits against its label |
| `invalid` | `boolean` | unset | Marks the label and the error, and the controls that read the field state |
| `disabled` | `boolean` | unset | Greys the label and disables the controls that read the field state |

### Other parts

| Part | Props |
| --- | --- |
| `Field.Label` | Base UI field label props |
| `Field.Description` | Base UI field description props |
| `Field.Error` | Base UI field error props; `match` defaults to `true` |
| `Field.Header`, `Field.Content`, `Field.Title`, `Field.ErrorList` | [`Stack.Props`](stack.md) |
| `Field.Group`, `Field.Separator`, `Field.SetHeader` | [`Stack.Props`](stack.md) without `bleed` and `width` |
| `Field.SeparatorContent`, `Field.SetDescription` | [`Text.Props`](text.md) without `variant` and `render` |
| `Field.ChoiceCard` | [`Box.Props<'label'>`](box.md) without `render`, `bleed`, and `width` |
| `Field.Set` | Base UI fieldset root props |
| `Field.SetTitle` | Base UI fieldset legend props, plus `variant` |

| `SetTitle` prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `legend`, `label` | `legend` | `legend` for a section; `label` is smaller, for a group |

The value types are exported as `Field.Orientation` and `Field.SetTitleVariant`.
