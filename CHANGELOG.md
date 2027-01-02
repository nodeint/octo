# Changelog

## Unreleased

- **Breaking:** the `--tone-shadow-control`, `--tone-shadow-control-hover`, `--base-shadow-control` and
  `--base-shadow-control-hover` slots, and the `--glass-shadow-control` and `--glass-shadow-control-hover` tokens, are
  gone. No component read them. Set a control's shadow from `--elevation-*` in its own stylesheet. The `--tone-shadow-surface*`
  slots stay.
- **Breaking:** `data-appearance-space` is replaced by six axes: `data-appearance-control-height` (also sizes the
  checkbox, radio and switch), `data-appearance-control-padding`, `data-appearance-control-gap`,
  `data-appearance-layout-spacing`, `data-appearance-surface-width` and `data-appearance-overlay-width`. Each takes
  `smallest`, `smaller`, `larger` or `largest`, four steps either side of the default, scaled by `--density-step`. The
  default look is unchanged. `--control-inset-*` no longer follows `--space-*`. `data-appearance-surface-radius` takes
  the same four steps in place of `small` and `large`. `data-appearance-control-radius` takes the same four steps and
  keeps `pill`.
- `Box` takes a `shadow` boolean: `shadow={false}` turns off the shadow its emphasis sets (`surface-popover`, `surface-modal`, `control-ghost`,
  `control-field`). Unset keeps the default.
- `Control.Field` takes the same `shadow` boolean, so the `control-field` shadow (glass theme) reaches text fields, the
  select trigger and the combobox.
- **Breaking:** `Box`, `Control` and the components built on them no longer take a `shadow` prop, and the `BoxShadow`
  type is gone. The prop never drew an elevation on `Box` or `Control`, and the `Toast` focus halo was its only reader.
  A component that needs an elevation sets it in its own stylesheet from `--elevation-*`.
- **Breaking:** `Box`, `Control`, `InputGroup` and the components built on them no longer take a `glass` prop, and the
  `data-glass` attribute is gone. The prop had no stylesheet in the build, so it drew nothing. The glass tone stays.
- **Breaking:** `InputGroup` is a `ControlGroup` in its `inset` layout. `InputGroup.Addon`, `InputGroup.Button` and
  `InputGroup.Text` are gone: put icons, `ControlGroup.Text` and `Button` directly in `InputGroup.Root` beside the `Input`.
  The `align` prop and the block layout (`block-start`, `block-end`) are gone; a multi-line field has no `InputGroup`.
  `Combobox`, `DatePicker` and `SensitiveInput` keep their props.
- **Breaking:** `variant="contrast"` and `emphasis="contrast"` are gone. Add the `contrast` prop instead, on `Box`,
  `Action`, `Button`, `Toolbar` and `ControlGroup`: it flips the element's color scheme against the page, so
  `emphasis="surface"` with `contrast` paints the inverse of the page. `Button` accepts `tone="base" emphasis="surface"`.
  `Toolbar` takes `contrast` in place of `variant="contrast"`.
- **Breaking:** the color tokens are `light-dark()` values. A `.dark` class no longer switches them alone: the page sets
  `color-scheme`, which `ThemeScript` and `applyStoredTheme` already do. The tokens need Chrome 123, Safari
  17.5 or Firefox 120.
- **Breaking:** the `--tone-contrast-*` and `--base-contrast-*` slots, and the `--<hue>-contrast-bg|fg|border`
  steps, are gone.
- **Breaking:** the emphasis names are prefixed with `control-` and renamed: `solid` is `control-solid`,
  `solid-subtle` is `control-soft`, `ghost` is `control-ghost`, `ghost-subtle` is `control-subtle`, `outline` is
  `control-outline`, `inset` is `control-inset` and `field` is `control-field`. `surface` and `surface-secondary` keep their names.
  `outline-subtle` is gone. Pass the new names to `emphasis`, `data-emphasis` and the emphasis props of every component.
- **Breaking:** `Control.Field` is the text field primitive. A field sets `data-control="field"` and reads its size from
  `data-control-size`, the attribute `data-action-size` was. `data-field-size` and `data-field-control` are gone:
  `Input`, `Textarea`, the select trigger, the combobox input, the toolbar input and the OTP slots take `size`, not the
  attribute. `Input` and `Textarea` take `size` (`xs` to `lg`, default `md`) in place of the native `size` attribute,
  `Toolbar.Input` drops the native `size` and `width` attributes, and `Select` exports `Control.Size` in place of
  `TriggerSize`.
