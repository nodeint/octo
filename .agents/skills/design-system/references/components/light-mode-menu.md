# LightModeMenu

`LightModeMenu` is an icon button that opens a menu to pick light, dark, or system mode. It is UI only and stores
nothing.

Source: `packages/ds/src/components/light-mode-menu/LightModeMenu.tsx`.

## Role

- Use `LightModeMenu` when the page offers `system` besides light and dark.
- Use [`LightModeToggle`](light-mode-toggle.md) when the page offers only light and dark.
- It holds only the picked value. Apply `onValueChange` to the theme with `useTheme` from
  [`ThemeProvider`](theme-provider.md).

## Markup

`LightModeMenu` is a single component built from a [`DropdownMenu`](dropdown-menu.md) of radio items.

- The trigger is a ghost icon button. Its glyph is the current mode: `sun` for light, `moon` for dark, and `laptop`
  for system. Its `aria-label` is `Color mode: ` and the current label.
- The popup aligns to the end of the trigger. It holds one radio item per mode, each with an icon, a title, and a
  check on the picked one.
- `value` makes it controlled. Without it, `defaultValue` is the initial mode.

## Examples

Apply the mode to the theme:

```tsx
import { LightModeMenu } from '@workspace/ds/light-mode-menu';
import { useTheme } from '@workspace/ds/theme-provider';

const { mode, setMode } = useTheme();

<LightModeMenu value={mode} onValueChange={setMode} />
```

A small menu that starts in light mode:

```tsx
<LightModeMenu size="sm" defaultValue="light" onValueChange={setMode} />
```

## API reference

`LightModeMenu.Props` has the props below. Every prop is optional.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `value` | `light`, `dark`, `system` | unset | Controlled mode |
| `defaultValue` | `light`, `dark`, `system` | `system` | The initial mode when uncontrolled |
| `onValueChange` | `(value) => void` | unset | Called with the picked mode |
| `size` | `xs`, `sm`, `md`, `lg` | unset | Size of the trigger |
| `disabled` | `boolean` | unset | Disables the trigger |
| `className` | `string` | unset | Class of the trigger |

The value types are exported as `LightModeMenu.Mode` and `LightModeMenu.Size`.
