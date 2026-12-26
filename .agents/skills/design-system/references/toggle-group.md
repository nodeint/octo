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

- It renders a [`ControlGroup.Root`](control-group.md) as a `div`; `render` replaces the element. `layout` is the
  `variant` of that root.
- It has `data-toggle-group="root"` and `data-control-group="root"`. `data-control-group-variant` carries `layout`.
  `data-control-group-size`, `data-orientation`, `data-variant`, `data-paint` and `data-wrap` carry the other props.
  `data-bordered` is set when `outline` draws its border on the frame.
- The toggles inside take the identity colors of the group over their own variant, as in
  [`ButtonGroup`](button-group.md). A `size` on the group sizes every toggle, and a toggle cannot override it.
- With `separated`, `outline` draws a border on each toggle. With `segmented` or `grouped`, it draws one on the frame.
- A `segmented` group keeps the default fill of the frame for every `variant`. A pressed toggle paints its own fill.
- A vertical group is a list of rows: its toggles fill the width.
- A wrapping group lets toggles flow onto the next line and can shrink below its content width.
- A focused toggle is raised over its neighbors so its ring shows.
- It takes the props of the Base UI toggle group: `value`, `defaultValue`, `onValueChange`, `multiple`, `disabled`,
  and `loopFocus`.
- `ToggleGroupSeparator` is a line between two toggles. It takes the props of [`ControlGroup.Separator`](control-group.md).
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

One choice in a filled frame:

```tsx
<ToggleGroup layout="segmented" size="sm" defaultValue={['list']} aria-label="View">
  <Toggle value="list">List</Toggle>
  <Toggle value="grid">Grid</Toggle>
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
| `layout` | `separated`, `segmented`, `grouped` | `separated` | Apart, in a filled frame, or joined |
| `orientation` | `horizontal`, `vertical` | `horizontal` | The axis the toggles run along |
| `wrap` | `boolean` | `false` | Toggles wrap onto the next line |
| `divided` | `boolean` | `true` for `outline`, else `false` | A line between neighboring toggles; ignored on `separated` |

`ToggleGroupSeparator.Props` is `ControlGroup.Separator.Props`.

The value type is exported as `ToggleGroup.Variant`. The module exports `ToggleGroup` and `ToggleGroupSeparator`.
