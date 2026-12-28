# Resizer

`Resizer` is a drag and keyboard handle on an edge of a resizable element.

Source: `packages/ds/src/components/resizer/Resizer.tsx`.

## Role

- Use `Resizer` for a width that the user sets, such as a docked panel. [`Sidebar`](sidebar.md) uses it for its rail.
- The app stores the width. `Resizer` holds none: it reports the next width through `onValueChange`.
- Use [`ScrollArea`](scroll-area.md) or [`Scrollable`](scrollable.md) to scroll content, not to resize it.

## Markup

`Resizer` is a single component that renders a `div` with `role="separator"` and `aria-orientation="vertical"`.

- It sets `tabIndex={0}`, `aria-valuenow` to the rounded `value`, `aria-valuemin` to `min`, and `aria-valuemax`
  to `max` when `max` is finite.
- It sets `data-resizer="root"`, `data-edge` to the edge, and `data-resizing` while a drag is active.
- It is positioned absolutely along the inner side of an edge, so its parent must be positioned: give the parent
  `position="relative"`. The parent also draws any resting divider. The handle shows a line on hover, focus, and drag.
- Give it an `aria-label`.
- A drag starts with the primary button and uses pointer capture, so it ends on release, on cancel, or on unmount.
- The keys that change the width are:

| Key | Effect |
| --- | --- |
| Arrow towards the growing side | Adds `step` |
| Arrow towards the element | Subtracts `step` |
| `Home` | Sets the width to `min` |
| `End` | Sets the width to `max`; does nothing without a finite `max` |

- Every width is kept between `min` and `max`.
- In a right-to-left page, `edge` follows the writing direction, so the arrows and the drag direction flip.

## Examples

A box that keeps the width its handle reports:

```tsx
import { Resizer } from '@workspace/ds/resizer';

const [width, setWidth] = React.useState(240);

<Box position="relative" bordered radius="md" p="md" style={{ width }}>
  <Text>{`${width}px`}</Text>
  <Resizer aria-label="Resize box" value={width} min={160} max={400} onValueChange={setWidth} />
</Box>
```

A handle on the start edge, with a finer key step:

```tsx
<Resizer aria-label="Resize panel" edge="start" value={width} min={200} max={480} step={8} onValueChange={setWidth} />
```

Marking the drag in the parent:

```tsx
<Resizer aria-label="Resize box" value={width} onValueChange={setWidth} onResizingChange={setDragging} />
```

## API reference

`Resizer.Props` is `div` props plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `value` | `number` | required | The width in pixels now |
| `onValueChange` | `(value: number) => void` | required | Called with the next width while the handle is dragged or moved by a key |
| `edge` | `start`, `end` | `end` | The edge of the resized element the handle sits on, in the writing direction |
| `min` | `number` | `0` | The narrowest width |
| `max` | `number` | no limit | The widest width |
| `step` | `number` | `16` | How far one arrow key press moves the width, in pixels |
| `onResizingChange` | `(isResizing: boolean) => void` | unset | Called when a drag starts and ends |

The edge type is exported as `Resizer.Edge`.
