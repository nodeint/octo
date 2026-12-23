# RadioGroup

`RadioGroup` is one choice among a few options that stay visible.

Source: `packages/ds/src/components/radio-group/RadioGroup.tsx`.

## Role

- Use `RadioGroup` when exactly one of two to five options must be picked and the reader should see them all.
- Use [`Select`](select.md) for a longer list, and [`Checkbox`](checkbox.md) for choices that combine.
- Use [`ToggleGroup`](toggle-group.md) for a choice that acts on the view, not in a form.

## Markup

`RadioGroup` is a compound component with three parts, built on the Base UI radio group and radio.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `<div role="radiogroup">` | Holds the value; lays its children out in a grid |
| `Item` | `<span role="radio">` | One option; Base UI adds a hidden input |
| `Indicator` | `<span>` | The dot; shown only while the item is picked |

- Each part has `data-radio-group` set to `root`, `item`, or `indicator`. `Item` also sets
  `data-choice-control="root"`.
- Base UI sets only `data-disabled` on `Root`. `Item` and `Indicator` get `data-checked`, `data-unchecked`,
  `data-disabled`, `data-readonly`, `data-required`, and the validity hooks such as `data-invalid`.
- `Item` with no children renders an `Indicator`.
- `Root` is a grid with a `gap` of `--control-gap-md`, so children are spaced. Put a [`Field.Root`](field.md)
  around each item and its label, as in the examples.

## Examples

A group with a label for each item:

```tsx
import { Field } from '@workspace/ds/field';
import { RadioGroup } from '@workspace/ds/radio-group';

<RadioGroup.Root defaultValue="comfortable" name="density">
  <Field.Root orientation="horizontal">
    <RadioGroup.Item value="default" id="density-default" />
    <Field.Label htmlFor="density-default">Default</Field.Label>
  </Field.Root>
  <Field.Root orientation="horizontal">
    <RadioGroup.Item value="comfortable" id="density-comfortable" />
    <Field.Label htmlFor="density-comfortable">Comfortable</Field.Label>
  </Field.Root>
</RadioGroup.Root>
```

A controlled group with a card for each item:

```tsx
const [plan, setPlan] = React.useState('plus');

<RadioGroup.Root value={plan} onValueChange={setPlan}>
  <Field.ChoiceCard htmlFor="plan-plus">
    <Field.Root orientation="horizontal">
      <Field.Header>
        <Field.Title>Plus</Field.Title>
        <Field.Description>For individuals and small teams.</Field.Description>
      </Field.Header>
      <RadioGroup.Item value="plus" id="plan-plus" />
    </Field.Root>
  </Field.ChoiceCard>
</RadioGroup.Root>
```

## API reference

### RadioGroup.Root

`RadioGroup.Root.Props` is the Base UI radio group props. `render` defaults to a `<div>`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `value` | any | unset | Controlled value; pair with `onValueChange` |
| `defaultValue` | any | unset | Uncontrolled value |
| `disabled`, `readOnly`, `required` | `boolean` | `false` | Apply to every item |
| `name` | `string` | unset | The form field the hidden input submits |

### RadioGroup.Item

`RadioGroup.Item.Props` is the Base UI radio root props. `render` defaults to a `<span>`, and `children` to an
`Indicator`. `value` is required; `disabled` turns off one item.

### RadioGroup.Indicator

`RadioGroup.Indicator.Props` is the Base UI radio indicator props. `render` defaults to a `<span>`.
