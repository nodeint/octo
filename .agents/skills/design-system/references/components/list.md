# List

`List` is a short list of pressable commands or links outside a menu, such as page links or a command palette.

Source: `packages/ds/src/components/list/List.tsx`.

## Role

- Use `List` for rows of commands or links in a panel, a sidebar, or the popup of a menu, select, or combobox.
- Use `List.ItemButton` for a row that is one button or link, and `List.Item` for a row with its own trailing
  buttons.
- Use [`Control`](control.md) for one custom control, and [`Item`](item.md) for a row about an
  entity with media and text.
- [`DropdownMenu`](dropdown-menu.md), [`ContextMenu`](context-menu.md), [`Select`](select.md), and
  [`Combobox`](combobox.md) build their rows from `List` parts.

## Markup

`List` is a compound component. Most parts set `data-list` to their name.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`Stack`](stack.md) | A column of rows; it sets no `role` |
| `PopupContent` | [`Stack`](stack.md) | The elevated surface of a popup of rows |
| `Group` | [`Stack`](stack.md) with `role="group"` | A set of rows |
| `GroupHeader` | [`Control.Box`](control.md) | The row above a group; holds a `GroupLabel` |
| `GroupLabel` | [`Text`](text.md) | The title of a group |
| `GroupHeaderActions` | `div` addon | A trailing slot of the header for a button or an icon |
| `Item` | [`Control.Action`](control.md) as `div` | A row with its own trailing buttons |
| `ItemButton` | [`Control.Action`](control.md) as `button` | A row that is one button or link |
| `ItemAddon` | `span` | A leading or trailing element: an icon, a badge, or a button |
| `Icon` | [`Icon`](icon.md) | The leading glyph; takes the props of `Icon` |
| `ItemContent` | [`Stack`](stack.md) as `span` | The text column between the addons |
| `ItemTrigger` | [`Control.Action`](control.md) as `button` | The primary action of an `Item`, stretched over the row |
| `ItemTitle` | [`Text`](text.md) | The label; truncates on one line |
| `ItemDescription` | [`Text`](text.md) | A quieter line under the title; clamps to one line |

- A row is `ghost` unless it sets `variant`, or `tone` with `emphasis`. It is `width="full"` and starts its content
  at the start.
- `active` sets `aria-current="page"` and `data-active` on a row, for the page the person is on.
- `ItemButton` is a native `<button type="button">`; pass `render` for a link. Its content is phrasing content with no
  interactive descendants. An icon-only row needs `aria-label`. Disable it with native `disabled`: `aria-disabled`
  only paints the state.
- `Item` takes no click handler. Put an `ItemTrigger` in its `ItemTitle` to make the whole row act. Buttons
  beside the content act on their own, with no `stopPropagation`.
- An addon is one control step smaller than its row. Its side follows its order: before `ItemContent` it leads, after
  it trails; `align` overrides that. The row pads that side so the addon sits as far from the edge as from the top.
- With `revealOnHover`, the addon is hidden until the row is hovered, holds focus, or the addon has an open menu. A
  device without hover shows it always.
- A group has no name of its own: give its `GroupLabel` an `id` and the group `aria-labelledby` with that id.
- `PopupContent` has `data-popup="content"` and `data-popup-width`. It grows with its rows and scrolls only when the
  popup runs out of room; pass `maxHeight` to cap it sooner.

## Examples

Commands with an icon and a description, the first marked as the current one:

```tsx
import { List } from '@workspace/ds/list';

<List.Root>
  <List.ItemButton active onClick={openSchedule}>
    <List.ItemAddon><List.Icon name="calendar" /></List.ItemAddon>
    <List.ItemContent><List.ItemTitle>Schedule</List.ItemTitle></List.ItemContent>
  </List.ItemButton>
  <List.ItemButton onClick={openSettings}>
    <List.ItemContent>
      <List.ItemTitle>Settings</List.ItemTitle>
      <List.ItemDescription>Account and billing</List.ItemDescription>
    </List.ItemContent>
  </List.ItemButton>
</List.Root>
```

A row whose title acts, with a trailing button shown on hover:

```tsx
<List.Item>
  <List.ItemContent>
    <List.ItemTitle><List.ItemTrigger>Quarterly report</List.ItemTrigger></List.ItemTitle>
  </List.ItemContent>
  <List.ItemAddon revealOnHover>
    <Button shape="icon" variant="ghost" size="xs" aria-label="More"><Icon name="more-horizontal" /></Button>
  </List.ItemAddon>
</List.Item>
```

A named group:

```tsx
<List.Group aria-labelledby="recent-label">
  <List.GroupHeader>
    <List.GroupLabel id="recent-label">Recent</List.GroupLabel>
  </List.GroupHeader>
  <List.ItemButton><List.ItemContent><List.ItemTitle>Alpha</List.ItemTitle></List.ItemContent></List.ItemButton>
</List.Group>
```

## API reference

### Item and ItemButton

`List.Item.Props` is `Control.Action.Props<'div'>`, and `List.ItemButton.Props` is `Control.Action.Props<'button'>`, both
without `variant`, `tone`, `emphasis`, `size`, and `shape`, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | See [`Button`](button.md) | `ghost` | An action preset |
| `tone`, `emphasis` | Any tone with any action emphasis | unset | Replace `variant` |
| `size` | `sm`, `md`, `lg` | `md` | The height, inset, gap, and radius of the row |
| `active` | `boolean` | `false` | Marks the current page |

### Other parts

| Part | Props |
| --- | --- |
| `List.Root`, `List.Group`, `List.ItemContent` | `Stack.Props` |
| `List.PopupContent` | `Stack.Props` without `width`, plus `width` |
| `List.GroupHeader` | `Control.Box.Props` |
| `List.GroupHeaderActions` | `List.ItemAddon.Props` |
| `List.GroupLabel` | `Text.Props` |
| `List.ItemAddon` | `useRender.ComponentProps<'span'>`, plus `align` and `revealOnHover` |
| `List.Icon` | `Icon.Props` |
| `List.ItemTrigger` | `Control.Action.Props<'button'>` without `variant`, `tone`, `emphasis`, `size`, `shape` |
| `List.ItemTitle`, `List.ItemDescription` | `React.ComponentProps<'span'>` |

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `PopupContent` `width` | `sm`, `md`, `lg`, `xl`, `anchor` | `sm` | A step of `--popup-w-*`, or the width of the trigger |
| `ItemAddon` `align` | `start`, `end` | by order | The end of the row the addon sits at |
| `ItemAddon` `revealOnHover` | `boolean` | `false` | Hidden until hover, focus, or an open menu |

The value types are exported as `List.ItemSize`, `List.ItemAddonAlign`, and `List.ItemVariant`.
