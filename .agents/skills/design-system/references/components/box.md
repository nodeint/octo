# Box

`Box` is the base surface and spacing primitive of `@workspace/ds`.
It puts paint, border, radius, shadow, padding, size, and position on one element.
It does not lay out children: use `Stack`, `Flex`, or `Grid` for that.

Source: `packages/ds/src/components/box/Box.tsx`. Stories: `apps/storybook-ds/src/stories/Box.stories.tsx`.

## Role

- Use `Box` for a surface: a painted, bordered, rounded, or padded region.
- Use `Box` for a wrapper that needs one decoration, such as a width limit, a scroll area, or a visibility rule.
- Do not use `Box` to lay out children. `gap` applies only when the box is already a flex or grid container,
  so a plain `Box` ignores it.
- Use [`Card`](card.md), [`Panel`](panel.md), or [`Item`](item.md) when the surface is a card, tile, or row.

## Markup

`Box` is a single component that renders a `div`. It has no parts.

- Props become `data-*` attributes (`data-paint`, `data-box-p`, `data-box-radius`, and so on).
  `styles/recipes/box.css` reads them; no class names or inline styles are produced.
- It adds `data-box="root"` and keeps the `className` and other native props of the element.
- `render` swaps the element, so the box styles a `section`, an `a`, or a `button` without a wrapper.
- Without `variant`, `tone`, and `emphasis` the box is not painted.
- Without `bordered` the box has no border, except a preset that carries one (`variant="outline"`).
- Nested boxes do not inherit the shadow or border style of an ancestor.

## Examples

A painted, bordered, rounded surface:

```tsx
import { Box } from '@workspace/ds/box';

<Box variant="outline" bordered radius="md" shadow="resting" p="lg">
  Content
</Box>
```

A different element, typed with its native props:

```tsx
<Box<'a'> render={<a href="/docs" />} variant="secondary" radius="md" p="md">
  Docs
</Box>
```

A panel whose header and footer reach the container edges while their content stays aligned with it:

```tsx
<Box bordered radius="md" shadow="raised" p="xl" overflow="hidden">
  <Stack>
    <Box bleed="top" variant="secondary" px="inset" py="md">Title</Box>
    <Text>Body</Text>
    <Box bleed="bottom" bordered="top" px="inset" py="md">Footer</Box>
  </Stack>
</Box>
```

A scrolling region that is hidden on small viewports:

```tsx
<Box maxHeight="lg" overflowY="auto" hideBelow="md">
  Long content
</Box>
```

## API reference

`Box.Props<Element>` is the native props of `Element` (default `'div'`) plus the props below.
Every prop is optional. Value types are exported as `Box.<Name>`, such as `Box.Padding`.

### Paint

| Prop | Values | Notes |
| --- | --- | --- |
| `variant` | `primary`, `contrast`, `secondary`, `destructive`, `outline`, `plain`, `subtle`, `success`, `warning`, `info`, `field` | A preset tone and emphasis; `field` paints a bordered text field surface |
| `tone` | `base`, `primary`, `destructive`, `success`, `warning`, `info`, or a swatch color such as `blue` | Pass with `emphasis` |
| `emphasis` | `control-solid`, `control-soft`, `control-ghost`, `control-subtle`, `surface`, `surface-elevate`, `surface-secondary`, `contrast` | Pass with `tone` |
| `glass` | `boolean`, `action`, `field` | Paints the box as glass, from the glass tokens in `styles/utilities/glass.css`; `true` is `surface`, and `action` and `field` take those variants' tokens |

### Border, radius, and shadow

| Prop | Values | Notes |
| --- | --- | --- |
| `bordered` | `true`, `false`, `top`, `right`, `bottom`, `left`, `start`, `end` | `true` draws every edge; `false` removes a preset border |
| `borderWidth` | `0`, `thin`, `thick` | Applies only to `bordered` |
| `borderType` | `solid`, `dashed`, `dotted` | Applies only to `bordered` |
| `divided` | `x`, `y` | A line between direct children, none after the last |
| `radius` | `0`, `xs`, `sm`, `md`, `lg` | Every corner; `0` squares a corner that a side would round |
| `radiusTop`, `radiusBottom`, `radiusStart`, `radiusEnd` | Same as `radius` | One side |
| `radiusTopStart`, `radiusTopEnd`, `radiusBottomStart`, `radiusBottomEnd` | Same as `radius` | One corner |
| `shadow` | `none`, `resting`, `raised`, `floating`, `overlay` | The elevation role |

### Spacing

| Prop | Values | Notes |
| --- | --- | --- |
| `p` | `xxs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `inset` | Padding on every side |
| `px`, `py`, `pt`, `pb`, `ps`, `pe` | Same as `p`, plus `0` | An axis or side wins over `p`; `0` clears it |
| `bleed` | `x`, `y`, `all`, `top`, `bottom`, `start`, `end`, or an array of them | Cancels the container padding (`--inset-*`) on those sides |
| `gap` | `0`, `xxs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl` | Flex or grid box only |
| `m` | `xxs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `0`, `auto` | Margin on every side, a step of `--space-*` |
| `mx`, `my`, `mt`, `mb`, `ms`, `me` | Same as `m` | An axis or side wins over `m`; `auto` on the inline axis centers the box |

`inset` pads with the padding of the surrounding container on that side, so a bleeding box keeps its content aligned.
A margin prop wins over `bleed` on the same side. Margins are never negative: cancel a padding with `bleed`.

### Size

| Prop | Values | Notes |
| --- | --- | --- |
| `width`, `maxWidth` | `xs` to `5xl`, `full`, `screen` | `width` is ignored while `bleed` covers the inline axis |
| `minWidth` | Same as `width`, plus `0` | `0` lets a flex or grid child shrink below its content |
| `height`, `minHeight` | `xs` to `2xl`, `control-xs` to `control-lg`, `full`, `screen` | |
| `maxHeight` | Same as `height`, plus `available` | `available` is the space a popup has left in the viewport |

### Position and overflow

| Prop | Values | Notes |
| --- | --- | --- |
| `position` | `static`, `relative`, `absolute`, `fixed`, `sticky` | `relative` anchors a [`Float`](float.md) |
| `top`, `bottom` | `0` | A `sticky` box needs one to stick |
| `z` | `base`, `raised`, `chrome`, `floating`, `top` | Takes effect on a positioned box or a flex or grid item |
| `overflow` | `visible`, `hidden`, `clip`, `auto`, `scroll` | Both axes; `clip` crops without a scroll container |
| `overflowX`, `overflowY` | Same as `overflow` | Wins over `overflow` |

### Flex item, text, and visibility

| Prop | Values | Notes |
| --- | --- | --- |
| `flex` | `grow`, `fill`, `1`, `2`, `3`, `4` | Sizing inside a flex container |
| `alignSelf` | `start`, `center`, `end`, `stretch`, `baseline` | Cross axis placement; wins over the container |
| `textAlign` | `start`, `center`, `end` | Follows the writing direction |
| `hideBelow` | `sm`, `md`, `lg` | Hides below the breakpoint, in CSS only |
| `hideFrom` | `sm`, `md`, `lg` | Hides at the breakpoint and wider, in CSS only |

### Other

| Prop | Notes |
| --- | --- |
| `render` | An element that replaces the `div`; its props merge with the box's |
| `className` and native props | Passed to the element |
