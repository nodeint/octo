# ScrollArea

`ScrollArea` is a scrollable region with an overlay scrollbar. It is built on the Base UI scroll area.

Source: `packages/ds/src/components/scroll-area/ScrollArea.tsx`.

## Role

- Use `ScrollArea` for a long list, panel body, or popup content that scrolls inside a fixed or capped size.
- Use [`Scrollable`](scrollable.md) for a strip with faded ends and arrows.
- Use `ScrollArea` inside floating panels, with `maxHeight`, to cap a list that grows.

## Markup

`ScrollArea` is a compound component with six parts. `Root` renders a `Box` and `Root.Props` takes the Box props; the other parts render a `div` by default. `render` replaces the element.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `Box` | The frame; takes the Box props (surface, spacing, size) |
| `Viewport` | `div` | The element that scrolls; its `ref` is the scrolling element |
| `Content` | `div` | Wraps what the viewport scrolls |
| `Scrollbar` | `div` | The track; render none to scroll without a scrollbar |
| `Thumb` | `div` | The draggable part, inside `Scrollbar` |
| `Corner` | `div` | The corner where two scrollbars meet |

- Each part has `data-scroll-area` set to `root`, `viewport`, `content`, `scrollbar`, `thumb`, or `corner`.
- `Root`, `Viewport`, and `Scrollbar` add `data-orientation`. `Viewport` also adds `data-anchor` and, with
  `maxHeight`, `data-max-height`. `Root` adds `data-auto-hide="false"` when `autoHide` is `false`.
- The viewport watches only its own size. Wrap content that grows or shrinks in `Content`, so the scrollbar follows.
- Match `orientation` on `Root`, `Viewport`, and `Scrollbar`. `both` takes a `Scrollbar` for each axis and a `Corner`.
- `horizontal` and `both` size to their content instead of taking the free space of a column.

## Examples

A vertical list capped in height:

```tsx
import { ScrollArea } from '@workspace/ds/scroll-area';

<ScrollArea.Root>
  <ScrollArea.Viewport maxHeight="md">
    <ScrollArea.Content>...</ScrollArea.Content>
  </ScrollArea.Viewport>
  <ScrollArea.Scrollbar>
    <ScrollArea.Thumb />
  </ScrollArea.Scrollbar>
</ScrollArea.Root>
```

A horizontal strip with a scrollbar that stays visible:

```tsx
<ScrollArea.Root orientation="horizontal" autoHide={false}>
  <ScrollArea.Viewport orientation="horizontal">
    <ScrollArea.Content>...</ScrollArea.Content>
  </ScrollArea.Viewport>
  <ScrollArea.Scrollbar orientation="horizontal">
    <ScrollArea.Thumb />
  </ScrollArea.Scrollbar>
</ScrollArea.Root>
```

A region that scrolls on both axes:

```tsx
<ScrollArea.Root orientation="both">
  <ScrollArea.Viewport orientation="both">...</ScrollArea.Viewport>
  <ScrollArea.Scrollbar orientation="vertical"><ScrollArea.Thumb /></ScrollArea.Scrollbar>
  <ScrollArea.Scrollbar orientation="horizontal"><ScrollArea.Thumb /></ScrollArea.Scrollbar>
  <ScrollArea.Corner />
</ScrollArea.Root>
```

## API reference

### ScrollArea.Root

`ScrollArea.Root.Props` is the `Box` props, the Base UI `ScrollArea.Root` props, and the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `orientation` | `vertical`, `horizontal`, `both` | `vertical` | The axis that scrolls |
| `autoHide` | `boolean` | `true` | Hides the scrollbar until the user scrolls or points at it; no effect without a `Scrollbar` |

### ScrollArea.Viewport

`ScrollArea.Viewport.Props` is the Base UI `ScrollArea.Viewport` props plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `orientation` | `vertical`, `horizontal`, `both` | `vertical` | The axis that scrolls |
| `anchor` | `auto`, `none` | `auto` | `none` keeps the scroll offset when content above the viewport changes size |
| `maxHeight` | `sm`, `md`, `lg`, `xl` | unset | Caps the viewport at a step of the overlay height scale |

### ScrollArea.Scrollbar

`ScrollArea.Scrollbar.Props` is the Base UI `ScrollArea.Scrollbar` props without `orientation`, plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `orientation` | `vertical`, `horizontal` | `vertical` | The axis this scrollbar tracks |

### Other parts

| Part | Props |
| --- | --- |
| `ScrollArea.Content` | Base UI `ScrollArea.Content` props |
| `ScrollArea.Thumb` | Base UI `ScrollArea.Thumb` props |
| `ScrollArea.Corner` | Base UI `ScrollArea.Corner` props |

The value types are exported as `ScrollArea.Orientation`, `ScrollArea.ScrollbarOrientation`, `ScrollArea.Anchor`, and
`ScrollArea.MaxHeight`.
