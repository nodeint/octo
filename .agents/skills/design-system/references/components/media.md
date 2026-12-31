# Media

`Media` is a small square or ratio-shaped frame that holds an icon, a letter, a spinner, or an image.

Source: `packages/ds/src/components/media/Media.tsx`.

## Role

- Use `Media` for a mark beside text, such as the leading tile of a row or the picture of a card.
- Use `Avatar` for a person or entity, and `Icon` alone when no frame is needed.
- [`Item`](item.md), [`Empty`](empty.md), [`Attachment`](attachment.md), and [`AlertDialog`](alert-dialog.md) have
  media parts built on the same frame; use those inside them.

## Markup

`Media` renders a `Box` (a `<div>`), so it takes `div` props.

- It does not size its glyph. A child `svg`, such as an `Icon`, takes the step's icon size from the frame.
  Do not pass `size` to an `Icon` inside a `Media`.
- With `kind="image"`, the only child is an `<img>`. Give it `alt=""` when text beside it names the subject.
- The frame never shrinks inside a flex parent.

## Sizes

| `size` | Frame | Icon |
| --- | --- | --- |
| `xs`, `sm`, `md`, `lg` | The control height of that step | The icon step of that name |
| `fill` | The container width, height follows `ratio` | `lg` |

Default `md`. A `ratio` other than `1:1` keeps the step as the width and lets the height follow.

## Kinds

| `kind` | Behavior |
| --- | --- |
| unset | The frame keeps the step as its size and its paint |
| `default` | The frame hugs its content (text, avatar, spinner) and keeps its paint |
| `image` | The `<img>` covers and clips the frame; no background and no border |

## Paint

`variant` picks a preset; `tone` and `emphasis` replace it. Default `secondary`.

| `variant` | Tone | Emphasis |
| --- | --- | --- |
| `secondary` | `base` | `surface-secondary` |
| `primary` | `primary` | `control-solid` |
| `contrast` | `base` | `contrast` |
| `outline` | `base` | `control-ghost`, bordered |
| `plain` | `base` | `control-ghost` |
| `subtle` | `base` | `control-subtle` |
| `destructive`, `success`, `warning`, `info` | Its own name | `control-soft` |

## Examples

```tsx
import { Icon } from '@workspace/ds/icon';
import { Media } from '@workspace/ds/media';

<Media size="sm" variant="primary">
  <Icon name="info" />
</Media>

<Media size="lg" kind="image" ratio="4:3">
  <img src={cover} alt="" />
</Media>

<Media size="fill" ratio="16:9" kind="image">
  <img src={banner} alt="" />
</Media>
```

## API reference

`Media.Props` is the `div` props plus the props below. Every prop is optional.

| Prop | Values | Notes |
| --- | --- | --- |
| `size` | `xs`, `sm`, `md`, `lg`, `fill` | Default `md` |
| `kind` | `default`, `image` | See Kinds |
| `ratio` | `1:1`, `4:3`, `3:4`, `16:9`, `9:16` | Width to height; default `1:1` |
| `variant` | See Paint | Default `secondary` |
| `tone`, `emphasis` | `SurfaceTone`, `SurfaceEmphasis` | Replace `variant` |
| `bordered` | `boolean` | Draws the paint's border; default `false`, whatever the variant says |
| `radius` | `adaptive`, `none` | `adaptive` rounds with the surrounding `Box`; `none` squares; unset keeps the step's radius |
| `opacity` | `dim` | Fades a mark that is not ready |
| `alignSelf` | `Box.AlignSelf` | Overrides the flex parent's `align-items` |

The value types are exported as `Media.Size`, `Media.Variant`, `Media.Ratio`, `Media.Kind`, `Media.Radius`, and `Media.Opacity`.
