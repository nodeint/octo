# TextButton

`TextButton` is a quiet command: `Button` paint with no border, no background, no height, and no padding.

Source: `packages/ds/src/components/text-button/TextButton.tsx`.

## Role

- Use `TextButton` for a low-emphasis command that sits inline with text, such as "Clear all" or "Remove".
- Use [`Button`](button.md) when the command needs a fill or border, and [`LinkButton`](link-button.md) for navigation.

## Markup

`TextButton` renders a native `<button type="button">` through [`Control`](control.md).

- Content is phrasing content with no interactive descendants.
- An icon-only button needs `aria-label`.
- Disable it with native `disabled`, not `aria-disabled`: `aria-disabled` only paints the state and does not stop
  Enter or Space from running `onClick`.
- It is `inline-flex`, so its label does not wrap. Keep the label short.
- For navigation, pass `render={<a href="..." />}` with `nativeButton={false}` and `role="link"`.
  Base UI adds `role="button"` otherwise. Prefer `LinkButton` for plain links.

## Variants

`variant` uses `Button` preset names, limited to those that stay distinct without a fill. Default `primary`.

| `variant` | Tone | Emphasis |
| --- | --- | --- |
| `primary` | `primary` | `control-ghost` |
| `ghost` | `base` | `control-ghost` |
| `subtle` | `base` | `control-subtle` |
| `destructive` | `destructive` | `control-ghost` |
| `info` | `info` | `control-ghost` |
| `success` | `success` | `control-ghost` |
| `warning` | `warning` | `control-ghost` |

`tone` and `emphasis` replace `variant`. A missing `tone` defaults to `primary`, a missing `emphasis` to `control-ghost`.

## Examples

```tsx
import { TextButton } from '@workspace/ds/text-button';

<TextButton onClick={clear}>Clear all</TextButton>
<TextButton variant="destructive" underline="hover">Remove</TextButton>
<TextButton variant="subtle" width="full" justify="center">Show more</TextButton>
```

## API reference

`TextButton.Props` is the Base UI button props plus the props below. Every prop is optional.

| Prop | Values | Notes |
| --- | --- | --- |
| `variant` | See Variants | Default `primary` |
| `tone` | `SurfaceTone` | Replaces `variant` |
| `emphasis` | `control-ghost`, `control-subtle` | Replaces `variant` |
| `underline` | `none`, `hover`, `always` | Default `none` |
| `size` | `xs`, `sm`, `md`, `lg` | Gap, icon size, radius, and text step only; default `md` |
| `justify` | `Flex.Justify` | Main-axis alignment; default `flex-start` |
| `width` | A `--surface-w-*` step, or `full` | Without it the button is as wide as its content |
| `render` and native props | | Passed to the element |

The value types are exported as `TextButton.Variant`, `TextButton.Underline`, and `TextButton.Emphasis`.
