# Affix

`Affix` keeps an element in view of its scroll container: pinned to the top edge, or centered in the visible part of
its parent. It is a `Box`, so it takes every [`Box`](box.md) prop except `ref` and `onChange`.
`onChange` is redefined below.

Source: `packages/ds/src/components/affix/Affix.tsx`.

## Role

- Use `Affix` for an action that must stay reachable while a long list or page scrolls: an "Add" button above a table,
  or a control beside a tall region.
- Use [`Float`](float.md) to anchor an element to an edge or corner of its container without scroll logic.
- Use [`Dock`](dock.md) for a surface pinned to the bottom of the viewport.

## Markup

`Affix` is a single component. It renders a placeholder [`Box`](box.md) with an inner `div` that holds the children.

| Element | Attributes |
| --- | --- |
| Placeholder (`Box`) | `data-affix="root"`, `data-affix-placement`, `data-affixed` while pinned |
| Content `div` | `data-affix="content"`, `data-affixed` while pinned, `data-affix-local` while a `center` affix stays in its parent |

- The placeholder holds the element's place, so the layout around it does not move when the content is pinned.
- `top` stays in the flow until it would scroll above `offsetTop` from the top edge of the container, then pins there
  with the same width. It is never pinned on the first render.
- `center` keeps the element in the middle of the part of its parent that shows in the container, and never leaves the
  parent. The placeholder is then a layer over the parent that takes no space, so the parent must be positioned.
- A pinned `top` element is below dialogs, menus, and popovers. While it is pinned, it sets
  `--affix-inset-block-start` on the container, which [`AppShell.Main`](app-shell.md) reads as scroll padding.
  It also scrolls a control that keyboard focus reaches under it back into view.
- Known limits: inside a transformed ancestor such as a [`Drawer`](drawer.md), a pinned element is offset. Only one pinned `top`
  affix for each container is supported.

## Examples

A button that stays at the top of the scrolling region:

```tsx
import { Affix } from '@workspace/ds/affix';

<Affix>
  <Button>Add user</Button>
</Affix>
```

A control that leaves a gap above it and reports when it pins:

```tsx
<Affix offsetTop="md" onChange={(isAffixed) => setPinned(isAffixed)}>
  <Button>Add user</Button>
</Affix>
```

A control centered in the visible part of a tall parent:

```tsx
<Box position="relative">
  <Affix placement="center">
    <Button>Comment</Button>
  </Affix>
  ...
</Box>
```

Scroll against a container other than the nearest scrolling ancestor. Memoize `target` so listeners stay attached:

```tsx
const target = React.useCallback(() => panelRef.current, []);

<Affix target={target}>
  <Button>Add user</Button>
</Affix>
```

## API reference

`Affix.Props` is `Box.Props` without `ref` and `onChange`, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `placement` | `top`, `center` | `top` | `top` pins to the top edge; `center` follows the visible part of the parent |
| `offsetTop` | `inset`, `xs`, `sm`, `md`, `lg`, or any CSS length | `lg` | `top` only. `inset` is the padding of the nearest container |
| `target` | `() => HTMLElement \| null` | The nearest scrolling ancestor | Returns the scroll container to measure from |
| `disabled` | `boolean` | `false` | Never pins; turning it on while pinned unpins the element |
| `onChange` | `(isAffixed: boolean) => void` | unset | Called once each time the element is pinned or released |

The value types are exported as `Affix.Placement` and `Affix.Offset`.
