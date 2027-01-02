# Sidebar

`Sidebar` is a navigation or tools column beside the main area, with an expanded, icon-only, or hidden mode, a
resizable width, and a drawer on narrow viewports.

Source: `packages/ds/src/components/sidebar/Sidebar.tsx`.

## Role

- Use `Sidebar` for the main navigation of an app, or for a column of tools or details beside the content.
- It fills the height its parent gives it and sets no position, so any layout can hold it. [`AppShell`](app-shell.md)
  is one such layout.
- Use one `Sidebar.Provider` for each sidebar. A left and a right sidebar are two providers.
- Use [`Drawer`](drawer.md) for a panel that is never docked.

## Markup

`Sidebar` is a compound component. `Provider` renders no element and holds the state.

| Part | Renders | Notes |
| --- | --- | --- |
| `Provider` | none | The mode, width, and drawer state of one sidebar |
| `Root` | `<aside>` | A [`Panel.Root`](panel.md); a [`Drawer`](drawer.md) on a narrow viewport |
| `Trigger` | `Button` | Toggles the sidebar; named `Toggle sidebar`; place it anywhere under the provider |
| `Rail` | [`Resizer`](resizer.md) | The resize strip on the edge that faces the main area |
| `Header` | [`Panel.Header`](panel.md) | The pinned top: a logo, a workspace switcher, or a search field |
| `Content` | [`Panel.ScrollArea`](panel.md) | The scrolling middle; it brings its own viewport and scrollbar |
| `Footer` | [`Panel.Footer`](panel.md) | The pinned bottom, with no rule or fill unless asked |
| `Separator` | [`Separator`](separator.md) | A rule between groups |

The other parts build on [`Panel`](panel.md), [`List`](list.md), and [`Tree`](tree.md):

| Parts | Built on | Collapsed to `icon` |
| --- | --- | --- |
| `HeaderMedia` | [`Panel.HeaderMedia`](panel.md) | Stays, centered |
| `HeaderContent`, `HeaderAction` | [`Panel.HeaderContent`](panel.md), [`Panel.HeaderAction`](panel.md) | Fade out |
| `HeaderTitle` | [`Panel.HeaderTitle`](panel.md) | Hidden with its content |
| `Group` | `List.Group` | Stays |
| `GroupHeader`, `GroupLabel`, `GroupHeaderActions` | `List.GroupHeader`, `List.GroupLabel`, `List.GroupHeaderActions` | Fold away with the group header |
| `Menu` | `Tree.Root` | Stays |
| `MenuItem` | `Tree.Item` | Stays |
| `MenuSub` | `Tree.Branch` | Stays |
| `Button` | `Tree.Button` | Stays, centered |
| `MenuIcon` | `Tree.ItemIcon` | Stays |
| `ButtonTrigger` | `Tree.Trigger` | Named by `iconLabel` |
| `ButtonLabel` | `<span>` | Fades out |
| `ButtonAddon` | `Tree.ButtonAddon` | Stays |
| `MenuChevron` | `Tree.Chevron` | Fades out |
| `MenuGroup` | `Tree.Group` | Folds away |

- Each part has `data-sidebar` set to its name in kebab case: `root`, `header`, `header-media`, `header-content`,
  `header-title`, `header-action`, `content`, `footer`, `group`, `group-header`, `group-header-actions`,
  `group-label`, `menu`, `menu-item`, `menu-sub`, `button`, `menu-icon`, `button-trigger`, `button-label`,
  `button-addon`, `menu-chevron`, `menu-group`, `separator`, `trigger`, `rail`. A drawer's content has
  `data-sidebar="drawer"`.
- `Root` adds `data-sidebar-side`, `data-sidebar-mode`, `data-sidebar-collapsed-size`, `data-sidebar-resizing`
  while a drag is active, and `data-sidebar-hydrating` until the viewport width is known.
- It sets `--sidebar-width` to the current width in pixels.
- Parts that hide in `icon` mode carry `data-sidebar-collapse` set to `fade` or `fold`. `fade` leaves the tab order and
  the accessibility tree. `fold` also folds its height to 0, so the rows below leave no gap.
- The modes are:

| Mode | Shows |
| --- | --- |
| `expanded` | Everything, at the width of the provider |
| `icon` | A narrow rail of icons, one control wide |
| `hidden` | Nothing; the sidebar takes no space |

