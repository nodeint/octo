# ContextMenu

`ContextMenu` is a menu that opens at the pointer on right click or long press, such as the actions of a file or a
region of a canvas.

Source: `packages/ds/src/components/context-menu/ContextMenu.tsx`.

## Role

- Use `ContextMenu` for secondary actions on an area. The same actions must also be reachable another way, because
  right click is not discoverable.
- Use [`DropdownMenu`](dropdown-menu.md) for a menu that opens from a button.
- Rows are [`List`](list.md) parts, the same as in `DropdownMenu`.

## Markup

`ContextMenu` is a compound component built on the Base UI context menu. Assemble `Root`, a `Trigger` area, and in a
`Portal` a `Positioner` that holds a `Popup` and, in it, a `Content` around the rows.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | No element | Holds the open state |
| `Trigger` | `div` | The area that listens for the right click; `user-select` is `none` |
| `Portal` | Base UI portal | Moves the popup to the end of the page |
| `Positioner` | Base UI positioner | Places the popup at the pointer |
| `Popup` | Base UI popup | The floating element |
| `Content` | [`List.PopupContent`](list.md) | The elevated surface of the rows |
| `Group` | [`List.Group`](list.md) | A set of rows |
| `GroupLabel` | [`List.GroupHeader`](list.md) | The title of a group; holds a `List.GroupLabel` |
| `Item` | [`List.ItemButton`](list.md) | A row that runs an action |
| `SubmenuRoot` | No element | Holds the open state of a submenu |
| `SubmenuTrigger` | [`List.ItemButton`](list.md) | The row that opens a submenu |
| `CheckboxItem` | [`List.ItemButton`](list.md) | A row that toggles a value |
| `CheckboxItemIndicator` | Base UI indicator | Shows only while the item is checked |
| `RadioGroup` | [`List.Group`](list.md) | A set of radio items that share one value |
| `RadioItem` | [`List.ItemButton`](list.md) | A row that picks one value |
| `RadioItemIndicator` | Base UI indicator | Shows only while the item is picked |
| `Separator` | [`Separator`](separator.md) | A line between rows; it bleeds to the menu edges |
| `Shortcut` | [`List.ItemAddon`](list.md) | A key hint at the end of a row |

- Each part except `Root` and `SubmenuRoot` has `data-context-menu` set to its name in kebab case: `trigger`,
  `portal`, `positioner`, `popup`, `content`, `group`, `group-label`, `item`, `submenu-trigger`, `checkbox-item`,
  `checkbox-item-indicator`, `radio-group`, `radio-item`, `radio-item-indicator`, `separator`, or `shortcut`.
- `Positioner` and `Popup` also have `data-popup`, and `Content` has `data-popup="content"` and `data-popup-width`.
- There is no trigger button. `Trigger` is the area itself; give it a surface with `render`, such as a
  [`Box`](box.md).
- The positioner places the popup at the pointer, to its right. A submenu takes the same defaults.
- An item is a native `button`. Its content is phrasing content with no interactive descendants.
- `Content` grows with its rows. Its `width` is a step of the `--popup-w-*` scale, or `anchor` for the width of the
  trigger; it defaults to `sm`.
- Unlike `DropdownMenu.Shortcut`, `Shortcut` sets no `margin-inline-start: auto`. Put it after a `List.ItemContent`.

## Examples

A menu on an area, with shortcuts and a destructive item:

```tsx
import { Box } from '@workspace/ds/box';
import { ContextMenu } from '@workspace/ds/context-menu';
import { Kbd } from '@workspace/ds/kbd';
import { List } from '@workspace/ds/list';

<ContextMenu.Root>
  <ContextMenu.Trigger render={<Box bordered p="xl" radius="md" />}>Right click here</ContextMenu.Trigger>
  <ContextMenu.Portal>
    <ContextMenu.Positioner>
      <ContextMenu.Popup>
        <ContextMenu.Content>
          <ContextMenu.Item onClick={goBack}>
            <List.ItemContent>Back</List.ItemContent>
            <ContextMenu.Shortcut><Kbd.Root>⌘[</Kbd.Root></ContextMenu.Shortcut>
          </ContextMenu.Item>
          <ContextMenu.Item disabled>Forward</ContextMenu.Item>
          <ContextMenu.Separator />
          <ContextMenu.Item variant="destructive" onClick={clearHistory}>Clear history</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Popup>
    </ContextMenu.Positioner>
  </ContextMenu.Portal>
</ContextMenu.Root>
```

