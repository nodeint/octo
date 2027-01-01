# Layout tokens

Space, box and control sizes, widths, icon sizes, and control inset and gap.

Source: `packages/ds/src/styles/dimension.css`, `packages/ds/src/styles/foundations.css` (`--inset-*`).

## Space

- `--space-xxs`, `--space-xs`, `--space-sm`, `--space-md`, `--space-lg`, `--space-xl`, `--space-2xl`,
  `--space-3xl`, `--space-4xl`: one scale for padding and for the gap between children.
- Outside the design system, spacing uses one step of this scale.
- `--inset-block-start`, `--inset-block-end`, `--inset-inline-start`, `--inset-inline-end`: padding of one box per side.
  The nearest container sets these for its children.

## Box size

- `--surface-w-xs` to `--surface-w-5xl`: fixed and capped widths, one step about a third wider than the last.
- `--surface-h-xs` to `--surface-h-2xl`: fixed and capped heights. Stop at `2xl`. For taller content, use `full` or `available`.
- Below `xs` is a control size, not a box size.

## Modal and popup width

- `--modal-w-sm` to `--modal-w-xl`: one step per `size` of a dialog or alert dialog. `sm` is also the width of a side drawer.
- `--popup-w-sm` to `--popup-w-xl`: one step per `width` of a popover, menu, select, or combobox.

Each scale is separate, so a modal or popup can be tuned without moving fields or boxes.

## Control size

- `--control-h-xs` to `--control-h-lg`: control height. One step owns height, inline padding, and gap.
- `--control-target-min`: touch target. `1rem` for a fine pointer, `2.75rem` for a coarse pointer (`pointer: coarse`).
- `--control-inset-xxs` to `--control-inset-lg`: inline padding of a control: a button, link, tab, or field.
- `--control-gap-xs` to `--control-gap-lg`: gap between parts of a control.

## Icon size

- `--icon-xs` to `--icon-xl`: the icon inside a control, beside its text.

## Density axes

Six axes on `:root`, each with four steps either side of the default. Omit the attribute for the default:

| Attribute | Scale variable | Rebinds |
| :--- | :--- | :--- |
| `data-appearance-control-height` | `--control-height-scale` | `--control-h-*`; checkbox, radio and switch sizes |
| `data-appearance-control-padding` | `--control-padding-scale` | `--control-inset-*` |
| `data-appearance-control-gap` | `--control-gap-scale` | `--control-gap-*` |
| `data-appearance-layout-spacing` | `--layout-spacing-scale` | `--space-*`, the padding and gap scale outside a control |
| `data-appearance-surface-width` | `--surface-width-scale` | `--surface-w-*` |
| `data-appearance-overlay-width` | `--overlay-width-scale` | `--modal-w-*` and `--popup-w-*` |

Values: `smallest`, `smaller`, `larger`, `largest`. Each step is `--density-step` (1.125) times the one before, so
`smaller` is 1 / 1.125 and `largest` is 1.125². Every scaled token is its default value times its scale variable, which
is 1 when the attribute is omitted. `--density-step` and the scale variables are declared in `dimension.css`.

Each axis moves only its own tokens. Control padding and layout spacing are separate, so a change to one does not move
the other.