- Below the `mobileBelow` breakpoint the sidebar leaves the layout. `Root` renders its parts in a [`Drawer`](drawer.md) from `side`,
  closed until `Trigger` opens it, and the mode is always `expanded`. Choosing a link in it closes it. The drawer state
  is not stored by the app. While the viewport width is unknown, `Root` renders the desktop form and CSS hides it
  below the breakpoint.
- `Trigger` collapses an expanded sidebar to `collapsedMode` and expands any other mode. In a drawer it opens or closes
  the drawer. It sets `aria-expanded`.
- `Rail` renders only while the sidebar is `expanded` on a wide viewport. Its `aria-label` is `Resize sidebar`.
  It resizes by drag or by the keys of [`Resizer`](resizer.md).
- `ButtonLabel` hides in `icon` mode, so name a `ButtonTrigger` with `iconLabel` for that mode.
- For a link row, pass `render` an anchor element to `ButtonTrigger`. Choosing a link in the drawer closes it.
- `MenuGroup` publishes its content height as `--sidebar-fold-size`, so the fold can animate.
- Name `Menu` with `aria-label` or `aria-labelledby`. Give a `Group` an `aria-labelledby` that points at the `id` of
  its `GroupLabel`.

## Examples

A sidebar with a header, grouped links, and a footer:

```tsx
import { Sidebar } from '@workspace/ds/sidebar';

<Sidebar.Provider>
  <Sidebar.Root label="Main">
    <Sidebar.Header>
      <Sidebar.HeaderMedia><Icon name="sparkles" tone="primary" /></Sidebar.HeaderMedia>
      <Sidebar.HeaderContent><Sidebar.HeaderTitle>Octo Admin</Sidebar.HeaderTitle></Sidebar.HeaderContent>
    </Sidebar.Header>
    <Sidebar.Content>
      <Sidebar.Group aria-labelledby="platform">
        <Sidebar.GroupHeader>
          <Sidebar.GroupLabel id="platform">Platform</Sidebar.GroupLabel>
        </Sidebar.GroupHeader>
        <Sidebar.Menu aria-label="Platform">
          <Sidebar.MenuItem selected>
            <Sidebar.Button>
              <Sidebar.MenuIcon name="home" />
              <Sidebar.ButtonTrigger iconLabel="Dashboard">
                <Sidebar.ButtonLabel>Dashboard</Sidebar.ButtonLabel>
              </Sidebar.ButtonTrigger>
              <Sidebar.ButtonAddon><Badge>3</Badge></Sidebar.ButtonAddon>
            </Sidebar.Button>
          </Sidebar.MenuItem>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
    <Sidebar.Footer bordered>...</Sidebar.Footer>
    <Sidebar.Rail />
  </Sidebar.Root>
</Sidebar.Provider>
```

A trigger and a main area beside the sidebar:

```tsx
<Sidebar.Provider>
  <Flex>
    <Sidebar.Root>...</Sidebar.Root>
    <Flex direction="column" flex="1">
      <Sidebar.Trigger><Icon name="panel-left" /></Sidebar.Trigger>
      <Text>Main area</Text>
    </Flex>
  </Flex>
</Sidebar.Provider>
```

A right sidebar that starts as an icon rail and collapses to hidden:

```tsx
<Sidebar.Provider defaultMode="icon" collapsedMode="hidden">
  <Sidebar.Root side="right" label="Details">...</Sidebar.Root>
</Sidebar.Provider>
```

A state that the app stores:

```tsx
<Sidebar.Provider mode={mode} onModeChange={setMode} width={width} onWidthChange={setWidth} minWidth={180}>
  ...
</Sidebar.Provider>
```

A collapsible submenu:

```tsx
<Sidebar.MenuSub defaultOpen>
  <Sidebar.Button>
    <Sidebar.MenuIcon name="users" />
    <Collapsible.Trigger
      render={(
        <Sidebar.ButtonTrigger iconLabel="Team">
          <Sidebar.ButtonLabel>Team</Sidebar.ButtonLabel>
        </Sidebar.ButtonTrigger>
      )}
    />
    <Sidebar.ButtonAddon align="end"><Sidebar.MenuChevron /></Sidebar.ButtonAddon>
  </Sidebar.Button>
  <Sidebar.MenuGroup>
    <Tree.Guide><Tree.GroupList>...</Tree.GroupList></Tree.Guide>
  </Sidebar.MenuGroup>
</Sidebar.MenuSub>
```

