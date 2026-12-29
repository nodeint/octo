# Glass tokens

The translucent fill is the `material` axis, separate from tone and emphasis. Two levels are translucent:

| `material` | Use for |
| :--- | :--- |
| `solid` | The default. An opaque fill; no tokens here. |
| `frost` | A light translucent control: a lighter blur, a more opaque fill |
| `glass` | A floating surface: popover, menu, floating toolbar, a `variant="glass"` box |

Source: `packages/ds/src/styles/glass.css` (tokens), `packages/ds/src/styles/theme/material.css` (the fill of each level),
`packages/ds/src/styles/appearance/glass.css` (the `glass` steps).

## Tokens

Each level has its own set, `--material-<level>-*`:

| Token | Sets |
| :--- | :--- |
| `--material-<level>-alpha` | Opacity of the fill over the backdrop |
| `--material-<level>-filter` | Backdrop blur and saturation |
| `--material-<level>-highlight` | Top highlight |
| `--surface-overlay-filter` | Blur of a scrim. Not affected by any material. |

A material sets only these. Colors, including the edge and the text colors, stay with the emphasis.

Levels: `glass`, `frost`. Light and dark declare different defaults.

When `prefers-reduced-transparency` is set, or the browser has no `backdrop-filter`, both levels are solid and unblurred.

## Usage

- `variant="glass"` is the standard look: `surface` emphasis, `material="glass"`, base tone, edge, and floating shadow.
- `material="frost"` on any box or action (`Box`, `Action`, `Panel`) for a light translucent control.
- To tint a material, pass `tone` with `emphasis`. `material` beside `variant` overrides the preset's material.
- Do not nest a translucent surface in another.
- An ancestor with `opacity` below 1 stops the blur.
- Write `-webkit-backdrop-filter` before `backdrop-filter`. The build keeps only the last one when the value is `var()`.

## Glass axis

`data-appearance-glass` on `:root` rebinds the `glass` level only:

| Value | Effect |
| :--- | :--- |
| `soft` | More opaque, less blur. For readability. |
| `strong` | Shows more of the backdrop |
| `off` | Solid fill |
| omitted | Default |

`frost` has no appearance axis. The default does not guarantee text contrast over a high-contrast backdrop. Use `soft` there.