- **Breaking:** the `Control` module moves from `@workspace/ds/action` to `@workspace/ds/control`. Import `Control`
  from the new path.
- **Breaking:** the `surface-elevate` emphasis is split into `surface-card`, `surface-popover` and `surface-modal`. Each
  reads its own tone slot (`--tone-bg-card`, `--tone-bg-popover`, `--tone-bg-modal`) in place of `--tone-bg-elevate`, and
  `--base-bg-elevate` is split the same way. `Popover`, `Toast` and `ChartTooltip` use `surface-popover`; `Dialog`,
  `AlertDialog` and `Drawer` use `surface-modal`; `List` and the cards use `surface-card`. The glass swatch drops
  `--glass-bg-elevate` for `--glass-bg-card`, with solid `--glass-bg-popover` and `--glass-bg-modal` from the gray ladder.

- Add the `field` variant to `Box`: a bordered surface painted with the `control-field` emphasis, as a text field is.
- `Control.Field` takes `variant`, `tone`, `emphasis` and `bordered`, as `Control.Action` does, so `Input`, `Textarea`,
  `Select.Trigger` and the other text fields can drop their border or change their paint. The field paint is the
  default. `Control.Action`, `Control.Box` and `Control.Field` resolve their paint and border in one mechanism
  (`lib/paint.ts`).
- `InputGroup.Root` and `InputGroup.Addon` are now `Flex`, so they take every `Box` prop. `variant` and `width` on
  `Root` keep the group's meaning. An `onClick` passed to `Addon` runs before the input is focused, so it no longer
  replaces that.
- **Breaking:** the `--field-bg`, `--field-bg-hover`, `--field-bg-focus`, `--field-bg-disabled` and `--field-fg` paint
  tokens are gone. A text field paints from the `control-field` emphasis,
  `data-tone="base" data-emphasis="control-field"`, which `Input`, `Textarea`, `Select.Trigger`, `Toolbar.Input` and
  `OtpField.Input` set and `InputGroup` takes as its `field` variant.
- **Breaking:** `Box`, `Action`, `Badge`, `Bubble`, `Media` and `Button` no longer take a `material` prop, and the `frost`
  level is gone.
- **Breaking:** `data-paint` is gone. A painted element carries `data-tone` (the color family) and `data-emphasis`
  (how it is painted, such as `control-solid` or `control-ghost`) instead, and the swatch and theme stylesheets select `data-tone`.
  `Text` and `Icon` set `data-tone` only; `Text` keeps `data-emphasis` for its color level (`strong`, `subtle`, `muted`).
- **Breaking:** `Tabs.List` takes `layout` instead of `variant`, and the `ListVariant` type is now `ListLayout`. The list
  sets `data-layout` instead of `data-variant`.
- **Breaking:** `Tabs.ListFrame` is gone. A scrollable list is the viewport of a `Scrollable.Root`, with
  `revealAttribute="aria-selected"` and, for a vertical list, `orientation="vertical"`. The list draws its own fill and
  line track, so both fade at the ends of an overflowing list.
- Add `ControlGroup` to lay out related controls as `grouped`, `inset` or `separated`, with `Section` and
  `Separator`. It sizes its items and leaves their colors to them.
- **Breaking:** build `ButtonGroup` and `Toolbar` on `ControlGroup`. On them, `data-group` and `data-group-size` are
  now `data-control-group` and `data-control-group-size`, `data-group-variant` is now `data-variant`, and `Toolbar`
  no longer renders a `Stack`, so it has no `data-stack` attributes. The items between the two ends are always square;
  before, their corners depended on the order the stylesheets loaded in.
- `InputGroup` and `Tabs.List` do not build on `ControlGroup`. They set their own `--group-*` tokens
  and their own `data-*` attributes. A `Kbd` inside a tab is one step smaller.
- **Breaking:** build `ToggleGroup` on `ControlGroup`, with the same attribute renames as `ButtonGroup`. It no longer
  renders a `Stack`, so it has no `data-stack` attributes, and it sets `data-bordered` only when `outline` draws on the
  frame. The group recipe is gone, so no component sets `data-group`, `data-group-size` or `data-group-variant`.
- Add `layout` to `ToggleGroup`: `separated` (the default) or `grouped`.
- `Toggle` and `Toolbar.Toggle` take any action variant as `variant`. `Toggle` no longer takes `emphasis`, and its default `variant` is now `subtle`.
- The `subtle` variant no longer draws a border, on `Button`, `Toggle` and every other control that uses it.
- `Header.Action` no longer adds a gap between its actions, and an `Action` with `aria-expanded="true"` is no longer
  painted as active.
