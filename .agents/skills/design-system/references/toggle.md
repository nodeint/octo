# Toggle

`Toggle` is a two-state button that stays pressed until it is pressed again, such as mute or pin.

Source: `packages/ds/src/components/toggle/Toggle.tsx`.

## Role

- Use `Toggle` for one binary mode that a person switches on and off.
- Use [`ToggleGroup`](toggle-group.md) for several toggles that share a value.
- Use [`Button`](button.md) for a command that runs once. Use [`Switch`](switch.md) for a setting in a form.
- Use `Toolbar.Toggle` inside a [`Toolbar`](toolbar.md).
- [`LightModeToggle`](light-mode-toggle.md) is a `Toggle` that picks light or dark.

## Markup

`Toggle` is a single component that renders a native `<button>` through [`Action`](action.md) and the Base UI toggle.

- It has `data-toggle="root"` and the Base UI `aria-pressed` and `data-pressed` states.
- Without a `shape`, the content is a row with the control inset. `shape="icon"` is a square for one glyph.
- An icon-only toggle needs `aria-label`.
- With `fillIcon`, the glyph fills while the toggle is pressed. A stroke icon stays an outline otherwise.
- It takes the props of the Base UI toggle: `pressed`, `defaultPressed`, `onPressedChange`, `value`, and `disabled`.
- Inside a [`ToggleGroup`](toggle-group.md), the group sets the paint and the size, and the toggle's own props are the
  fallback.
- `pressedVariant` replaces `variant` or `emphasis` while pressed. It has no visible effect inside a `ToggleGroup`.

## Examples

An icon toggle that fills its glyph when pressed:

```tsx
import { Toggle } from '@workspace/ds/toggle';

<Toggle shape="icon" fillIcon aria-label="Details">
  <Icon name="info" />
</Toggle>
```

A controlled toggle with text:

```tsx
<Toggle variant="outline" pressed={isHidden} onPressedChange={setIsHidden}>
  <Icon name="eye-off" />
  Hidden
</Toggle>
```

A toggle that turns primary while pressed:

```tsx
<Toggle variant="outline" pressedVariant="primary">
  Pinned
</Toggle>
```

## API reference

`Toggle.Props` is the Base UI toggle props plus the props below. Every prop is optional.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `primary`, `contrast`, `secondary`, `outline`, `ghost`, `subtle`, `destructive` | `subtle` | An action preset |
| `emphasis` | `ghost` | unset | Replaces `variant` |
| `pressedVariant` | `primary`, `contrast`, `secondary`, `outline`, `ghost`, `subtle`, `destructive` | unset | An action preset for the pressed toggle |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | Height, padding, gap, radius, and text step |
| `shape` | `default`, `icon` | `default` | `icon` is a square of the control height |
| `fillIcon` | `boolean` | `false` | Fill the glyph while pressed |

The value types are exported as `Toggle.Size` and `Toggle.Shape`.
