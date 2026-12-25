# ButtonGroup

`ButtonGroup` joins related actions edge to edge in one painted strip.

Source: `packages/ds/src/components/button-group/ButtonGroup.tsx`.

## Role

- Use `ButtonGroup` for a few related commands that read as one control, such as previous and next or a split action.
- Use [`Stack`](stack.md) with a gap for buttons that stand apart.
- Use [`ToggleGroup`](toggle-group.md) for toggles that share a value.
- Use [`Toolbar`](toolbar.md) for a strip of buttons, toggles, and inputs with one focus stop.

## Markup

`ButtonGroup` is a compound component with two parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`ControlGroup.Root`](control-group.md), `grouped`: a `div` with `role="group"` | Owns the paint and the one border |
| `Separator` | [`ControlGroup.Separator`](control-group.md) | A line between two items |

- `Root` has `data-button-group="root"`, `data-control-group="root"`, and `data-control-group-variant="grouped"`.
  `data-orientation`, `data-variant`, `data-paint`, `data-control-group-size`, and, for `outline`, `data-bordered`
  carry the props.
- The buttons inside take the identity colors of the group over their own variant. Focus and invalid paint stay with
  the child.
- A `size` on the group sizes every button inside, and a button cannot override it. Without `size`, each button
  keeps its own.
- `Separator` has `data-button-group="separator"`, `data-control-group="separator"`, and `data-bleed` when `bleed` is set. It is vertical by default.
  In a vertical group, set `orientation="horizontal"` on it.
- Give the group an `aria-label` that names what the actions do together.

## Examples

Two buttons with a line between them:

```tsx
import { ButtonGroup } from '@workspace/ds/button-group';

<ButtonGroup.Root aria-label="Pages">
  <Button shape="icon" aria-label="Previous"><Icon name="chevron-left" /></Button>
  <ButtonGroup.Separator />
  <Button shape="icon" aria-label="Next"><Icon name="chevron-right" /></Button>
</ButtonGroup.Root>
```

A vertical group with a filled paint:

```tsx
<ButtonGroup.Root aria-label="Export" orientation="vertical" variant="secondary" size="sm">
  <Button>PDF</Button>
  <ButtonGroup.Separator orientation="horizontal" />
  <Button>CSV</Button>
</ButtonGroup.Root>
```

## API reference

### ButtonGroup.Root

`ButtonGroup.Root.Props` is the props of a `div` plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `orientation` | `horizontal`, `vertical` | `horizontal` | The axis the buttons run along |
| `variant` | `outline`, `secondary`, `primary` | `outline` | Only `outline` draws a border; `secondary` is a subtle fill, `primary` the solid primary fill |
| `size` | `xs`, `sm`, `md`, `lg` | unset | One step of the control scale for every button inside |

### ButtonGroup.Separator

`ButtonGroup.Separator.Props` is [`Separator`](separator.md) `Props` plus the prop below.
`orientation` defaults to `vertical`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `bleed` | `boolean` | `false` | Runs the line the full length of the group; off, it stops short of the group's edge |

The value types are exported as `ButtonGroup.Orientation`, `ButtonGroup.Variant`, and `ButtonGroup.Size`.
