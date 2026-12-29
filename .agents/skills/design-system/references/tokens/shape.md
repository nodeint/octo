# Shape tokens

Radius and border width. Each has three sets, so an appearance can change each set on its own.

Source: `packages/ds/src/styles/dimension.css`.

## Radius

- Base scale: `--radius-xs`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl`, and `--radius-full` (9999px).
- Control pill: `--control-radius-pill-xs` to `--control-radius-pill-lg`, half the control height.

Sets read the base scale:

| Set | Tokens | Use for |
| :--- | :--- | :--- |
| `surface` | `--surface-radius-xs` to `--surface-radius-lg` | Cards, panes, menus, dialogs, list rows, media |
| `field` | `--field-radius-xs` to `--field-radius-lg`, `--field-radius-block` | Single-line inputs (`xs` to `lg`); multi-line fields (`block`) |
| `action` | `--action-radius-xs` to `--action-radius-lg`, `--action-radius-block` | Buttons, links, tabs (`xs` to `lg`); a stack of actions (`block`) |

- Components read a set, never a raw radius value.
- `pill` is a control height radius, not a set token. Use it only through the `data-appearance-*-radius` axis.

## Border width

| Token | Use for |
| :--- | :--- |
| `--surface-border-width` | Boxes, panes, list rows, tables, modal rules, separators |
| `--field-border-width` | Inputs, choice controls, sliders, toolbars |
| `--action-border-width` | Buttons, badges, tabs |

- A `calc(padding - border)` reads the same set as the border it offsets.
- A stronger line is twice its set.

## Shape axes

| Attribute | Values | Rebinds |
| :--- | :--- | :--- |
| `data-appearance-surface-radius` | `small`, `large`, omitted | `--surface-radius-*` |
| `data-appearance-action-radius` | `small`, `large`, `pill`, omitted | `--action-radius-*` |
| `data-appearance-field-radius` | `small`, `large`, `pill`, omitted | `--field-radius-*` |

- Set action and field to the same value so buttons and inputs match.
- The checkbox keeps its `large` radius, because a round one reads as a radio.
