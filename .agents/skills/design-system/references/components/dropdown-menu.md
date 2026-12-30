# DropdownMenu

`DropdownMenu` is a menu of actions that opens from a button, such as the actions of a row or an account menu.

Source: `packages/ds/src/components/dropdown-menu/DropdownMenu.tsx`.

## Role

- Use `DropdownMenu` for a short list of commands behind one button.
- Use [`ContextMenu`](context-menu.md) for a menu that opens on right click or long press.
- Use [`Select`](select.md) to pick a value, and [`Popover`](popover.md) for floating content with fields or text.
- Rows are [`List`](list.md) parts, so a row composes `List.ItemContent`, `List.ItemTitle`, and `List.ItemAddon`.

## Markup

`DropdownMenu` is a compound component built on the Base UI menu. Assemble `Root`, a `Trigger`, and in a `Portal` a
`Positioner` that holds a `Popup` and, in it, a `Content` around the rows.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | No element | Holds the open state |
| `Trigger` | [`Control.Action`](control.md) as `button` | A button with the action paint |
| `Portal` | Base UI portal | Moves the popup to the end of the page |
| `Positioner` | Base UI positioner | Places the popup against the trigger |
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

- Each part except `Root` and `SubmenuRoot` has `data-dropdown-menu` set to its name in kebab case: `trigger`,
  `portal`, `positioner`, `popup`, `content`, `group`, `group-label`, `item`, `submenu-trigger`, `checkbox-item`,
  `checkbox-item-indicator`, `radio-group`, `radio-item`, `radio-item-indicator`, `separator`, or `shortcut`.
- `Positioner` and `Popup` also have `data-popup`, and `Content` has `data-popup="content"` and `data-popup-width`.
- The `Trigger` is a `button` with `type="button"`. `render` replaces the whole element, and then `size`, `shape`,
  `flush`, and the paint props do not apply. Pass `nativeButton={false}` when `render` supplies a non-button element.
- A parent `render` can supply the trigger: the attributes reach the default action, so `Toolbar.Button` and
  [`Button`](button.md) keep their own paint.
- An item is a native `button`. Its content is phrasing content with no interactive descendants.
- `Content` grows with its rows. Its `width` is a step of the `--popup-w-*` scale, or `anchor` for the width of the
  trigger; it defaults to `sm`.
- Base UI sets `data-popup-open` on the trigger, and `data-highlighted`, `data-disabled`, `data-checked` on items.
- A submenu opens beside its row. Pass the positioner `side="right"`, `sideOffset={0}`, and `alignOffset={-3}`.

## Examples

A menu with a labelled group, a separator, a shortcut, and a destructive item:

```tsx
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Kbd } from '@workspace/ds/kbd';
import { List } from '@workspace/ds/list';

<DropdownMenu.Root>
  <DropdownMenu.Trigger variant="outline">Account</DropdownMenu.Trigger>
  <DropdownMenu.Portal>
    <DropdownMenu.Positioner>
      <DropdownMenu.Popup>
        <DropdownMenu.Content>
          <DropdownMenu.Group>
            <DropdownMenu.GroupLabel><List.GroupLabel>My account</List.GroupLabel></DropdownMenu.GroupLabel>
            <DropdownMenu.Item onClick={openProfile}>
              Profile
              <DropdownMenu.Shortcut><Kbd.Root>⌘P</Kbd.Root></DropdownMenu.Shortcut>
            </DropdownMenu.Item>
            <DropdownMenu.Item onClick={openBilling}>Billing</DropdownMenu.Item>
          </DropdownMenu.Group>
          <DropdownMenu.Separator />
          <DropdownMenu.Item variant="destructive" onClick={signOut}>Sign out</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Popup>
    </DropdownMenu.Positioner>
  </DropdownMenu.Portal>
</DropdownMenu.Root>
```

An icon-only trigger:

```tsx
import { Icon } from '@workspace/ds/icon';

<DropdownMenu.Root>
  <DropdownMenu.Trigger variant="ghost" shape="icon" aria-label="Row actions">
    <Icon name="more-horizontal" />
  </DropdownMenu.Trigger>
  {/* Portal, Positioner, Popup, and Content as above */}
</DropdownMenu.Root>
```

