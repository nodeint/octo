# State tokens

The focus ring and the invalid ring. One source for every control, so a change lands everywhere.

Source: `packages/ds/src/styles/state.css`, `packages/ds/src/styles/appearance/ring.css`.

## Two layers

A ring is an outline (a solid stroke) and a halo (a soft `box-shadow`).

| Token | Sets |
| :--- | :--- |
| `--ring-color` | Focus color, the same for every control and tone |
| `--state-invalid-border` | Invalid color |
| `--ring-outline-width` | Stroke width |
| `--ring-outline-offset` | Stroke offset. The default lays the stroke over a 1px border. |
| `--ring-halo-width` | Halo width, shared by focus and invalid |
| `--ring-halo-strength` | Halo strength. A lower share is softer. |
| `--ring-extent` | Room a ring needs outside a control. A container that clips must leave this much. |
| `--state-focus-outline` | Focus outline. Pair it with `--ring-outline-offset`. |
| `--state-focus-halo`, `--state-invalid-halo` | Halo colors |
| `--state-focus-shadow`, `--state-invalid-shadow` | Box shadows built from the halos |

## Usage

- A component draws `--state-focus-outline`, `--ring-outline-offset`, and `--state-focus-shadow` on focus.
- An invalid field reads `--state-invalid-shadow` and `--state-invalid-border` (see `styles/recipes/control.css`).
- Override a `--ring-*` token on `:root` outside any layer only for a value the axes do not offer.

## Ring axes

| Attribute | Values | Effect |
| :--- | :--- | :--- |
| `data-appearance-ring-outline` | `thick` | Heavier stroke |
| `data-appearance-ring-halo` | `none`, `thin`, `wide` | Soft layer. A thinner halo is stronger. |
| `data-appearance-ring-offset` | `gap` | The stroke stands off the control instead of lying on its edge |
| `data-appearance-ring-color` | `neutral` | Text color instead of primary. Invalid stays destructive. |

With `ring-halo="none"` and no `gap`, focus on a solid primary control or a checked box is barely visible,
and a focused invalid field looks the same as an unfocused one. Set `gap` or a halo in that case.
