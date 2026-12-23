# ToggleGroup

`ToggleGroup` is a row or column of [`Toggle`](toggle.md)s that share one value, such as text alignment or the
visible columns of a table.

Source: `packages/ds/src/components/toggle-group/ToggleGroup.tsx`.

## Role

- Use `ToggleGroup` for toggles that belong together. Pick one at a time, or several with `multiple`.
- Use a single [`Toggle`](toggle.md) for one binary mode.
- Use [`ButtonGroup`](button-group.md) for commands that do not hold a state.
- Use [`RadioGroup`](radio-group.md) for a choice in a form.

## Markup

`ToggleGroup` is a single component built on the Base UI toggle group. Put a `Toggle` with a `value` in it for each
choice.

- It renders a [`Stack`](stack.md) by default; `render` replaces it. The group's `orientation` and `wrap` also set
  the stack's.
- It has `data-toggle-group="root"` and `data-group="root"`. `data-orientation`, `data-group-variant`, `data-paint`,
  `data-group-size`, `data-bordered` for `outline`, and `data-wrap` carry the props.
- The toggles inside take the identity colors of the group over their own variant, as in
  [`ButtonGroup`](button-group.md). A `size` on the group sizes every toggle, and a toggle cannot override it.
- A vertical group is a list of rows: its toggles fill the width and align their content to the start.
- A wrapping group lets toggles flow onto the next line and can shrink below its content width.
- A focused toggle is raised over its neighbors so its ring shows.
- It takes the props of the Base UI toggle group: `value`, `defaultValue`, `onValueChange`, `multiple`, `disabled`,
  and `loopFocus`.
- Give the group an `aria-label`. An icon-only toggle needs its own `aria-label`.

## Examples

Text alignment, with the first option pressed:

```tsx
import { ToggleGroup } from '@workspace/ds/toggle-group';

<ToggleGroup defaultValue={['left']} aria-label="Text alignment">
  <Toggle value="left">Left</Toggle>
  <Toggle value="center">Center</Toggle>
  <Toggle value="right">Right</Toggle>
</ToggleGroup>
```

Several options at once, with a border:

```tsx
<ToggleGroup multiple variant="outline" size="sm" aria-label="Visible columns">
  <Toggle value="name">Name</Toggle>
  <Toggle value="owner">Owner</Toggle>
</ToggleGroup>
```

## API reference

`ToggleGroup.Props<Value>` is the Base UI toggle group props, with `Value` extending `string`, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `outline`, `secondary`, `ghost` | `ghost` | `outline` draws a border; `secondary` is a subtle fill |
| `size` | `xs`, `sm`, `md`, `lg` | unset | One step of the control scale for every toggle inside |
| `orientation` | `horizontal`, `vertical` | `horizontal` | The axis the toggles run along |
| `wrap` | `boolean` | `false` | Toggles wrap onto the next line |

The value type is exported as `ToggleGroup.Variant`.
