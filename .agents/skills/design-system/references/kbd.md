# Kbd

`Kbd` is a key cap that names a key or a shortcut.

Source: `packages/ds/src/components/kbd/Kbd.tsx`.

## Role

- Use `Kbd` to show a key or shortcut in text, a tooltip, a menu item, or a button.
- It is display only: it takes no pointer events and does not run the shortcut.

## Parts

| Part | Use |
| --- | --- |
| `Kbd.Root` | One key cap, or a short chord written as one string such as `⌘ K` |
| `Kbd.Group` | Several key caps that make one shortcut, in one row |

Both render a native `<kbd>`.

## Behavior

- The cap is at the `xs` control step, in the mono font and the muted color; it has no size or variant props.
- It does not wrap, so keep each cap to a key name or symbol.
- Inside a component that sets `--group-item-*` tokens, such as [`ButtonGroup`](button-group.md),
  those tokens size the cap. In [`InputGroup`](input-group.md) and [`Tabs`](tabs.md) it is one step below theirs.

## Examples

```tsx
import { Kbd } from '@workspace/ds/kbd';

<Kbd.Root>⌘ K</Kbd.Root>

<Kbd.Group>
  <Kbd.Root>Ctrl</Kbd.Root>
  <Kbd.Root>B</Kbd.Root>
</Kbd.Group>
```

## API reference

`Kbd.Root.Props` and `Kbd.Group.Props` are the native `kbd` props. There are no others.