- Add appearance settings to the admin template: a right sidebar that changes the mode, primary and base color,
  radius, density, font and text size, and keeps the choice in the browser. Tabs for color, type, shape, effects and
  focus ring cover every appearance axis, with previews and a reset per tab. The sidebar is resizable.
- `ThemeProvider` now also stores and applies the appearance (`appearance`, `setAppearance` and `resetAppearance` on
  `useTheme`), `ThemeScript` applies it before the first paint, and `@workspace/ds/appearance` lists the axes.
- Lighten the subtle and muted text of the colored swatches, so subtle text differs from the main text.
- Add `ColorSwatchPicker` to pick one color from a set of swatches.
- **Breaking:** replace `data-appearance-layout` with separate axes: `data-appearance-space` (`compact`, `airy`),
  `data-appearance-surface-radius`, `data-appearance-action-radius` and `data-appearance-field-radius` (`small`,
  `large`), `data-appearance-shadow` (`flat`, `soft`) and the ring axes. To get a former layout, set `compact`,
  `small` for each radius, `flat` and `data-appearance-ring-halo="none"` for `compact`; set `airy`, `large` for each
  radius, `soft` and `data-appearance-ring-halo="wide"` for `airy`. A `large` action radius now matches the field
  radius instead of making a pill; the action and field radius also take `pill`.
- Add the ring axes for focus and invalid: `data-appearance-ring-outline` (`thick`), `data-appearance-ring-halo`
  (`none`, `thin`, `wide`), `data-appearance-ring-offset` (`gap`) and `data-appearance-ring-color` (`neutral`).
- **Breaking:** every control draws its focus ring in one color, primary by default, whatever its tone, and draws the
  stroke as a CSS `outline` instead of recoloring its border.
- Popups, menus and tooltips fade and slide out while their anchor is scrolled out of view.
- Fix the scrim behind `Dialog`, `AlertDialog` and `Drawer`: it now blurs the page in Chromium.
- Add `DescriptionList` for label and value pairs: horizontal or vertical items, dividers, and equal columns.
- `Sidebar.ButtonLabel` ends a label longer than its row in an ellipsis instead of cutting it off.
- Add `scroll` to `AppShell.Main`: `none` clips the area instead of scrolling it and sizes its content to the
  area's height, so a page can fill it with a nested `AppShell.Root fit="parent"` that scrolls its own `AppShell.Main`.
- Add `viewportRef` to `AppShell.Main`: the element that scrolls, so an app can keep the scroll position of the
  main area across navigations.
- Add `DatePicker.Presets`, `DatePicker.Preset` and `DatePicker.usePreset` for quick spans in a range picker, and a
  `today` prop on `DatePicker.RangeRoot`. `Calendar.RangeGroup` now follows a range that changes from outside.
- Add `Grid.Item`, a child of `Grid` that spans 1 to 6 columns or the full row, with a span per breakpoint.
- Add `Chart`, a themed wrapper around one Recharts chart, with `Chart.TooltipContent` and `Chart.LegendContent`,
  and the fixed-hue `--chart-1` to `--chart-5` palette tokens. Apps that build a chart declare `recharts` (3.11 or
  later) themselves.
- Add `OtpField` for one-time codes
- **Breaking:** `Dialog.Popup` and `AlertDialog.Popup` no longer paint the surface. Put a `Dialog.Content` or
  `AlertDialog.Content` inside the popup around the header, body and footer; `Panel.Root` props that went in the
  popup's `render` go on the content.
- **Breaking:** the width of a dialog moves from `size` on `Dialog.Popup` and `AlertDialog.Popup` to `width` on
  `Dialog.Content` and `AlertDialog.Content`, and `Dialog.Viewport` no longer takes `size`. A `full` dialog fills the
  screen height unless it scrolls `outside`.
- **Breaking:** `Drawer.Content` takes `Panel.Root` props directly. Move props from `render={<Panel.Root … />}` onto
  `Drawer.Content`; `render` now replaces the element of the panel. Its `width` is a step of the new `--modal-w-*`
  scale (`sm`, `md`, `lg`, `xl`; default `sm`) instead of `--surface-w-*`.
