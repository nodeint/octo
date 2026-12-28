# Dock

`Dock` is a surface pinned to the bottom of the viewport, for actions on a selection.

Source: `packages/ds/src/components/dock/Dock.tsx`.

## Role

- Use `Dock` for a bar of actions that appears while rows or items are selected, such as "2 selected", Disable, Delete.
- Use [`Float`](float.md) to anchor an element to a container instead of the viewport.
- Use [`Affix`](affix.md) to keep an element in view while a container scrolls.

## Markup

`Dock` is a compound component with two parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`Box`](box.md) | `position="fixed"`, `z="floating"`, `shadow="floating"`, `radius="md"` |
| `Anchor` | [`Box`](box.md) | The region the dock centers on |

- Each part has `data-dock` set to `root` or `anchor`. `Root` adds `data-open` while it is open.
- `Root` adds no strip of its own: put a [`Toolbar`](toolbar.md) or any other content inside it.
- `Root` sits one `lg` space above the bottom edge. It is centered on the `Anchor` when the browser supports CSS anchor
  positioning, and on the viewport otherwise. It never grows wider than that region.
- While `open` is `false`, `Root` fades out, stays mounted, and is `inert`.
- The nearest preceding `Anchor` wins, so use one `Anchor` for each `Root`.
- The centering is physical, so it does not flip in right-to-left text.

## Examples

A selection bar that shows while items are selected:

```tsx
import { Dock } from '@workspace/ds/dock';

<Dock.Root open={selected.length > 0}>
  <Toolbar.Root aria-label="Selected items">
    <Toolbar.Text>{selected.length} selected</Toolbar.Text>
    <Toolbar.Button>Select all</Toolbar.Button>
  </Toolbar.Root>
</Dock.Root>
```

A bar centered on the [`Table`](table.md) it acts on:

```tsx
<Dock.Anchor>
  <Table.Root>...</Table.Root>
</Dock.Anchor>
<Dock.Root open={hasSelection}>...</Dock.Root>
```

## API reference

### Dock.Root

`Dock.Root.Props` is `Box.Props` plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `open` | `boolean` | `true` | Whether the dock is shown |

### Dock.Anchor

`Dock.Anchor.Props` is `Box.Props`.
