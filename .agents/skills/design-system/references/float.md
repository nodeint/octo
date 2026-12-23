# Float

`Float` anchors an element to an edge, corner, or center of its container, with the element's own center on that point.
It is a `Box`, so it takes every [`Box`](box.md) prop.

Source: `packages/ds/src/components/float/Float.tsx`.

## Role

- Use `Float` for a badge, dot, or button that sits on the corner of a card, avatar, or picture.
- Use [`Affix`](affix.md) to keep an element in view while a container scrolls.
- Use [`Stack`](stack.md) or [`Flex`](flex.md) for content that takes space in the layout.

## Markup

`Float` is a single component that renders a `div` with `data-box="root"` and `data-float="root"`.

- `placement` becomes `data-float-placement`. `inside` becomes `data-float-inside`.
- `offset`, `offsetX`, and `offsetY` become the custom properties `--float-offset-x` and `--float-offset-y`.
- The container must be positioned (`position: relative`). `Float` takes no space in the container.
- `start` and `end` follow the writing direction and flip in right-to-left text.
- An offset moves the element inward from its edge, so a negative one moves it outward. A `center` axis ignores it.
- With `inside`, the element's edge, not its center, sits on the anchor. The element is inside the container and an
  offset is the distance from the container's edge.
- `inset` as an offset is the padding of the side the element is anchored to.

## Examples

A badge on the top end corner of its container:

```tsx
import { Float } from '@workspace/ds/float';

<Box position="relative">
  <Avatar.Root>...</Avatar.Root>
  <Float placement="top-end">
    <Badge>3</Badge>
  </Float>
</Box>
```

A button inside the corner, one `sm` space from each edge:

```tsx
<Float placement="top-end" inside offset="sm">
  <Button size="sm">Edit</Button>
</Float>
```

A different offset on each axis:

```tsx
<Float placement="bottom-start" inside offsetX="inset" offsetY="8px">
  <Badge>Draft</Badge>
</Float>
```

## API reference

`Float.Props` is `Box.Props` plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `placement` | `top-start`, `top-center`, `top-end`, `middle-start`, `middle-center`, `middle-end`, `bottom-start`, `bottom-center`, `bottom-end` | `top-end` | The point of the container the element's center sits on |
| `inside` | `boolean` | `false` | Puts the element's edge, not its center, on the anchor |
| `offset` | `inset`, `xs`, `sm`, `md`, `lg`, or any CSS length | unset | Moves the element inward along both axes |
| `offsetX` | As `offset` | unset | The inline axis; wins over `offset` |
| `offsetY` | As `offset` | unset | The block axis; wins over `offset` |

The value types are exported as `Float.Placement` and `Float.Offset`.