- Add the `--modal-w-sm`, `--modal-w-md`, `--modal-w-lg` and `--modal-w-xl` tokens: the width scale of dialogs and
  drawers, apart from the box width scale. A dialog is now capped by the screen width less a gutter instead of
  switching at a breakpoint, so `sm` and `md` dialogs are narrower than the screen between 24rem and 40rem.
- **Breaking:** the width of the panel of a popup is a step of the new `--popup-w-*` scale (`sm`, `md`, `lg`, `xl`) or
  `anchor`, instead of `--surface-w-*`. `Popover.Content` takes `width="anchor"` in place of `anchorWidth`, and
  `Popover.Content` and `List.PopupContent` (so the content of a menu, select and combobox) no longer take the other
  box width steps. `Box` no longer takes `width="anchor"`.
- **Breaking:** `Popover.Content` is a `Panel.Root` (size `sm`, painted as an elevated base surface), and its parts are
  the `Panel` parts: `Popover.Header` is a `Panel.Header`, and `Popover.Title` and `Popover.Description` render the
  panel header title and description. It no longer takes `inset`, and takes the `Panel.Root` props. Add
  `Popover.HeaderContent`, `Popover.HeaderAction`, `Popover.HeaderMedia`, `Popover.Body` and `Popover.Footer`; put the
  title and description in a `Popover.HeaderContent`, and the content between header and footer in a
  `Popover.Body`.
- **Breaking:** the `data-floating` attribute of anchored panels (popover, tooltip, menus, select, combobox) is now
  `data-popup`, with the parts `positioner`, `popup` and `content`; the recipe file is `popup.css`. A selector such
  as `[data-floating='popup']` becomes `[data-popup='popup']`. The `floating` tokens
  (`--z-floating`, `--elevation-floating`, `--floating-slide-distance`) keep their names.
- Add the `--popup-w-sm`, `--popup-w-md`, `--popup-w-lg` and `--popup-w-xl` tokens, apart from the box width scale.
- `Avatar.Fallback` takes `tone` and `emphasis` to paint its background; without `tone` it stays neutral.
- `DataTable.Pagination` scrolls back to the start of `DataTable.Root` when the page or the page size changes and that
  start is above the viewport.
- Add `DataGrid`, which shows the rows of a `DataTable` as a grid of items: a page renders `DataGrid.Content` in place
  of `DataTable.Content`, inside `DataTable.Root` or `DataGrid.Root`, which are the same part, as are the `Filter` and
  `Pagination` of the two. `DataTable` keeps no view: the page chooses between the two, and renders the switch and the
  column menu itself.
- `Skeleton` with `shape="text"` takes `chars` to stand in for a value inside a `Text`: it keeps the line height and
  baseline of the text and paints a bar `0.85em` tall.
- `DataTable.Root` takes `loading`. Without rows, `DataTable.Content` shows placeholder rows under the header and
  `DataTable.Pagination` is hidden in place; with rows, they stay, dimmed and inert under a spinner.
- Add `Overflow`, a headless row of actions that folds the ones that do not fit into a menu, measured against the
  space its host gives it. Use it inside `Toolbar`, `Header`, or any flex row. An item can switch to a compact form
  with `collapsed`, hide without a menu with `collapse={['hide']}`, or collapse together with another item with
  `follows`. `Overflow.List` takes `fill` to measure the full width of its host, and `Overflow.useItem()` reads
  whether the current item is shown and moves focus out of it.
- `Pagination.Root` stays on one row and collapses its parts when they do not fit: it first hides
  `Pagination.PageSize` with its separator, then shortens `Pagination.Info` to `1-10 of 42`, then hides it.
  It measures the width its host gives it, so it needs a host that sets its width. `Pagination.Info` takes
  `collapsed` for the short form of custom content. `Pagination.Root` no longer takes `wrap`.
- Add the `@workspace/ds/media-query` entry point, which exports `useMediaQuery`.
- `Sidebar.Root` opens as a `Drawer` over the page on a viewport narrower than `40rem`, closed until `Sidebar.Trigger`;
  choosing a link closes it. `Sidebar.Provider` takes `mobileBelow` (`sm` by default, `md` or `lg`) to change the
  breakpoint, and `useSidebar` returns `isMobile`, `isOpen` and `setOpen`. Before hydration CSS hides the sidebar below
  that breakpoint. Wide viewports are unchanged.
- Add the `hideBelow` and `hideFrom` props to `Box` and the components built on it: hide the element below a
  breakpoint (`sm` 40rem, `md` 48rem, `lg` 64rem), or from that breakpoint up, in CSS only.
