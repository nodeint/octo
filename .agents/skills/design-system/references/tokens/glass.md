# Glass tokens

One material for floating surfaces: popover, menu, floating toolbar. Do not use it on a panel at rest.

Source: `packages/ds/src/styles/glass.css`, `packages/ds/src/styles/appearance/glass.css`,
`packages/ds/src/styles/theme/emphasis.css` (`surface-glass`).

## Tokens

| Token | Sets |
| :--- | :--- |
| `--surface-glass-alpha` | Opacity of the fill over the backdrop |
| `--surface-glass-filter` | Backdrop blur and saturation |
| `--surface-glass-highlight` | Top highlight |
| `--surface-glass-edge` | Edge strength |
| `--surface-glass-fg-lift` | How far the quiet text colors move toward the full text color, for readability on glass |
| `--surface-overlay-filter` | Blur of a scrim. Not affected by the glass axis. |

Light and dark declare different defaults.

When `prefers-reduced-transparency` is set, or the browser has no `backdrop-filter`, the fill is solid and the blur is `none`.

## Usage

- Use `variant="glass"` for the standard look.
- To tint it, pass `tone` with `emphasis="surface-glass"`. `tone` next to `variant` is ignored.
- Do not nest a glass surface in another.
- An ancestor with `opacity` below 1 stops the blur.
- Write `-webkit-backdrop-filter` before `backdrop-filter`. The build keeps only the last one when the value is `var()`.

## Glass axis

`data-appearance-glass` on `:root`:

| Value | Effect |
| :--- | :--- |
| `soft` | More opaque, less blur. For readability. |
| `strong` | Shows more of the backdrop |
| `off` | Solid fill |
| omitted | Default |

The default does not guarantee text contrast over a high-contrast backdrop. Use `soft` there.