A checkbox row with the check at its start:

```tsx
import { Icon } from '@workspace/ds/icon';

<ContextMenu.CheckboxItem defaultChecked>
  <List.ItemAddon align="start">
    <ContextMenu.CheckboxItemIndicator><Icon name="check" /></ContextMenu.CheckboxItemIndicator>
  </List.ItemAddon>
  <List.ItemContent>Show bookmarks bar</List.ItemContent>
</ContextMenu.CheckboxItem>
```

A submenu, with the same parts as the menu:

```tsx
<ContextMenu.SubmenuRoot>
  <ContextMenu.SubmenuTrigger>
    <List.ItemContent>Share</List.ItemContent>
    <List.ItemAddon align="end"><Icon name="chevron-right" /></List.ItemAddon>
  </ContextMenu.SubmenuTrigger>
  <ContextMenu.Portal>
    <ContextMenu.Positioner>
      <ContextMenu.Popup>
        <ContextMenu.Content>
          <ContextMenu.Item onClick={copyLink}>Copy link</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Popup>
    </ContextMenu.Positioner>
  </ContextMenu.Portal>
</ContextMenu.SubmenuRoot>
```

## API reference

### ContextMenu.Root

`ContextMenu.Root.Props` is the Base UI context menu root props.

### ContextMenu.Trigger

`ContextMenu.Trigger.Props` is the Base UI context menu trigger props. Its `style` is merged over
`user-select: none`.

### ContextMenu.Positioner

`ContextMenu.Positioner.Props` is the Base UI context menu positioner props. These defaults differ from Base UI.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `side` | `top`, `bottom`, `left`, `right`, `inline-start`, `inline-end` | `right` | Where the popup opens |
| `align` | `start`, `center`, `end` | `start` | Alignment against the pointer |
| `sideOffset` | `number` or Base UI offset function | `0` | Gap to the pointer |
| `alignOffset` | `number` or Base UI offset function | `4` | Shift along the alignment axis |

### Items

`Item`, `SubmenuTrigger`, `CheckboxItem`, and `RadioItem` take the Base UI props of their part, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | See [`Control`](control.md) | `ghost` | An action preset, such as `destructive` |
| `tone`, `emphasis` | Any tone and emphasis of [`Control`](control.md) | unset | Replace `variant` |
| `size` | `sm`, `md`, `lg` | `md` | The row size (`List.ItemSize`) |
| `render` | Element | `List.ItemButton` | Replaces the row; the paint props then do not apply |

### Other parts

| Part | Props |
| --- | --- |
| `ContextMenu.Portal` | Base UI context menu portal props |
| `ContextMenu.Popup` | Base UI context menu popup props |
| `ContextMenu.Content` | `List.PopupContent.Props`; `width` is `sm`, `md`, `lg`, `xl`, or `anchor` |
| `ContextMenu.Group`, `ContextMenu.RadioGroup` | Base UI props of the part; `render` defaults to `List.Group` |
| `ContextMenu.GroupLabel` | Base UI group label props; `render` defaults to `List.GroupHeader` |
| `ContextMenu.SubmenuRoot` | Base UI submenu root props |
| `ContextMenu.CheckboxItemIndicator`, `ContextMenu.RadioItemIndicator` | Base UI indicator props |
| `ContextMenu.Separator` | Base UI separator props; `render` defaults to `Separator` |
| `ContextMenu.Shortcut` | `List.ItemAddon.Props`; `align` is `end` |

Each part exports its props as `ContextMenu.<Part>.Props`.
