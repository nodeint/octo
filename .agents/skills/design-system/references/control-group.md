# ControlGroup

`ControlGroup` lays out related controls: their size, corners and separators.

Source: `packages/ds/src/components/control-group/ControlGroup.tsx`.

## Role

- Use `ControlGroup` to give buttons, toggles and fields one row height and one join.
- `ControlGroup` sets no color on its items. Each keeps its own paint.
- `variant` sets the layout here. On `Action` and [`ButtonGroup`](button-group.md) it sets the color.
- `ControlGroup` holds no selection. Use [`ToggleGroup`](toggle-group.md) or [`Tabs`](tabs.md) for that.

## Markup

`ControlGroup` is a compound component with three parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `div` with `role="group"` | Owns the size, the layout and its own frame |
| `Section` | `div` | Collects items inside a `grouped` root without breaking the join |
| `Separator` | [`Separator`](separator.md) | A line between two items |

- `Root` has `data-control-group="root"` and `data-control-group-variant`. `data-control-group-size`,
  `data-orientation`, `data-paint` and `data-bordered` carry the other props.
- A `size` on the group sizes every item. Without `size`, each item keeps its own.
- An item of a `grouped` root is a button, a toggle, a field, or a nested `segmented` or `separated` group. A nested
  `grouped` group keeps its own frame and corners.
- `Section` has `data-control-group="section"`.
- `Separator` has `data-control-group="separator"`, and `data-bleed` when `bleed` is set. It is vertical by default.
  In a vertical group, set `orientation="horizontal"` on it.
- Give the group an `aria-label` that names what the controls do together.

| Variant | Frame | Items |
| --- | --- | --- |
| `segmented` | Filled, flush with the items | Own border, the corner of the frame, padding one step tighter |
| `grouped` | Border drawn over the items when `bordered` | No border; only the two ends are rounded |
| `separated` | None | Stand apart, with their own border and corner |

## Examples

Two buttons in one bordered frame:

```tsx
import { ControlGroup } from '@workspace/ds/control-group';

<ControlGroup.Root variant="grouped" size="sm" bordered aria-label="Pages">
  <Button variant="ghost">Previous</Button>
  <ControlGroup.Separator />
  <Button variant="ghost">Next</Button>
</ControlGroup.Root>
```

Two sets of controls in one strip:

```tsx
<ControlGroup.Root variant="grouped" bordered aria-label="Editing">
  <ControlGroup.Section aria-label="Style">
    <Toggle>Bold</Toggle>
    <Toggle>Italic</Toggle>
  </ControlGroup.Section>
  <ControlGroup.Separator />
  <Button variant="ghost">Undo</Button>
</ControlGroup.Root>
```

## API reference

### ControlGroup.Root

`ControlGroup.Root.Props` is the props of a `div`, `render`, and the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `segmented`, `grouped`, `separated` | required | The layout |
| `size` | `xs`, `sm`, `md`, `lg` | unset | One step of the control scale; sets the height of the row |
| `orientation` | `horizontal`, `vertical` | `horizontal` | The axis the items run along |
| `tone` | a surface tone | unset | The paint of the frame; give it together with `emphasis`; not on `separated` |
| `emphasis` | a surface emphasis | unset | Give it together with `tone`; not on `separated` |
| `bordered` | `boolean` | `false` | A border on the frame; not on `separated` |
| `divided` | `boolean` | `false` | A line between neighboring items; items inside a `Section` get none; ignored on `separated` |

### ControlGroup.Section

`ControlGroup.Section.Props` is the props of a `div` and `render`.

### ControlGroup.Separator

`ControlGroup.Separator.Props` is [`Separator`](separator.md) `Props` plus the prop below.
`orientation` defaults to `vertical`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `bleed` | `boolean` | `false` | Runs the line the full length of the group; off, it stops short of the group's edge |

The value types are exported as `ControlGroup.Orientation`, `ControlGroup.Variant`, and `ControlGroup.Size`.
