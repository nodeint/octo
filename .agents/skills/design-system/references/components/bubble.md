# Bubble

`Bubble` is a chat message box that sits at the start or the end of its row.

Source: `packages/ds/src/components/bubble/Bubble.tsx`.

## Role

- Use `Bubble` for the content of a chat message.
- Use [`Attachment`](attachment.md) for a file in a conversation.
- Use [`Banner`](banner.md) for a page-level status that is not a message.

## Markup

`Bubble` is a compound component with three parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `<div>` | A transparent column, at most 80% of its parent's width |
| `Content` | `<div>` | The painted box; takes the paint of its `Root` |
| `Group` | `<div>` | Consecutive bubbles from one sender, in a column |

- Each part has `data-bubble` set to `root`, `content`, or `group`.
- `Root` adds `data-align`. `Content` adds `data-paint`, and `data-bordered` for the `outline` variant.
- What follows `Content` inside `Root` sits below the box.
- `align="end"` moves a bubble to the end when its parent is a column, such as a [`Stack`](stack.md) or a `Group`.
- Set `align` on each `Root`, not on the `Group`.
- `render` replaces the element of a part and keeps its column, paint, padding, and radius.

## Examples

A short conversation:

```tsx
import { Bubble } from '@workspace/ds/bubble';
import { Stack } from '@workspace/ds/stack';

<Stack gap="2xl">
  <Bubble.Root align="end">
    <Bubble.Content>Can you check the build?</Bubble.Content>
  </Bubble.Root>
  <Bubble.Group>
    <Bubble.Root variant="subtle">
      <Bubble.Content>The build passes.</Bubble.Content>
    </Bubble.Root>
    <Bubble.Root variant="subtle">
      <Bubble.Content>One test is skipped.</Bubble.Content>
    </Bubble.Root>
  </Bubble.Group>
</Stack>
```

Replies to pick from, as buttons in place of the box:

```tsx
import { Button } from '@workspace/ds/button';

<Bubble.Group>
  <Bubble.Root align="end">
    <Button variant="base" onClick={resetPassword}>I forgot my password</Button>
  </Bubble.Root>
  <Bubble.Root align="end">
    <Button variant="base" onClick={contactSupport}>Talk to a human</Button>
  </Bubble.Root>
</Bubble.Group>
```

## API reference

### Bubble.Root

`Bubble.Root.Props` is the `div` props and `render`, plus the props below. Every prop is optional.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `align` | `start`, `end` | `start` | The inline edge of the row |
| `variant` | See Paint | `primary` | A paint preset |
| `tone`, `emphasis` | `SurfaceTone`, `SurfaceEmphasis` | unset | Together they replace `variant`; one alone is ignored |

The align type is exported as `Bubble.Align`.

### Paint

| `variant` | Tone | Emphasis |
| --- | --- | --- |
| `primary` | `primary` | `control-solid` |
| `contrast` | `base` | `contrast` |
| `secondary` | `base` | `surface-secondary` |
| `outline` | `base` | `control-ghost`, bordered |
| `plain` | `base` | `control-ghost` |
| `subtle` | `base` | `control-subtle` |
| `destructive`, `success`, `warning`, `info` | Its own name | `control-soft` |

### Other parts

| Part | Props |
| --- | --- |
| `Bubble.Content` | `div` props and `render` |
| `Bubble.Group` | `div` props and `render` |