A radio group that picks one value, with a check on the picked row:

```tsx
<DropdownMenu.Group>
  <DropdownMenu.GroupLabel><List.GroupLabel>Sort by</List.GroupLabel></DropdownMenu.GroupLabel>
  <DropdownMenu.RadioGroup value={sort} onValueChange={setSort}>
    <DropdownMenu.RadioItem value="name">
      <List.ItemContent>Name</List.ItemContent>
      <List.ItemAddon align="end">
        <DropdownMenu.RadioItemIndicator><Icon name="check" /></DropdownMenu.RadioItemIndicator>
      </List.ItemAddon>
    </DropdownMenu.RadioItem>
    <DropdownMenu.RadioItem value="date">
      <List.ItemContent>Date</List.ItemContent>
      <List.ItemAddon align="end">
        <DropdownMenu.RadioItemIndicator><Icon name="check" /></DropdownMenu.RadioItemIndicator>
      </List.ItemAddon>
    </DropdownMenu.RadioItem>
  </DropdownMenu.RadioGroup>
</DropdownMenu.Group>
```

A submenu that opens to the side of its row:

```tsx
<DropdownMenu.SubmenuRoot>
  <DropdownMenu.SubmenuTrigger>
    Share
    <List.ItemAddon align="end"><Icon name="chevron-right" /></List.ItemAddon>
  </DropdownMenu.SubmenuTrigger>
  <DropdownMenu.Portal>
    <DropdownMenu.Positioner side="right" sideOffset={0} alignOffset={-3}>
      <DropdownMenu.Popup>
        <DropdownMenu.Content>
          <DropdownMenu.Item onClick={copyLink}>Copy link</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Popup>
    </DropdownMenu.Positioner>
  </DropdownMenu.Portal>
</DropdownMenu.SubmenuRoot>
```

## API reference

### DropdownMenu.Root

`DropdownMenu.Root.Props` is the Base UI menu root props: `open`, `defaultOpen`, `onOpenChange`, `modal`, `disabled`,
and the rest.

### DropdownMenu.Trigger

`DropdownMenu.Trigger.Props` is the Base UI menu trigger props, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | See [`Button`](button.md) | `base` | An action preset |
| `tone`, `emphasis` | Approved pairs of [`Button`](button.md) | unset | Replace `variant` |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | The control size |
| `shape` | `default`, `icon` | `default` | `icon` is a square of the control height |
| `flush` | `x`, `start`, `end` | unset | Pulls the button out by its inline padding |

### DropdownMenu.Positioner

`DropdownMenu.Positioner.Props` is the Base UI menu positioner props. These defaults differ from Base UI.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `side` | `top`, `bottom`, `left`, `right`, `inline-start`, `inline-end` | `bottom` | Where the popup opens |
| `align` | `start`, `center`, `end` | `start` | Alignment against the trigger |
| `sideOffset` | `number` or Base UI offset function | `4` | Gap to the trigger |
| `alignOffset` | `number` or Base UI offset function | `0` | Shift along the alignment axis |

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
| `DropdownMenu.Portal` | Base UI menu portal props |
| `DropdownMenu.Popup` | Base UI menu popup props |
| `DropdownMenu.Content` | `List.PopupContent.Props`; `width` is `sm`, `md`, `lg`, `xl`, or `anchor` |
| `DropdownMenu.Group`, `DropdownMenu.RadioGroup` | Base UI props of the part; `render` defaults to `List.Group` |
| `DropdownMenu.GroupLabel` | Base UI group label props; `render` defaults to `List.GroupHeader` |
| `DropdownMenu.SubmenuRoot` | Base UI submenu root props |
| `DropdownMenu.CheckboxItemIndicator`, `DropdownMenu.RadioItemIndicator` | Base UI indicator props |
| `DropdownMenu.Separator` | Base UI separator props; `render` defaults to `Separator` |
| `DropdownMenu.Shortcut` | `List.ItemAddon.Props`; `align` is `end` |

Each part exports its props as `DropdownMenu.<Part>.Props`.
