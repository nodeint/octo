# ColorSwatchPicker

`ColorSwatchPicker` picks one color from a set of swatches.

Source: `packages/ds/src/components/color-swatch-picker/ColorSwatchPicker.tsx`.

## Role

- Use `ColorSwatchPicker` when the reader picks a color from a fixed set, such as a label color.
- Use [`RadioGroup`](radio-group.md) for a choice that is not a color.
- It always has a value, so it cannot express "no color".
- It has no form `name`; keep the value in state to submit it.

## Markup

`ColorSwatchPicker` is a compound component with two parts, built on the React Aria color swatch picker.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `<div role="listbox">` | Holds the value; named "Color swatches" without an `aria-label` |
| `Item` | `<div role="option">` | One swatch, an [`Control.Action`](control.md) |

- Each element has `data-color-swatch-picker` set to `root`, `item`, `swatch` (the fill) or `mark` (the check).
- `Root` sets `data-layout`. `Item` gets `data-selected`, `data-disabled` and `data-focus-visible`.
- Arrow keys move focus. A press, Enter or Space selects.

## Values and colors

- A color is a string or a React Aria `Color`. `onChange` gives a `Color`; store `color.toString('hexa')` to keep
  alpha.
- Strings are hex, or comma-separated `rgb()`, `rgba()`, `hsl()`, `hsla()` and `hsb()`.
- Other strings throw, including `var(--blue-9)`, `oklch()`, `color()`, named colors and `rgb(255 0 0)`.
- Without `value` and `defaultValue` the value is `#000000`: a black swatch shows as selected. To start with no
  visible choice, offer no black swatch.
- A value that matches no item selects nothing.
- Each color appears once in a picker. Duplicates are not detected.
- `colorName` names a swatch for assistive technology. Without it React Aria describes the color. Typeahead always
  matches that description, not `colorName`.

## Examples

Named swatches as circles:

```tsx
import { ColorSwatchPicker } from '@workspace/ds/color-swatch-picker';

<ColorSwatchPicker.Root aria-label="Label color" defaultValue="#0090ff" radius="pill">
  <ColorSwatchPicker.Item color="#0090ff" colorName="Ocean" />
  <ColorSwatchPicker.Item color="#e54d2e" />
  <ColorSwatchPicker.Item color="#8d8d8d" isDisabled />
</ColorSwatchPicker.Root>
```

A controlled picker that stores a string:

```tsx
const [color, setColor] = React.useState('#0090ff');

<ColorSwatchPicker.Root aria-label="Label color" value={color} onChange={(next) => setColor(next.toString('hexa'))}>
  <ColorSwatchPicker.Item color="#0090ff" />
  <ColorSwatchPicker.Item color="#e54d2e" />
</ColorSwatchPicker.Root>
```

## API reference

### ColorSwatchPicker.Root

`ColorSwatchPicker.Root.Props` is the React Aria picker props without `render`, with a string `className`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `value` | `string \| Color` | unset | Controlled value; pair with `onChange` |
| `defaultValue` | `string \| Color` | unset | Uncontrolled value |
| `onChange` | `(color: Color) => void` | unset | Runs when another swatch is picked |
| `size` | `sm`, `md`, `lg` | `md` | The `Control` height and side of every swatch |
| `radius` | `Control` radius | from `size` | `pill` makes circles |
| `layout` | `grid`, `stack` | `grid` | A wrapping row or a column |

### ColorSwatchPicker.Item

`ColorSwatchPicker.Item.Props` is the React Aria item props without `children` and `render`, with a string
`className`. It must be inside a `Root`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `color` | `string \| Color` | required | The color of the swatch |
| `colorName` | `string` | generated | The accessible name |
| `isDisabled` | `boolean` | `false` | Dims the swatch and blocks selection |
