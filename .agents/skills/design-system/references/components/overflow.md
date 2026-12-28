# Overflow

`Overflow` is a row of actions that folds the ones that do not fit into a menu. It works inside any host, such as
[`Toolbar`](toolbar.md) or [`Header`](header.md).

Source: `packages/ds/src/components/overflow/Overflow.tsx`.

## Role

- Use `Overflow` for a row of actions in a space of changing width, where some actions move to a "more" menu.
- Use [`Toolbar`](toolbar.md) or [`Header`](header.md) when they already fold their own actions;
  they build on `Overflow`.
- Use [`Scrollable`](scrollable.md) for a strip the user scrolls instead of one that folds.

## Markup

`Overflow` is a compound component. Only `List`, `Item`, `Trigger`, and `MenuItem` render elements.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | Nothing | Holds which items are compact, in the menu, or hidden |
| `List` | `div` | The measured row; `render` replaces the element |
| `Item` | The `render` element | One action of the row; `render` is required |
| `Menu` | Nothing | The last child of `List`; renders its children only while an item is in the menu |
| `Trigger` | The `render` element | The button that opens the menu; `render` is required |
| `MenuItem` | The `render` element | The menu row of the `Item` with the same `value` |

- The elements have `data-overflow` set to `list`, `item`, `trigger`, or `menu-item`. `List` adds `data-overflow-fill`
  with `fill`.
- Render `List` as one non-wrapping horizontal row with no padding or border, such as
  `<Stack orientation="horizontal" gap="0" />`. Space items with the row's `gap`, because margins are not measured.
- An element in the row that is not an `Item` or the `Menu` is not measured. Wrap a separator in an `Item` without
  `collapse`.
- Each `Item` takes steps while it does not fit: show `collapsed` in place of its children, then leave the row as
  `collapse` says. An item with neither stays and may overflow.
- A form that is not shown is out of the layout, `inert`, `aria-hidden`, and `disabled`, and has `data-collapsed`.
  An item with `collapsed` renders `render` twice, with `data-overflow-form` set to `full` and `compact`.
- The lowest `priority` collapses first. Items with equal priority collapse last first.
- `Menu` renders only while an item is in the menu, so the menu closes when the items fit again. Put the `Trigger` in
  it and the popup in a portal.
- When the focused item leaves the row, focus moves to the menu trigger, else to the next or previous focusable item
  that is shown, else to the list.
- `fill` takes the full inline size of the host. Use it only where that size does not depend on the content.

## Examples

Actions that fold into a menu, in order from the last:

```tsx
import { Overflow } from '@workspace/ds/overflow';

<Overflow.Root>
  <Overflow.List render={<Stack orientation="horizontal" gap="xs" />}>
    {actions.map((action) => (
      <Overflow.Item key={action.value} value={action.value} collapse={['menu']} render={<Button variant="outline" />}>
        {action.label}
      </Overflow.Item>
    ))}
    <Overflow.Menu>
      <DropdownMenu.Root>
        <Overflow.Trigger render={<DropdownMenu.Trigger>More</DropdownMenu.Trigger>} />
        <DropdownMenu.Portal>
          <DropdownMenu.Positioner side="bottom" align="start">
            <DropdownMenu.Popup>
              <DropdownMenu.Content>
                {actions.map((action) => (
                  <Overflow.MenuItem key={action.value} value={action.value} render={<DropdownMenu.Item />}>
                    {action.label}
                  </Overflow.MenuItem>
                ))}
              </DropdownMenu.Content>
            </DropdownMenu.Popup>
          </DropdownMenu.Positioner>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </Overflow.Menu>
  </Overflow.List>
</Overflow.Root>
```

An action that stays in the row, one that has a short form, and one that disappears with no menu row:

```tsx
<Overflow.Item value="save" priority={1} render={<Button />}>Save</Overflow.Item>
<Overflow.Item value="export" collapsed="Exp" collapse={['menu']} render={<Button variant="outline" />}>
  Export
</Overflow.Item>
<Overflow.Item value="extra" collapse={['hide']} render={<Button variant="outline" />}>Extra</Overflow.Item>
```

A part that opens a popup, moving focus out once the item leaves the row:

```tsx
function ItemPopup() {
  const { isShown, moveFocusOut } = Overflow.useItem();
  ...
}
```

## API reference

### Overflow.Root

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `children` | `ReactNode` | required | |

### Overflow.List

`Overflow.List.Props` is `useRender.ComponentProps<'div'>` plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `fill` | `boolean` | `false` | Takes the full inline size of the host |

### Overflow.Item

`Overflow.Item.Props` is `useRender.ComponentProps<'div'>` without `render`, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `value` | `string` | required | Pairs the item with its `MenuItem`; unique among the items |
| `render` | `ReactElement` or a render function | required | The element the item shows, such as `<Button />`; it must accept `ref` and spread its props |
| `priority` | `number` | `0` | A higher number collapses later |
| `collapsed` | `ReactNode` | unset | Content shown in place of `children` while the full content does not fit |
| `collapse` | `readonly ('menu' \| 'hide')[]` | unset | Where the item goes when its smallest form does not fit; `menu` wins over `hide` |
| `follows` | `string` | unset | The `value` of an item to leave the row with; do not combine with `collapse` or `collapsed` |

- `collapsed` has no effect unless it is narrower than `children`. Do not give the item an `id`, and do not set ids
  inside either content, because props go to both elements.
- The two forms do not share state, and effects in the inactive one still run, so keep it presentational.

### Other parts

| Part | Props |
| --- | --- |
| `Overflow.Menu` | `children` |
| `Overflow.Trigger` | `useRender.ComponentProps<'button'>` without `render`, plus a required `render` (`ReactElement` or render function) |
| `Overflow.MenuItem` | `useRender.ComponentProps<'div'>` without `render`, plus `value` and a required `render` (`ReactElement` or render function) |

### Overflow.useItem

Call it inside an `Overflow.Item`. It returns `{ isShown, moveFocusOut }`.

- `isShown` is `false` while the item is in the menu or hidden, and `true` in either of its forms.
- `moveFocusOut()` moves focus off the item. It does nothing while focus is outside the item, so call it after the
  popup has closed.