## API reference

### Sidebar.Provider

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `mode` | `expanded`, `icon`, `hidden` | unset | The mode, when the parent controls it |
| `defaultMode` | `expanded`, `icon`, `hidden` | `expanded` | The mode when uncontrolled |
| `onModeChange` | `(mode: Mode) => void` | unset | Called when the mode changes |
| `collapsedMode` | `icon`, `hidden` | `icon` | What `Trigger` collapses an expanded sidebar to |
| `width` | `number` | unset | The width in pixels, when the parent controls it |
| `defaultWidth` | `number` | `256` | The width when uncontrolled |
| `onWidthChange` | `(width: number) => void` | unset | Called when the width changes |
| `minWidth` | `number` | `200` | The narrowest width the rail allows |
| `maxWidth` | `number` | `480` | The widest width the rail allows |
| `mobileBelow` | `sm`, `md`, `lg` | `sm` | The breakpoint below which the sidebar is a drawer; `sm` is `40rem` |

The provider keeps every width inside `minWidth` and `maxWidth`.

### Sidebar.Root

`Sidebar.Root.Props` is [`Panel.Root.Props`](panel.md), plus the props below. `render` defaults to `<aside />`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `size` | `xs`, `sm`, `md`, `lg` | `sm` | The panel size: padding, radius and type step, also for the drawer on a narrow viewport |
| `layout` | `docked`, `floating` | `docked` | `docked` fills its edge and draws a rule on the side facing the main area. `floating` is a card inset from every edge, with its radius and the elevation of the card surface; its margin is `m`, and a margin prop given to `Root` overrides it. The width does not include the margin |
| `side` | `left`, `right` | `left` | The edge the sidebar sits on; it sets the border edge and the rail edge |
| `collapsedSize` | `xs`, `sm`, `md`, `lg` | `md` | The control size the icon rail is one control wide for |
| `label` | `string` | `Sidebar` | The accessible name of the sidebar |

A menu row of the collapsed size or smaller stays centered in the rail in `icon` mode. A row sets its own `size`.

### Sidebar.ButtonTrigger

`Sidebar.ButtonTrigger.Props` is `Tree.Trigger.Props` plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `iconLabel` | `string` | unset | The accessible name while the sidebar shows only icons |

### Sidebar.Footer

`Sidebar.Footer.Props` is [`Panel.Footer.Props`](panel.md), with `bordered` and `filled` both `false` by default.

### useSidebar

`Sidebar.useSidebar()` returns the state of the nearest provider and throws outside one.

| Field | Type | Notes |
| --- | --- | --- |
| `mode` | `expanded`, `icon`, `hidden` | The mode the parts render in; always `expanded` in a drawer |
| `isMobile` | `boolean` | The viewport is narrower than `mobileBelow` |
| `isOpen` | `boolean` | The labels show: `expanded` on a wide viewport, or the drawer is open |
| `setOpen` | `(isOpen: boolean) => void` | Opens or closes; on a wide viewport it sets `expanded` or `collapsedMode` |
| `setMode` | `(mode: Mode) => void` | Sets the desktop mode |
| `toggle` | `() => void` | What `Trigger` does |
| `width`, `minWidth`, `maxWidth` | `number` | The current width and its limits |
| `setWidth` | `(width: number) => void` | Sets the width, inside the limits |
| `isResizing`, `setResizing` | `boolean`, `(isResizing: boolean) => void` | Whether the rail is being dragged |

### Other parts

| Part | Props |
| --- | --- |
| `Sidebar.Trigger` | `Button.Props`; `variant` defaults to `ghost` and `shape` to `icon`; pass the glyph as `children` |
| `Sidebar.Rail` | `div` props |
| `Sidebar.Separator` | `Separator.Props` |
| `Sidebar.ButtonLabel` | `span` props |
| `Sidebar.MenuGroup` | `Tree.Group.Props` without `ref` |
| Every other part | The props of the part it is built on, in the table under Markup |

The value types are exported as `Sidebar.Mode` and `Sidebar.CollapsedMode`.
