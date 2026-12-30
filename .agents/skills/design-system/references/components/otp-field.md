# OtpField

`OtpField` is a one-time code entered one character per box.

Source: `packages/ds/src/components/otp-field/OtpField.tsx`.

## Role

- Use `OtpField` for a verification code or a PIN with a known length.
- Use [`Input`](input.md) for any other short text.
- Wrap it in a [`Field.Root`](field.md) to give it a label and an error.

## Markup

`OtpField` is a compound component with four parts, built on the Base UI OTP field.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | Base UI OTP field root | Holds the value and the `length` |
| `Input` | `<input>` | One slot; render one for each character |
| `Group` | `<div>` | Keeps several slots together |
| `Separator` | `<div role="separator">` | A short dash between groups |

- Each part has `data-otp-field` set to `root`, `input`, `group`, or `separator`.
- `Root` also sets `data-control-size`. Each `Input` is a `Control.Field` (`data-control="field"`), so a `Field` can mark it invalid
  or disabled.
- The number of `Input` parts must equal `length`.
- A slot is square: its side is the field height of the size.
- The row never wraps, because a code split across lines reads wrongly. Make sure its container is wide enough.
- The first slot takes the name of the field's label. Each later slot is named `Character N of L`, unless you pass
  `aria-label` or `aria-labelledby`.

## Examples

A six-character code in two groups, with a label:

```tsx
import { Field } from '@workspace/ds/field';
import { OtpField } from '@workspace/ds/otp-field';

<Field.Root>
  <Field.Label>Verification code</Field.Label>
  <OtpField.Root length={6}>
    <OtpField.Group>
      <OtpField.Input />
      <OtpField.Input />
      <OtpField.Input />
    </OtpField.Group>
    <OtpField.Separator />
    <OtpField.Group>
      <OtpField.Input />
      <OtpField.Input />
      <OtpField.Input />
    </OtpField.Group>
  </OtpField.Root>
</Field.Root>
```

A four-character code that reports when it is complete:

```tsx
<OtpField.Root length={4} size="lg" onValueComplete={(value) => verify(value)}>
  <OtpField.Input />
  <OtpField.Input />
  <OtpField.Input />
  <OtpField.Input />
</OtpField.Root>
```

## API reference

### OtpField.Root

`OtpField.Root.Props` is the Base UI OTP field root props plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | The side of each slot |
| `length` | `number` | required | The number of characters |
| `value`, `defaultValue` | `string` | unset | Controlled and uncontrolled value |
| `onValueChange` | `(value, details) => void` | unset | Called when the value changes; `details.reason` says why |
| `onValueComplete` | `(value, details) => void` | unset | Called when the value becomes complete, or when a complete value is pasted over a complete one |
| `onValueInvalid` | `(value, details) => void` | unset | Called with the attempted text when characters are rejected |
| `validationType` | `numeric`, `alpha`, `alphanumeric`, `none` | `numeric` | The characters a slot accepts |
| `mask` | `boolean` | `false` | Hides the characters |
| `disabled`, `readOnly`, `required` | `boolean` | `false` | As on a native field |
| `name` | `string` | unset | Identifies the field when a form is submitted |

### Other parts

| Part | Props |
| --- | --- |
| `OtpField.Input` | Base UI OTP field input props; `render` keeps the slot's refs and focus handling |
| `OtpField.Group` | Native `<div>` props and `render` |
| `OtpField.Separator` | Native `<div>` props and `render` |

The state and event types are exported as `OtpField.Root.State`, `OtpField.Root.ChangeEventDetails`,
`OtpField.Root.InvalidEventDetails`, and `OtpField.Root.CompleteEventDetails`.
