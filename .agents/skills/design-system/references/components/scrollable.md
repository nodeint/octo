# Scrollable

`Scrollable` is an overflowing strip or list with faded ends and optional arrows.

Source: `packages/ds/src/components/scrollable/Scrollable.tsx`.

## Role

- Use `Scrollable` for a row of tabs, chips, or actions, or a short list, that scrolls when it does not fit.
- Use [`ScrollArea`](scroll-area.md) for a region with an overlay scrollbar.
- Use [`Overflow`](overflow.md) when the items that do not fit should fold into a menu.

## Markup

`Scrollable` is a compound component with three parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `div` | The frame; it owns what must not fade |
| `Viewport` | `div` | The element that scrolls; `render` replaces the element |
| `Arrow` | `button` | An arrow over one end; `render` replaces the element |

- Each part has `data-scrollable` set to `root`, `viewport`, or `arrow`.
- `Root` adds `data-orientation`. `Viewport` adds `data-scroll-axis` (`x` or `y`), and `data-overflow-start` and
  `data-overflow-end` while that end still hides content, which fade the end.
- `Arrow` adds `data-edge` (`start`, `end`, `top`, or `bottom`) and `data-hidden` while its end hides nothing.
- Arrows are explicit: a frame with none only fades. Arrows are pointer-only, with `tabIndex={-1}` and `aria-hidden`.
  A keyboard reaches hidden items by moving focus to them, which scrolls them into view.
- A press on an arrow scrolls 75% of the viewport toward that end. Horizontal ends follow the writing direction.
- `Arrow` renders its children as the glyph. Give the arrow an icon.
- Parts throw when rendered outside `Scrollable.Root`.
- With `revealAttribute`, the item that carries that attribute as `"true"` scrolls into view when the attribute
  changes anywhere in the viewport.

## Examples

A horizontal strip with an arrow at each end:

```tsx
import { Scrollable } from '@workspace/ds/scrollable';

<Scrollable.Root style={{ width: 320 }}>
  <Scrollable.Arrow edge="start"><Icon name="chevron-left" size="sm" /></Scrollable.Arrow>
  <Scrollable.Viewport>
    <Stack orientation="horizontal" gap="sm" p="sm">
      {items.map((item) => <Button key={item} variant="outline">{item}</Button>)}
    </Stack>
  </Scrollable.Viewport>
  <Scrollable.Arrow edge="end"><Icon name="chevron-right" size="sm" /></Scrollable.Arrow>
</Scrollable.Root>
```

A strip that scrolls the current item into view:

```tsx
<Scrollable.Root revealAttribute="aria-current">
  <Scrollable.Viewport>
    <Stack orientation="horizontal" gap="sm">
      <Button aria-current={isCurrent}>Item</Button>
    </Stack>
  </Scrollable.Viewport>
</Scrollable.Root>
```

A vertical list that only fades:

```tsx
<Scrollable.Root orientation="vertical" style={{ height: 240 }}>
  <Scrollable.Viewport>...</Scrollable.Viewport>
</Scrollable.Root>
```

## API reference

### Scrollable.Root

`Scrollable.Root.Props` is `React.ComponentProps<'div'>` plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `orientation` | `horizontal`, `vertical` | `horizontal` | The axis that scrolls |
| `revealAttribute` | `string` | unset | An attribute that marks the current item, such as `aria-selected` or `aria-current` |
| `children` | `ReactNode` | required | One `Viewport` and an `Arrow` for each end that should have one |

### Scrollable.Viewport

`Scrollable.Viewport.Props` is `React.ComponentProps<'div'>` plus `render`, a `useRender.RenderProp`.

### Scrollable.Arrow

`Scrollable.Arrow.Props` is `React.ComponentProps<'button'>` plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `edge` | `start`, `end` | required | The end the arrow sits at; on a vertical frame `start` is the top |
| `render` | `useRender.RenderProp` | unset | Renders another element as the arrow |

The value types are exported as `Scrollable.Orientation`, `Scrollable.Edge`, and `Scrollable.ArrowEdge`.
