# ThemeProvider

`ThemeProvider` owns the theme of the page: it stores the light mode and the appearance, applies both to the root
element, and shares them through `useTheme`. `ThemeScript` in the document head avoids a flash of the wrong theme.

Source: `packages/ds/src/components/theme-provider/ThemeProvider.tsx` and `ThemeScript.tsx`.

## Role

- Use `ThemeProvider` once, near the root of the app, so that light, dark, and system modes work.
- Use `useTheme` to read or change the mode and the appearance.
- Do not set `data-appearance-*` on the root element beside the provider: it overwrites them.
- [`LightModeMenu`](light-mode-menu.md) and [`LightModeToggle`](light-mode-toggle.md) are the UI for picking a mode.
  They store nothing, so wire them to `useTheme`.

## Markup

`ThemeProvider` renders no element. It has no parts apart from `ThemeScript`, a second export.

- The mode is `light`, `dark`, or `system`. It is stored in `localStorage` under `storageKey`, so tabs share it.
  A stored value that is not a mode falls back to `defaultMode`.
- The resolved theme is `light` or `dark`: `system` follows the operating system's `prefers-color-scheme`.
- Applying a theme toggles the `dark` class and sets `color-scheme` on the root element. Color transitions are switched
  off for that change, so the elements do not fade one by one.
- `setMode` spreads the new theme as a circle through a view transition, while the browser supports it, motion is not
  reduced, and the look changes. The circle starts at `origin`, else at the last pointer press, else at the page center.
  Otherwise the change is instant.
- If storage is blocked, the change still applies to the page.
- The appearance is one JSON object in `localStorage` under `appearance`, keyed by the axes of
  `@workspace/ds/appearance`. An unknown axis or value is dropped. An axis left out sets no attribute.
- Applying an appearance sets or removes the `data-appearance-*` attributes, without the reveal.
- While hydrating `appearance` is empty, and the attributes that `ThemeScript` set stay.
- `ThemeScript` renders an inline `<script>` that applies the stored mode and appearance before React runs. Put it in the document
  head, and put `suppressHydrationWarning` on the `<html>` element, because the script changes its attributes.
- `useTheme` throws outside a `ThemeProvider`.

## Examples

The provider around the app, and the script in the head of the document, with matching keys:

```tsx
import { ThemeProvider, ThemeScript } from '@workspace/ds/theme-provider';

<ThemeScript storageKey="app-theme" defaultMode="system" />

<ThemeProvider storageKey="app-theme" defaultMode="system">{children}</ThemeProvider>
```

A control that flips between light and dark:

```tsx
import { useTheme } from '@workspace/ds/theme-provider';

function ThemeFlip(): React.JSX.Element {
  const { resolved, setMode } = useTheme();
  return (
    <Button onClick={() => setMode(resolved === 'dark' ? 'light' : 'dark')}>
      {resolved === 'dark' ? 'Light' : 'Dark'}
    </Button>
  );
}
```

A control that picks the primary hue:

```tsx
const { appearance, setAppearance } = useTheme();

<Button onClick={() => setAppearance({ primary: 'blue' })}>{appearance.primary ?? 'teal'}</Button>
```

## API reference

### ThemeProvider

`ThemeProvider.Props` is the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `defaultMode` | `light`, `dark`, `system` | `system` | The mode used until the user picks one |
| `storageKey` | `string` | `theme` | The `localStorage` key that holds the mode; pass the same value to `ThemeScript` |
| `children` | `React.ReactNode` | unset | |

The value types are exported as `ThemeProvider.Mode`, `ThemeProvider.Resolved` and `ThemeProvider.Change`.

### ThemeScript

`ThemeScript.Props` is the props below. Both values must match the `ThemeProvider`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `storageKey` | `string` | `theme` | The `localStorage` key that holds the mode |
| `defaultMode` | `light`, `dark`, `system` | `system` | The mode used when nothing is stored |

### useTheme

`useTheme()` returns the object below.

| Field | Type | Notes |
| --- | --- | --- |
| `mode` | `light`, `dark`, `system` | The mode the user picked |
| `resolved` | `light`, `dark` | The theme in effect |
| `setMode` | `(mode, options?) => void` | Applies and stores a mode; `options.origin` is the circle's center in viewport pixels, as `{ x, y }` |
| `appearance` | `Appearance` | The picked value of each axis; an axis left out keeps the default look |
| `setAppearance` | `(change: ThemeProvider.Change) => void` | Applies and stores the given axes; `undefined` returns one to the default |
| `resetAppearance` | `() => void` | Returns every axis to the default; the mode stays |
