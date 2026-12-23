# Checkbox

`Checkbox` is a checked, unchecked, or indeterminate choice in a form.

Source: `packages/ds/src/components/checkbox/Checkbox.tsx`.

## Role

- Use `Checkbox` for an independent yes or no choice, or for several choices where any number may be picked.
- Use [`Switch`](switch.md) for a setting that applies at once.
  Use [`RadioGroup`](radio-group.md) when exactly one choice is allowed.
- Pair it with [`Field.Label`](field.md) or [`Label`](label.md) through `htmlFor` and `id`.

## Markup

`Checkbox` is a compound component with two parts, built on the Base UI checkbox.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `<span role="checkbox">` | The box; Base UI adds a hidden input |
| `Indicator` | `<span>` | The glyph; shown only while checked or indeterminate |

- `Root` sets `data-checkbox="root"` and `data-choice-control="root"`. `Indicator` sets `data-checkbox="indicator"`.
- Base UI sets `data-checked`, `data-unchecked`, `data-indeterminate`, `data-disabled`, and `data-invalid` on the parts.
- `Root` with no children renders an `Indicator` with a check glyph and a dash glyph. The dash replaces the check
  while indeterminate. When you pass your own `Indicator`, put the check first and the dash second.
- Set `aria-invalid` or put the box in an invalid [`Field.Root`](field.md) to show the invalid style.

## Examples

A checkbox with its label:

```tsx
import { Checkbox } from '@workspace/ds/checkbox';
import { Field } from '@workspace/ds/field';

<Field.Root orientation="horizontal">
  <Checkbox.Root id="terms" name="terms" />
  <Field.Label htmlFor="terms">Accept terms and conditions</Field.Label>
</Field.Root>
```

A controlled checkbox with a description:

```tsx
const [checked, setChecked] = React.useState(false);

<Field.Root orientation="horizontal">
  <Checkbox.Root id="updates" checked={checked} onCheckedChange={setChecked} />
  <Field.Header>
    <Field.Label htmlFor="updates">Product updates</Field.Label>
    <Field.Description>Receive an email when we ship a feature.</Field.Description>
  </Field.Header>
</Field.Root>
```

A checkbox card around the whole field:

```tsx
<Field.ChoiceCard htmlFor="alerts">
  <Field.Root orientation="horizontal">
    <Checkbox.Root id="alerts" name="alerts" />
    <Field.Header>
      <Field.Title>Enable alerts</Field.Title>
      <Field.Description>You can change this at any time.</Field.Description>
    </Field.Header>
  </Field.Root>
</Field.ChoiceCard>
```

## API reference

### Checkbox.Root

`Checkbox.Root.Props` is the Base UI checkbox root props. `render` defaults to a `<span>`, and `children` to an
`Indicator` with the two glyphs.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `checked` | `boolean` | unset | Controlled state; pair with `onCheckedChange` |
| `defaultChecked` | `boolean` | `false` | Uncontrolled state |
| `indeterminate` | `boolean` | `false` | Shows the dash; the state does not change on its own |
| `disabled`, `readOnly`, `required` | `boolean` | `false` | Base UI state props |
| `name`, `value` | `string` | unset | The form field the hidden input submits |

### Checkbox.Indicator

`Checkbox.Indicator.Props` is the Base UI checkbox indicator props. `render` defaults to a `<span>`.

The types are `Checkbox.Root.Props` and `Checkbox.Indicator.Props`.
