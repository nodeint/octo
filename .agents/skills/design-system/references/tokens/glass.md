# Glass tokens

The translucent fill is `emphasis="glass"`, a surface fill with a translucent alpha, a top highlight and a backdrop blur.
It takes any tone. Source: `packages/ds/src/styles/glass.css` (tokens), `packages/ds/src/styles/theme/emphasis.css` (the
fill), `packages/ds/src/styles/appearance/glass.css` (the steps).

## Tokens

| Token | Sets |
| :--- | :--- |
| `--glass-alpha` | Opacity of the fill over the backdrop |
| `--glass-filter` | Backdrop blur and saturation |
| `--glass-highlight` | Top highlight |
| `--surface-overlay-filter` | Blur of a scrim. Not affected by the glass axis. |

Glass sets only these. Colors, including the edge and the text colors, come from the tone and the emphasis.
Light and dark declare different defaults.

When `prefers-reduced-transparency` is set, or the browser has no `backdrop-filter`, the glass fill is solid and unblurred.

## Usage

- `variant="glass"` is the standard look: `emphasis="glass"`, base tone, edge, and floating shadow.
- `emphasis="glass"` with a `tone` tints the fill; it works on `Box`, `Control`, `Badge`, `Bubble` and `Panel`.
- Do not nest a translucent surface in another.
- An ancestor with `opacity` below 1 stops the blur.
- Write `-webkit-backdrop-filter` before `backdrop-filter`. The build keeps only the last one when the value is `var()`.

## Glass axis

`data-appearance-glass` on `:root` rebinds the glass tokens:

| Value | Effect |
| :--- | :--- |
| `soft` | More opaque, less blur. For readability. |
| `strong` | Shows more of the backdrop |
| `off` | Solid fill |
| omitted | Default |

The default does not guarantee text contrast over a high-contrast backdrop. Use `soft` there.
