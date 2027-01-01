# Shape tokens

Radius and border width. Radius has two sets, surface and control, and border width has two, so an appearance can change each set on its own.

Source: `packages/ds/src/styles/dimension.css`.

## Radius

- Base scale: `--radius-xs`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl`, and `--radius-full` (9999px).
- Control pill: `--control-radius-pill-xs` to `--control-radius-pill-lg`, half the control height.

Sets read the base scale:

| Set | Tokens | Use for |
| :--- | :--- | :--- |
| `surface` | `--surface-radius-xs` to `--surface-radius-lg` | Cards, panes, menus, dialogs, list rows, media |
| `control` | `--control-radius-xs` to `--control-radius-lg`, `--control-radius-block` | Buttons, links, tabs, single-line inputs (`xs` to `lg`); multi-line fields and a stack of actions (`block`) |

- Components read a set, never a raw radius value.
- `pill` is a control height radius, not a set token. Use it only through the `data-appearance-control-radius` axis.

## Border width

| Token | Use for |
| :--- | :--- |
| `--surface-border-width` | Boxes, panes, list rows, tables, modal rules, separators |
| `--control-border-width` | Buttons, badges, tabs, inputs, choice controls, sliders, toolbars |

- A `calc(padding - border)` reads the same set as the border it offsets.
- A stronger line is twice its set.

## Shape axes

| Attribute | Values | Rebinds |
| :--- | :--- | :--- |
| `data-appearance-surface-radius` | `smallest`, `smaller`, `larger`, `largest`, omitted | `--surface-radius-*`, tooltip arrow |
| `data-appearance-control-radius` | `smallest`, `smaller`, `larger`, `largest`, `pill`, omitted | `--control-radius-*` and `--checkbox-radius` |

- The checkbox keeps its `large` radius, because a round one reads as a radio.
