# Appearance axes

`data-appearance-*` attributes on the root element rebind tokens to change the look of a whole page.
Components do not change. The runtime only sets and removes attributes; it sets no inline variables.

Source: `packages/ds/src/styles/appearance/`. The code list is `@workspace/ds/appearance`; keep it in step with these files.

## Axes

| Attribute | Values | Group |
| :--- | :--- | :--- |
| `data-appearance-base` | A gray-family hue: `gray`, `mauve`, `olive`, `sage`, `sand`, `slate` | [Color](color.md) |
| `data-appearance-primary` | A Radix hue id (25 offered); omitted is teal | [Color](color.md) |
| `data-appearance-font` | `system-ui`, `georgia`, `menlo` | [Typography](typography.md) |
| `data-appearance-heading-font` | `inter`, `system-ui`, `georgia`, `menlo` | [Typography](typography.md) |
| `data-appearance-mono-font` | `menlo`, `consolas`, `courier` | [Typography](typography.md) |
| `data-appearance-weight` | `light`, `regular` | [Typography](typography.md) |
| `data-appearance-heading-weight` | `light`, `regular` | [Typography](typography.md) |
| `data-appearance-size` | `small`, `large` | [Typography](typography.md) |
| `data-appearance-heading-size` | `small`, `large` | [Typography](typography.md) |
| `data-appearance-control-height` | `smallest`, `smaller`, `larger`, `largest` | [Layout](layout.md) |
| `data-appearance-control-padding` | `smallest`, `smaller`, `larger`, `largest` | [Layout](layout.md) |
| `data-appearance-control-gap` | `smallest`, `smaller`, `larger`, `largest` | [Layout](layout.md) |
| `data-appearance-layout-spacing` | `smallest`, `smaller`, `larger`, `largest` | [Layout](layout.md) |
| `data-appearance-surface-width` | `smallest`, `smaller`, `larger`, `largest` | [Layout](layout.md) |
| `data-appearance-overlay-width` | `smallest`, `smaller`, `larger`, `largest` | [Layout](layout.md) |
| `data-appearance-surface-radius` | `smallest`, `smaller`, `larger`, `largest` | [Shape](shape.md) |
| `data-appearance-control-radius` | `smallest`, `smaller`, `larger`, `largest`, `pill` | [Shape](shape.md) |
| `data-appearance-shadow` | `flat`, `soft` | [Elevation](elevation.md) |
| `data-appearance-ring-outline` | `thick` | [State](state.md) |
| `data-appearance-ring-halo` | `none`, `thin`, `wide` | [State](state.md) |
| `data-appearance-ring-offset` | `gap` | [State](state.md) |
| `data-appearance-ring-color` | `neutral` | [State](state.md) |

Omit an attribute to get the default for that axis.

## Rules

- Set an axis on `:root`, not on a component.
- Each axis rebinds a set of tokens. Read the group file for the tokens it changes.
- `data-tone` and `data-emphasis` are not appearance axes. They set the role of one element; see [Color](color.md).
