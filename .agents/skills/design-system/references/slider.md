# Slider

`Slider` is an approximate number picked from a range by dragging a thumb or using the arrow keys.

Source: `packages/ds/src/components/slider/Slider.tsx`.

## Role

- Use `Slider` for a value where the position matters more than the exact number, such as volume or a temperature.
- Use [`Input`](input.md) with `type="number"` when the exact value matters.
- A `Slider` holds one value and renders one thumb. It has no range or multiple-thumb form.
- Its styles define a horizontal track only.

## Markup

`Slider` is a compound component with nine parts, built on the Base UI slider.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `<div>` | Holds the value and the range |
| `Control` | `<div>` | The area that takes presses and drags |
| `Track` | `<div>` | The rail inside the control |
| `Indicator` | `<div>` | The filled part of the track |
| `Thumb` | `<div>` | The handle; Base UI adds a range input inside it |
| `Marks` | `<div aria-hidden>` | The row of ticks under the track |
| `Mark` | `<span>` | One tick, placed from its `value` |
| `MarkTick` | `<span>` | The tick line |
| `MarkLabel` | `<span>` | The text under a tick |

- Each part has `data-slider` set to its name in kebab case: `root`, `control`, `track`, `indicator`, `thumb`,
  `marks`, `mark`, `mark-tick`, or `mark-label`.
- Assemble `Root`, `Control`, `Track`, then `Indicator` and `Thumb` inside the track. Put `Marks` inside the track too.
- `Mark` sets `left` from its `value` on the scale of the root's `min` and `max`, clamped to the track. In `rtl` it
  sets `right` instead. Marks are decorative and do not snap the thumb: use `step`.
- A root that has a `Marks` makes room under the track for the ticks and their labels, and uses the caption size.
- A disabled input in the thumb dims the whole slider.

## Examples

A slider from 0 to 100:

```tsx
import { Slider } from '@workspace/ds/slider';

<Slider.Root defaultValue={33} max={100} step={1}>
  <Slider.Control>
    <Slider.Track>
      <Slider.Indicator />
      <Slider.Thumb aria-label="Volume" />
    </Slider.Track>
  </Slider.Control>
</Slider.Root>
```

A slider with labelled marks:

```tsx
<Slider.Root defaultValue={50} min={0} max={100} step={25}>
  <Slider.Control>
    <Slider.Track>
      <Slider.Indicator />
      <Slider.Marks>
        <Slider.Mark value={0}><Slider.MarkTick /><Slider.MarkLabel>0</Slider.MarkLabel></Slider.Mark>
        <Slider.Mark value={50}><Slider.MarkTick /><Slider.MarkLabel>50</Slider.MarkLabel></Slider.Mark>
        <Slider.Mark value={100}><Slider.MarkTick /><Slider.MarkLabel>100</Slider.MarkLabel></Slider.Mark>
      </Slider.Marks>
      <Slider.Thumb aria-label="Level" />
    </Slider.Track>
  </Slider.Control>
</Slider.Root>
```

A controlled slider in a right-to-left page:

```tsx
const [value, setValue] = React.useState(40);

<Slider.Root dir="rtl" value={value} onValueChange={setValue}>
  <Slider.Control>
    <Slider.Track>
      <Slider.Indicator />
      <Slider.Thumb aria-label="Volume" />
    </Slider.Track>
  </Slider.Control>
</Slider.Root>
```

## API reference

### Slider.Root

`Slider.Root.Props` is the Base UI slider root props with a `number` value, plus the prop below.
`render` defaults to a `<div>`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `min` | `number` | `0` | The lowest value |
| `max` | `number` | `100` | The highest value |
| `step` | `number` | `1` | The increment between values |
| `value`, `defaultValue` | `number` | unset | Controlled and uncontrolled value; pair `value` with `onValueChange` |
| `disabled` | `boolean` | `false` | Blocks input and dims the slider |
| `dir` | `ltr`, `rtl` | unset | Places the thumb and reverses the arrow keys; set it here, not only as an attribute |

### Slider.Mark

`Slider.Mark.Props` is the native `<span>` props with `render`, plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `value` | `number` | required | Where the tick sits, on the same scale as `min` and `max` |

### Other parts

| Part | Props |
| --- | --- |
| `Slider.Control`, `Slider.Track`, `Slider.Indicator` | Base UI props of the part; `render` defaults to a `<div>` |
| `Slider.Thumb` | Base UI thumb props, such as `aria-label` and `getAriaValueText`; `render` defaults to a `<div>` |
| `Slider.Marks` | Native `<div>` props with `render` |
| `Slider.MarkTick`, `Slider.MarkLabel` | Native `<span>` props with `render` |

The types are `Slider.Root.Props`, `Slider.Mark.Props`, and one `Props` for each other part.
