# Avatar

`Avatar` is a round picture of a person or entity, with fallback initials, an optional status badge, and a group that overlaps several avatars.

Source: `packages/ds/src/components/avatar/Avatar.tsx`. It is built on the Base UI avatar.

## Role

- Use `Avatar` for a person or entity. Use [`Media`](media.md) for an icon or a picture of a thing.
- Always give it an `Avatar.Fallback`: it shows while the image loads and when it fails or is absent.

## Parts

| Part | Use |
| --- | --- |
| `Avatar.Root` | The round frame; takes `size` |
| `Avatar.Image` | The picture, `src` and `alt` |
| `Avatar.Fallback` | Initials or a glyph, painted behind the image |
| `Avatar.Badge` | A small mark at the bottom end, such as a presence dot |
| `Avatar.Group` | A row of overlapping avatars; its `size` wins over each avatar's |
| `Avatar.GroupCount` | The "+N" tile that ends a group |

## Sizes

`size` is `sm`, `md`, or `lg`, following the control heights. Default `md`.
In an `Avatar.Group` that sets `size`, the group's size wins over the avatar's own.
At `sm` the badge shrinks and hides its glyph, so keep the badge a plain mark there.

## Paint

- `Avatar.Fallback` paints `secondary` by default.
- `tone` picks a color; `emphasis` (default `solid-subtle`) sets how it paints and applies only with `tone`.
- Both are ignored when `render` is passed.
- `Avatar.Badge` paints `primary`; `Avatar.GroupCount` paints `secondary`.

## Examples

```tsx
import { Avatar } from '@workspace/ds/avatar';

<Avatar.Root>
  <Avatar.Image src={user.photo} alt={user.name} />
  <Avatar.Fallback>AB</Avatar.Fallback>
</Avatar.Root>

<Avatar.Group size="sm">
  <Avatar.Root>
    <Avatar.Image src={a.photo} alt={a.name} />
    <Avatar.Fallback>A</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.GroupCount>+3</Avatar.GroupCount>
</Avatar.Group>
```

## API reference

Every prop is optional unless noted.

| Part | Props beyond the Base UI part's |
| --- | --- |
| `Avatar.Root` | `size`: `sm`, `md`, `lg` |
| `Avatar.Fallback` | `tone`: `SurfaceTone`; `emphasis`: `SurfaceEmphasis`, default `solid-subtle` |
| `Avatar.Group` | `size`: `sm`, `md`, `lg`; `render` |
| `Avatar.Badge`, `Avatar.GroupCount` | `render`, plus `span` and `div` props |

The size type is exported as `Avatar.Size`.
