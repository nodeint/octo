# LightModeToggle

`LightModeToggle` is an icon button that flips between light and dark mode. It is UI only and stores nothing.

Source: `packages/ds/src/components/light-mode-toggle/LightModeToggle.tsx`.

## Role

- Use `LightModeToggle` when the page offers two modes.
- Use [`LightModeMenu`](light-mode-menu.md) when the page also offers `system`.
- It holds only the picked value. Apply `onValueChange` to the theme with `useTheme` from
  [`ThemeProvider`](theme-provider.md).
- `value` is `light` or `dark`, so pass `resolved` from `useTheme`, not `mode`, which can also be `system`.

## Markup

`LightModeToggle` is a single component that renders an icon [`Toggle`](toggle.md) named `Dark mode`.

- It has `data-light-mode-toggle="root"`. It is pressed in dark mode.
- It renders a `sun` and a `moon` [`Icon`](icon.md), with `data-light-mode-toggle` set to `light` and `dark`. CSS
  shows the sun while it is not pressed and the moon while it is, so a controlled value needs no extra render.
- `value` makes it controlled. Without it, `defaultValue` is the initial mode.

## Examples

Apply the mode to the theme:

```tsx
import { LightModeToggle } from '@workspace/ds/light-mode-toggle';
import { useTheme } from '@workspace/ds/theme-provider';

const { resolved, setMode } = useTheme();

<LightModeToggle value={resolved} onValueChange={setMode} />
```

A small toggle that starts in dark mode:

```tsx
<LightModeToggle size="sm" defaultValue="dark" onValueChange={setMode} />
```

## API reference

`LightModeToggle.Props` has the props below. Every prop is optional.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `value` | `light`, `dark` | unset | Controlled mode |
| `defaultValue` | `light`, `dark` | `light` | The initial mode when uncontrolled |
| `onValueChange` | `(value) => void` | unset | Called with `dark` when pressed and `light` when not |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | Size of the toggle |
| `disabled` | `boolean` | `false` | Disables the toggle |
| `className` | `string` | unset | Class of the toggle |

The value types are exported as `LightModeToggle.Mode` and `LightModeToggle.Size`.