- **Breaking:** `Panel.ScrollArea`, and so `Sidebar.Content` and `Drawer.Body`, bring their own `ScrollArea.Viewport`,
  scrollbar and corner: pass the content as `children` and drop those parts.
- Add `screen` (the viewport) to the `Box` `width`, `height`, `maxWidth` and `maxHeight` props, and add the
  `minWidth` and `minHeight` props. All of them share one scale per axis: `Box.Width` and `Box.Height`. The
  `Box.MaxWidth` and `Box.MaxHeight` types are removed; `maxHeight` also keeps `available`.
- **Breaking:** `AppShell.Main` brings its own `ScrollArea.Viewport`, scrollbar and corner: pass the page as
  `children` and drop those parts. `AppShell.Root` now fills the viewport instead of its parent; set `fit="parent"`
  for the old behavior. `AppShell.Body` is optional, and `Main` takes `align="center"`, `padding`, `maxWidth` and
  `gap` for a page such as sign-in.
- Rescale the `--surface-w-*` box width to a steady ratio of about 1.33 between steps: 8, 10.5, 14, 19, 25, 33, 45 and
  60rem, plus a new `5xl` (80rem) that caps a page container. The `compact` and `airy` layouts scale it by 0.875 and
  1.125. Box `width`, `maxWidth` and the `Input`, `Select` and `Dialog` sizes follow.
- Stop the `--surface-h-*` box height at `2xl` (8 to 33rem): `3xl` and `4xl` are removed from `Box` `height` and
  `maxHeight`, since a fixed block that tall outgrows a laptop viewport. Use `full` or `available`.
- Add the `maxWidth` prop to `Box`: cap the width at a step of the `--surface-w-*` scale, or at `full`.
- Add the `alignSelf` prop to `Box`, `Action` and the components built on them: place one item on the cross axis of
  its flex or grid container.
- `Action` paints `data-active` like a pressed state, and an `active` `List` row uses it, so the current row stands
  out more than a hovered one.
- Add the `flush` prop to `Action`, `Button` and `DropdownMenu.Trigger`: pull an action out by its own inline
  padding, so its label lines up with the content around it.
- Add the `Resizer` component: a drag and keyboard handle that `Sidebar.Rail` now uses. The handle sits inside
  the edge and shows its line on hover, focus and drag.
- Add column resizing to `DataTable`. Columns are as wide as their `size` (150 by default) instead of fitting their
  content; set `enableResizing: false` on a column to fix its width.
- Add the `top` and `bottom` props to Box, so a `sticky` box can hold to an edge.
- Add the `stickyHeader`, `stickyFooter`, and `maxHeight` props to `DataTable.Content`, and render column `footer`
  definitions.
- Add column pinning to `DataTable`: columns in the table's `columnPinning` state stay at the start or end.
- Add the `DataTable` component: `Table` driven by TanStack Table v9, with sorting, row selection, column
  filtering, column visibility and pagination.
- Add components: `Accordion`, `Action`, `ActionLink`, `AppShell`, `Calendar`, `DatePicker`, `Float`, `Header`,
  `SensitiveInput`, `Sidebar`, `Toast`, `Tree`.
- Align the default spacing scale to a 4px grid with a 2px step for fine adjustments.
- Use an 8px default small corner radius for surfaces, fields, and actions.
- Remove the `xl` control step from Action height and gap and from Media size. Use `lg` for the largest fixed step.
- Add the `textAlign` prop to Box for start, center, and end text alignment.
- Draw the rounded table border on `Table.Container`, which scrolls horizontally when the table is wider than its frame.
- Render the default marks in `Checkbox.Root` and `RadioGroup.Item` and the thumb in `Switch.Root`.
- Add an Assistant page to the admin template at `/admin/assistant`: a scripted chat that looks up past-due
  subscriptions, MRR, open invoices and pending invitations in the mock data and streams each answer, with its steps,
  from a `POST /admin/assistant/v1/responses` endpoint. Chats are saved, and an answer can be stopped and retried.
  The assistant can also propose changes: suspending an organization or canceling a subscription, suspending every
  past-due organization, moving Legacy subscribers to a plan the admin picks, and disabling pending invitations. The
  admin picks the items, approves or rejects them on a card, and sees the progress and any failure of each item. An
  approved change is refused if the record changed after it was proposed. Conversations can be renamed and deleted, an
  Activity tab lists every approved or rejected change with its approver and how far it has run, and a Schedules tab
  shows sample recurring tasks that do not run.
