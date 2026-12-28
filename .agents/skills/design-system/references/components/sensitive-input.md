# SensitiveInput

`SensitiveInput` is a password or API key field with a show/hide button and a copy button.

Source: `packages/ds/src/components/sensitive-input/SensitiveInput.tsx`.

## Role

- Use `SensitiveInput` for a password, a token, or an API key that the user may need to reveal or copy.
- Use [`Input`](input.md) for text that is not secret.
- Use [`InputGroup`](input-group.md) for any other field with addons; `SensitiveInput` builds on it.
- Wrap it in a [`Field.Root`](field.md) to give it a label and an error. A disabled field disables both buttons.

## Markup

`SensitiveInput` is a compound component with four parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`InputGroup.Root`](input-group.md) | Holds whether the value is shown |
| `Input` | [`Input`](input.md) | Masked until revealed |
| `Toggle` | [`InputGroup.Button`](input-group.md) | Shows and hides the value; sets `aria-pressed` |
| `Copy` | [`InputGroup.Button`](input-group.md) | Writes the value to the clipboard |

- `Root` sets `data-sensitive-input="root"`; the other parts set `input`, `toggle`, or `copy`.
- Put `Input` in `Root`, and `Toggle` and `Copy` in an [`InputGroup.Addon`](input-group.md) with
  `align="inline-end"`.
- `Input` is `type="password"` until revealed, then `type="text"`. You cannot set `type`.
- Without `autoComplete`, `Input` sets `autoComplete="off"` and asks 1Password, LastPass, and Bitwarden to leave it
  alone, which suits an API key. For a login, pass `current-password` or `new-password`.
- `Toggle` and `Copy` are icon buttons and need an `aria-label`. The label of `Toggle` stays the same in both states.
- Both buttons keep the focus in the input when pressed.
- `Copy` announces `copiedMessage` to screen readers after a copy, and its `isCopied` state lasts two seconds.
  An empty value is not copied.

## Examples

An API key with both buttons:

```tsx
import { Icon } from '@workspace/ds/icon';
import { InputGroup } from '@workspace/ds/input-group';
import { SensitiveInput } from '@workspace/ds/sensitive-input';

<SensitiveInput.Root>
  <SensitiveInput.Input aria-label="API key" defaultValue="sk-test-4f9a2c71d8" />
  <InputGroup.Addon align="inline-end">
    <SensitiveInput.Toggle aria-label="Show value">
      {({ isRevealed }) => <Icon name={isRevealed ? 'eye-off' : 'eye'} />}
    </SensitiveInput.Toggle>
    <SensitiveInput.Copy aria-label="Copy value">
      {({ isCopied }) => <Icon name={isCopied ? 'check' : 'copy'} />}
    </SensitiveInput.Copy>
  </InputGroup.Addon>
</SensitiveInput.Root>
```

A new password in a field with an error:

```tsx
<Field.Root invalid>
  <Field.Label>Password</Field.Label>
  <SensitiveInput.Root>
    <SensitiveInput.Input autoComplete="new-password" />
    <InputGroup.Addon align="inline-end">
      <SensitiveInput.Toggle aria-label="Show value">
        {({ isRevealed }) => <Icon name={isRevealed ? 'eye-off' : 'eye'} />}
      </SensitiveInput.Toggle>
    </InputGroup.Addon>
  </SensitiveInput.Root>
  <Field.Error>Use at least 12 characters.</Field.Error>
</Field.Root>
```

## API reference

### SensitiveInput.Root

`SensitiveInput.Root.Props` is [`InputGroup.Root.Props`](input-group.md) plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | As `InputGroup.Root` | `field` | The border and fill of the group |
| `revealed` | `boolean` | unset | Controls whether the value shows as text |
| `defaultRevealed` | `boolean` | `false` | Whether an uncontrolled field starts revealed |
| `onRevealedChange` | `(isRevealed: boolean) => void` | unset | Called when the toggle changes the state |

### Other parts

| Part | Props |
| --- | --- |
| `SensitiveInput.Input` | [`Input.Props`](input.md) without `type`, `size`, `width`, and `render` |
| `SensitiveInput.Toggle` | [`InputGroup.Button.Props`](input-group.md); `children` may be a function of `{ isRevealed }` |
| `SensitiveInput.Copy` | As `Toggle`, with `children` a function of `{ isCopied }`, plus the props below |

| `Copy` prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `onValueCopied` | `() => void` | unset | Called after the value is written |
| `onCopyError` | `(error: unknown) => void` | unset | Receives a failed write; without it the rejection is left unhandled |
| `copiedMessage` | `string` | `Copied` | Announced to screen readers after a copy |

The state types are exported as `SensitiveInput.Toggle.State` and `SensitiveInput.Copy.State`.
