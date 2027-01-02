# Toolbar

`Toolbar` is a horizontal strip of buttons, toggles, and inputs with one tab stop and arrow-key navigation.

Source: `packages/ds/src/components/toolbar/Toolbar.tsx`.

## Role

- Use `Toolbar` for the commands of an editor, a table, or a selection, where arrow keys move between items.
- Use [`ButtonGroup`](button-group.md) for related buttons joined into one control, and [`Stack`](stack.md) for
  buttons that stand apart.
- Use [`Dock`](dock.md) to pin a toolbar to the bottom of the viewport.
- Use [`Overflow`](overflow.md) directly to fold the actions of another host. `Toolbar.Menu` composes it for a strip.
- Use a vertical `Toolbar` for a rail beside the page: set `orientation="vertical"`. Its items stack and its separators run across it.

## Markup

`Toolbar` is a compound component built on the Base UI toolbar.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`ControlGroup.Root`](control-group.md), `grouped` | The strip; `render` replaces the element |
| `Group` | [`ControlGroup.Section`](control-group.md) | A set of items |
| `Button` | [`Control.Action`](control.md) as `button` | A command; also the trigger of a [`Tooltip`](tooltip.md) or menu through `render` |
| `Toggle` | [`Control.Action`](control.md) as `button` | A two-state item with `aria-pressed` |
| `Text` | [`Text`](text.md) as `span` | Static text, such as a selection count |
| `Link` | Base UI toolbar link | A link in the strip's focus order |
| `Input` | Base UI toolbar input | A text field in the strip's focus order |
| `Separator` | [`ControlGroup.Separator`](control-group.md) as the Base UI toolbar separator | A vertical line |
| `Menu` | `Toolbar.Group` | A row that folds the buttons that do not fit into a menu; horizontal strips only |
| `MenuTrigger` | `Toolbar.Button` as a menu trigger | Shown only while a button is folded |
| `MenuContent` | A [`DropdownMenu`](dropdown-menu.md) popup | Holds the `MenuButton`s |
| `MenuButton` | A [`DropdownMenu`](dropdown-menu.md) item | The row for the `Button` of the same `value` |

- `Root` has `data-toolbar="root"`, `data-control-group="root"`, `data-control-group-layout="grouped"`,
  `data-control-group-size`, `data-paint`, and `data-bordered`. The other parts have `data-toolbar` set to `group`,
  `button`, `toggle`, `text`, `link`, or `separator`; `Input` is a `Control.Field` (`data-control="field"`). `Group` also has
  `data-control-group="section"`, and `Separator` `data-control-group="separator"`.
- The strip paints only itself: its fill, text color, and the one border, from `data-paint`. It is `base` with
  `surface` emphasis. Set `variant` to paint it as an action preset, or `tone` with `emphasis`, not both.
- An item keeps its own paint and draws no border, unlike [`ButtonGroup`](button-group.md), which recolors its buttons.
  The strip's paint reaches only the fields: `Input` reads its `--group-field-*` colors.
- A `variant` on the strip is also the default `variant` of `Button`, `MenuTrigger`, and `MenuButton`. An item that
  sets its own `variant`, `tone`, or `emphasis` keeps it. Without a strip `variant` they are `ghost`.
- `Toggle` never reads the strip's `variant`: it is `ghost` unless it sets `variant`.
- A `size` on the strip sizes every item, and an item cannot override it.
- `Button` does not stay focusable while disabled.
- An icon-only `Button` or `Toggle` needs `aria-label`.
- `Toggle` defaults to `shape="icon"`. It does not flip itself: set `pressed` and change it in `onClick`.
- `Text` takes the inline padding of a button of the strip's size and does not wrap.
- `Separator` has `data-bleed` when `bleed` is set. Without it, the line stops short of the top and bottom edge.
- In `Menu`, put `Button`s with a `value`, then `MenuTrigger`, then `MenuContent` with a `MenuButton` of the same
  `value` for each. A `Button` without a `value` always shows. A `Button` outside `Menu` does not fold.
- `MenuTrigger` shows the `more-horizontal` icon unless it has children. Give it an `aria-label`.
- `MenuContent` matches the strip when the strip is `contrast`.

## Examples

A strip with a group and a separator:

```tsx
import { Toolbar } from '@workspace/ds/toolbar';

<Toolbar.Root aria-label="Formatting">
  <Toolbar.Group>
    <Toolbar.Button>Cut</Toolbar.Button>
    <Toolbar.Button>Copy</Toolbar.Button>
  </Toolbar.Group>
  <Toolbar.Separator />
  <Toolbar.Toggle pressed={pinned} aria-label="Pin" onClick={() => setPinned(!pinned)}>
    <Icon name="info" />
  </Toolbar.Toggle>
</Toolbar.Root>
```

