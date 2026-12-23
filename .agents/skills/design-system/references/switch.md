# Switch

`Switch` is an on or off setting in a form.

Source: `packages/ds/src/components/switch/Switch.tsx`.

## Role

- Use `Switch` for a setting that takes effect as a state, such as notifications on or off.
- Use [`Checkbox`](checkbox.md) for a choice that is submitted with a form, or that combines with others.
- Use [`Toggle`](toggle.md) for a pressed state on a toolbar or a button.
- Name it with [`Field.Label`](field.md) or [`Label`](label.md) through `htmlFor` and `id`, or with `aria-label`.

## Markup

`Switch` is a compound component with two parts, built on the Base UI switch.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `<span role="switch">` | The track; Base UI adds a hidden input |
| `Thumb` | `<span>` | The knob that moves |

- `Root` sets `data-switch="root"`, `data-size`, and `data-choice-control="root"`. `Thumb` sets `data-switch="thumb"`.
- Base UI sets `data-checked`, `data-unchecked`, `data-disabled`, and `data-invalid` on the parts.
- `Root` with no children renders a `Thumb`.

## Examples

A switch with a label and a description, the switch at the end:

```tsx
import { Field } from '@workspace/ds/field';
import { Switch } from '@workspace/ds/switch';

<Field.Root orientation="horizontal">
  <Field.Header>
    <Field.Label htmlFor="share">Share across devices</Field.Label>
    <Field.Description>Focus turns off when you leave the app.</Field.Description>
  </Field.Header>
  <Switch.Root id="share" />
</Field.Root>
```

A small switch that starts on:

```tsx
<Field.Root orientation="horizontal">
  <Switch.Root id="compact" size="sm" defaultChecked />
  <Field.Label htmlFor="compact">Compact mode</Field.Label>
</Field.Root>
```

## API reference

### Switch.Root

`Switch.Root.Props` is the Base UI switch root props, plus the prop below. `render` defaults to a `<span>`, and
`children` to a `Thumb`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `size` | `md`, `sm` | `md` | The track and thumb size |
| `checked` | `boolean` | unset | Controlled state; pair with `onCheckedChange` |
| `defaultChecked` | `boolean` | `false` | Uncontrolled state |
| `disabled`, `readOnly`, `required` | `boolean` | `false` | Base UI state props |
| `name` | `string` | unset | The form field the hidden input submits |

### Switch.Thumb

`Switch.Thumb.Props` is the Base UI switch thumb props. `render` defaults to a `<span>`.

The value type is exported as `Switch.Size`.
