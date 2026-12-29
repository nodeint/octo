# Motion, stacking, and opacity tokens

Durations, easings, z-index levels, and the dim opacity.

Source: `packages/ds/src/styles/foundations.css`.

## Motion

| Token | Value | Use for |
| :--- | :--- | :--- |
| `--motion-duration-fast` | 100ms | Quick feedback |
| `--motion-duration-normal` | 200ms | Standard transitions |
| `--motion-duration-slow` | 300ms | Larger movements |
| `--ease-standard` | `cubic-bezier(0.6, 0, 0.2, 1)` | Movement between states |
| `--ease-enter` | `cubic-bezier(0.3, 0.8, 0.6, 1)` | Elements appearing |
| `--ease-exit` | `cubic-bezier(0.7, 0.1, 0.75, 0.9)` | Elements leaving |
| `--default-transition-duration` | 100ms | A plain `transition` (hover) |
| `--default-transition-timing-function` | `cubic-bezier(0.25, 0.1, 0.25, 1)` | A plain `transition` (hover) |

- Use these tokens, not raw `ms` or easing values.

## Z-index

| Token | Value | Use for |
| :--- | :--- | :--- |
| `--z-base` | 0 | Default stacking |
| `--z-raised` | 10 | Content raised above its siblings |
| `--z-chrome` | 20 | Fixed chrome inside one surface |
| `--z-floating` | 500 | Every portaled layer |
| `--z-top` | 10000 | Topmost layer |

- Local levels stack content inside one surface.
- Every portaled layer uses `--z-floating`. DOM order decides between them, so a menu inside a dialog stays above it.

## Opacity

- `--opacity-dim`: 0.5. Fades content that is switched off or quiet.
- A fade that carries no meaning uses the muted color instead.
