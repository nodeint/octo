# LinkButton

`LinkButton` is navigation with quiet button paint: no border, no background, no height, and no padding.

Source: `packages/ds/src/components/link-button/LinkButton.tsx`.

## Role

- Use `LinkButton` to go to another page or URL.
- Use [`Button`](button.md) or [`TextButton`](text-button.md) for a command. A command that can be unavailable
  is never a `LinkButton`: it has no disabled state.

## Markup

`LinkButton` renders an `<a>` through `Text`, with `data-link-button="root"`.

- Set `href` for navigation. Pass `render` to swap in a router link.
- Content is phrasing content with no interactive descendants.
- An icon-only link needs `aria-label`.
- It is inline, so a long label wraps like any link. A link with an icon is `inline-flex`, so its label does not wrap.
- `variant` picks a `Text` font role; without it the font is the parent's.
- It has no `size`, `shape`, `disabled`, border, or preset `variant` of `Button`.

## Examples

```tsx
import { LinkButton } from '@workspace/ds/link-button';

<LinkButton href="/settings">Settings</LinkButton>
<LinkButton href="/docs" underline="always" emphasis="control-subtle">Docs</LinkButton>
<LinkButton href="/docs" render={<RouterLink to="/docs" />}>Docs</LinkButton>
```

## API reference

`LinkButton.Props` is [`Text.Props<'a'>`](text.md) without `tone` and `emphasis`, plus the props below.
Every prop is optional.

| Prop | Values | Notes |
| --- | --- | --- |
| `tone` | `SurfaceTone` | Default `primary` |
| `emphasis` | `control-ghost`, `control-subtle` | `control-ghost` keeps the full text color, `control-subtle` rests subtle; default `control-ghost` |
| `underline` | `none`, `hover`, `always` | Default `hover` |
| `variant` and other `Text` props | | See `Text` |
| `render` | An element, or a render callback | Default `<a />` |

The value types are exported as `LinkButton.Underline` and `LinkButton.Emphasis`.