A selection strip that folds its actions when the space runs out:

```tsx
<Toolbar.Root aria-label="Selection" variant="contrast">
  <Toolbar.Text>3 selected</Toolbar.Text>
  <Toolbar.Separator bleed />
  <Toolbar.Menu>
    <Toolbar.Button value="disable">Disable</Toolbar.Button>
    <Toolbar.Button value="delete" tone="destructive" emphasis="control-ghost">Delete</Toolbar.Button>
    <Toolbar.MenuTrigger aria-label="More actions" />
    <Toolbar.MenuContent>
      <Toolbar.MenuButton value="disable">Disable</Toolbar.MenuButton>
      <Toolbar.MenuButton value="delete" tone="destructive" emphasis="control-ghost">Delete</Toolbar.MenuButton>
    </Toolbar.MenuContent>
  </Toolbar.Menu>
</Toolbar.Root>
```

A strip with a search input:

```tsx
<Toolbar.Root aria-label="Table">
  <Toolbar.Input placeholder="Search" aria-label="Search" />
  <Toolbar.Button>Export</Toolbar.Button>
</Toolbar.Root>
```

## API reference

### Toolbar.Root

`Toolbar.Root.Props` is the Base UI toolbar props plus the props below.
Set `variant`, or `tone` with `emphasis`, not both.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `primary`, `contrast`, `outline`, `base`, `ghost`, `subtle`, `destructive` | unset | Paints the strip; the default `variant` of `Button`, `MenuTrigger`, and `MenuButton` |
| `tone` | Any surface tone | `base` | The tone that paints the strip; not with `variant` |
| `emphasis` | Any surface emphasis | `surface` | How the strip is painted; not with `variant` |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | One step of the control scale for every item |
| `orientation` | `horizontal`, `vertical` | `horizontal` | The axis the items run along; `vertical` stacks them as a rail. Separators turn across it |
| `layout` | `grouped`, `inset`, `separated` | `grouped` | How the items join. `grouped` and `inset` draw one frame, which takes `tone`, `emphasis` or `variant`; `separated` draws no frame and takes `variant` only, as the default of the items |

### Items

| Part | Props |
| --- | --- |
| `Toolbar.Group` | Base UI toolbar group props |
| `Toolbar.Link`, `Toolbar.Input` | Base UI toolbar link and input props |
| `Toolbar.Text` | `Text.Props<'span'>`; `variant` defaults to `label` and `overflow` to `no-wrap` |
| `Toolbar.Menu` | `Overflow.List.Props` |
| `Toolbar.MenuTrigger` | `Toolbar.Button.Props` |
| `Toolbar.MenuContent` | [`DropdownMenu.Content.Props`](dropdown-menu.md) plus `side`, `align`, and `sideOffset` |

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `Separator` `bleed` | `boolean` | `false` | Runs the line the full height of the strip |
| `MenuContent` `side` | As the [`DropdownMenu`](dropdown-menu.md) positioner | `bottom` | Where the popup opens |
| `MenuContent` `align` | As the [`DropdownMenu`](dropdown-menu.md) positioner | `end` | Alignment against the trigger |

### Toolbar.Button

`Toolbar.Button.Props` is the Base UI toolbar button props plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | See [`Button`](button.md) | The strip's `variant`, else `ghost` | An action preset |
| `tone`, `emphasis` | Approved pairs of [`Button`](button.md) | unset | Replace `variant` |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | Overridden by the strip's `size` |
| `shape` | `default`, `icon` | `default` | `icon` is a square |
| `value` | `string` | unset | In `Menu`, the key that pairs it with a `MenuButton`; it does not reach the DOM |

### Toolbar.MenuButton

`Toolbar.MenuButton.Props` is [`DropdownMenu.Item.Props`](dropdown-menu.md) without `render`, plus `variant`, or
`tone` with `emphasis`, as on `Toolbar.Button`, and the required prop below. Without a paint it takes the strip's
`variant`.

| Prop | Values | Notes |
| --- | --- | --- |
| `value` | `string` | The `value` of the `Button` this row stands for |

### Toolbar.Toggle

`Toolbar.Toggle.Props` is `Toolbar.Button.Props` without `aria-pressed`, `variant`, `tone`, `emphasis`,
and `size`, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | See [`Button`](button.md) | `ghost` | An action preset |
| `emphasis` | `ghost` | unset | Replaces `variant` |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | Overridden by the strip's `size` |
| `shape` | `default`, `icon` | `icon` | `icon` is a square |
| `pressed` | `boolean` | `false` | Sets `aria-pressed` and `data-pressed` |
| `fillIcon` | `boolean` | `false` | Fill the glyph while pressed |
