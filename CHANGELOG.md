# Changelog

## Unreleased

- Add `SensitiveInput`, a masked field for passwords and API keys with `Root`, `Input`, `Toggle` and `Copy` parts.
- Export `Select`, `Combobox`, `DropdownMenu` and `ContextMenu` as namespaces (breaking): parts take the old suffix and
  Base UI names (`SelectLabel` is `Select.GroupLabel`, `DropdownMenuSubTrigger` is `SubmenuTrigger`);
  `useComboboxAnchor` is `Combobox.useAnchor`. Popups no longer add the portal or positioner: assemble `Portal`,
  `Positioner` (takes the positioning props) and `Popup`; `SubPopup` is removed. Items, group labels, triggers, chips and
  `Select.Content` no longer add content, indicators, glyphs or scroll arrows: assemble them with `List` parts and your
  `Icon`s (`checkIndicatorAlign` becomes the `List.ItemAddon` `align`). `ComboboxInput` and `ComboboxSearch` are
  `Combobox.InputGroup`, `Input`, `InputTrigger` and `Clear`. `Combobox.ItemText` no longer highlights: compose
  `TextHighlight` with `Combobox.useQuery`. The menu `ItemAddon`, `ItemContent`, `ItemTitle`, `ItemDescription` and
  `ItemIcon` aliases are removed: use `List` parts. `ContextMenu.Shortcut` takes your `Kbd`. Their styles load with the
  component. A `render` on `Combobox.Trigger` or `DropdownMenu.Trigger` replaces the painted action.
- Export `Dialog`, `AlertDialog`, `Drawer`, `Popover` and `Tooltip` as namespaces (breaking): parts take the old suffix
  and Base UI names (`DialogContent` is `Dialog.Popup`, `DialogOverlay` and `DrawerOverlay` are `Backdrop`,
  `AlertDialogContent` is `AlertDialog.Popup`, `AlertDialogOverlay` is `AlertDialog.Backdrop`, `DrawerContentPopup` is
  `Drawer.Popup`, `PopoverPopup` and `TooltipPopup` are `Popup`). `Dialog.Popup`, `AlertDialog.Popup`, `Popover.Popup`
  and `Tooltip.Popup` no longer add the portal, backdrop, viewport or positioner: assemble `Portal`, `Backdrop`,
  `Viewport` (for `scroll="outside"`), `Positioner` (takes `side`, `align` and the other positioning props) and `Popup`.
  `Tooltip.Content` no longer adds the arrow: put a `Tooltip.Arrow` last. The close buttons hold your glyph
  (`<Icon name="x" />`). `Dialog.Close` and `AlertDialog.Cancel` take `render`, not `Button` props. `Dialog.Body` no
  longer scrolls: use `Panel.ScrollArea`. `Drawer.Body` is a `Panel.ScrollArea`: put the viewport, scrollbar and corner
  in it; `viewportRef` (now `ref`), `anchor` and `maxHeight` move to `ScrollArea.Viewport`, `orientation` also goes on
  both, and `scrollbar="hidden"` is rendering no `ScrollArea.Scrollbar`. `Drawer.Content` takes
  `render` for the `Panel.Root` size. `data-drawer="overlay"` is `"backdrop"`. Stylesheets load with the component and
  are in `@layer components`.
- Export `Header`, `Item`, `Panel`, `Card`, `Banner`, `Empty`, `Attachment` and `Trace` as namespaces (breaking): parts
  take the old suffix (`PanelBody` is `Panel.Body`). `Header.Action` renders `data-header="action"` (was `"actions"`).
  `Item.Title` and `Item.Trigger` no longer wrap text: use `Text overflow="truncate"`. `Panel.ScrollArea` is one
  `ScrollArea.Root`: put its viewport, scrollbar and corner in it. `Attachment.Preview` takes no `ratio` or image: put
  them in `Attachment.PreviewMedia`, and add `Attachment.PreviewSpinner` for busy previews. Add `Collapsible.Icon` in
  `Trace.CollapsibleTrigger` and `Collapsible.Guide` in `Trace.CollapsibleContent`. `Empty.Header` takes no `size`.
- Export `ButtonGroup`, `InputGroup`, `Toolbar`, `Collapsible`, `Field`, `List`, `Tabs` and `Breadcrumb` as namespaces,
  and `ToggleGroup` as a flat component with `ToggleGroup.Props` (breaking). Parts are `X.Root` plus the old suffix
  (`ListItemButton` is `List.ItemButton`); prefixed types drop the prefix (`ButtonGroup.Size`). `Tabs` follows Base
  UI: `TabsTrigger` is `Tabs.Tab`, `TabsContent` is `Tabs.Panel`, and `Tabs.List` no longer draws the active mark:
  put a `Tabs.Indicator` first in it. `Tabs` drops `scrollable`: put a `Scrollable.Viewport` of the `Tabs.List` in a
  `Tabs.ListFrame` with `Scrollable.Arrow`s. `Collapsible.Panel` has no padding (hook
  `data-collapsible="panel"`): wrap content in `Box pt="xs"` to keep the old gap. `Field.Error` no longer takes
  `errors` (use children or `Field.ErrorList`); `Field.Separator` holds your `Separator`, optional
  `Field.SeparatorContent` and second `Separator`. `List.Icon` is the bare icon. `Breadcrumb.Separator` and
  `Breadcrumb.Ellipsis` have no default icon: pass it. The ellipsis is `aria-hidden`: label the control that opens
  the hidden levels.
- Export `Input` and `Textarea` as flat components with `Input.Props` and `Textarea.Props` (breaking), and `Checkbox`,
  `Switch`, `RadioGroup`, `Slider`, `ScrollArea` and `Scrollable` as namespaces. `Checkbox` is `Checkbox.Root` and
  `Checkbox.Indicator`; the indicator holds the consumer's glyphs (first is checked, second is indeterminate). `Switch`
  is `Switch.Root` and `Switch.Thumb`, with `size` on the root. `RadioGroup` is `RadioGroup.Root`, `RadioGroup.Item`
  and `RadioGroup.Indicator`. `Slider` is `Root`, `Control`, `Track`, `Indicator`, `Thumb`, `Marks`, `Mark`, `MarkTick`
  and `MarkLabel`: the `marks` prop is removed (render `Slider.Marks` with a `Slider.Mark` per `value`) and
  `getAriaValueText` moves to `Slider.Thumb`. `ScrollArea` is `Root`, `Viewport`, `Scrollbar`, `Thumb` and `Corner`:
  `anchor`, `maxHeight` and the viewport `ref` move to `ScrollArea.Viewport`, and `scrollbar="hidden"` is rendering no
  `ScrollArea.Scrollbar`. `Scrollable` is `Scrollable.Root`, `Scrollable.Viewport` and `Scrollable.Arrow`, which has no
  default glyph; `data-scrollable="button"` is `"arrow"`. Prefixed types drop the prefix (`Switch.Size`,
  `ScrollArea.Anchor`). Stylesheets load with the component and are in `@layer components`.
- Export `Box`, `Stack`, `Text`, `Float`, `Media` and `Grid` as flat components with types in a merged namespace, and
  `Flex` as a namespace (breaking). `BoxProps`, `StackProps`, `TextProps`, `FloatProps`, `MediaProps` and `GridProps`
  become `Box.Props`, `Stack.Props`, `Text.Props`, `Float.Props`, `Media.Props` and `Grid.Props`; the other
  `Box*`, `Stack*`, `Text*`, `Float*`, `Media*`, `Grid*` and `Flex*` types drop the prefix (`Box.Size`, `Text.Role`,
  `Flex.Justify`). `Flex` is `Flex.Root` and `Spacer` is `Flex.Spacer`; `FlexProps` is `Flex.Root.Props`.
  `GRID_COLUMN_COUNTS` is `Grid.COLUMN_COUNTS`. `Grid` renders `data-grid="root"` (was `data-layout="grid"`). Their
  stylesheets load with the component and are in `@layer components`.
- Export `Icon`, `Button`, `TextButton`, `LinkButton`, `Toggle` and `Separator` as flat components with types in a
  merged namespace, and `Action` as a namespace (breaking). `IconProps`, `ButtonProps`, `TextButtonProps`,
  `LinkButtonProps`, `ToggleProps` and `SeparatorProps` become `Icon.Props`, `Button.Props`, `TextButton.Props`,
  `LinkButton.Props`, `Toggle.Props` and `Separator.Props`; the other prefixed types drop the prefix (`Icon.Size`,
  `Button.Size`, `Toggle.Size`, `Separator.Thickness`). `Action` is `Action.Root`, `ActionBox` is `Action.Box` and
  `ActionAddon` is `Action.Addon`; `ActionProps`, `ActionBoxProps` and `ActionAddonProps` are their `Props`, and
  `ActionSize` and the other action value types are `Action.Size` and so on. `IconProvider` is `Icon.Provider`.
  `LinkButton` renders `data-link-button="root"` and `data-underline` (was `data-link`), and `Button` and `TextButton`
  render `data-button="root"` and `data-text-button="root"`. `Action.Box` renders `data-action="box"` (was
  `data-action="root"`); `Action.Root` keeps `data-action="root"`, so selectors for an `ActionBox` must use
  `[data-action='box']`. Their stylesheets load with the component and are in `@layer components`.
- Export `Badge`, `Label`, `Spinner` and `Skeleton` as flat components and `Avatar`, `Bubble`, `Kbd`, `Table` and
  `TextHighlight` as namespaces (breaking). Prefixed names and types move into the namespace: `BadgeProps` is
  `Badge.Props`, `AvatarImage` is `Avatar.Image`, `Avatar`, `Bubble` and `Kbd` are `.Root`. `Table.Root` has no scroll
  frame: use `Table.Container`. `TextHighlight` takes no `text` and `query`: render `TextHighlight.split(text, query)`
  in `TextHighlight.Root`, each match in `TextHighlight.Mark`. `SkeletonText` is removed. Stylesheets are in `@layer
  components`.
- Select parts by `data-<component>` attributes instead of classes and `data-slot`. The recipe classes `action`, `box`,
  `stack`, `group`, `icon`, `field-control`, `choice-control`, `disclosure-*`, `floating-*`, `scroll-*`, `panel-*` and
  `modal-*` become `data-action="root"`, `data-panel="header"`, `data-modal="content"` and so on; the modal's
  `data-scroll` becomes `data-modal-scroll`; `Flex`, its spacer and `Grid` use `data-layout`, and the scrollable `Tabs`
  state is `data-tabs-scrollable`. Components no longer render `data-slot`, and the classes of `@workspace/ui`'s
  `EditableText`, `CollapsibleToolbar` and `Pane` go the same way. A consumer selector on an old class or on
  `data-slot` must follow. `pnpm lint:css` gains `octo/data-hook-selector`, which rejects a class or `data-slot`
  selector in component CSS.
- Add the `Sidebar` namespace to `@workspace/ds/sidebar`: a docked column on either `side`, with `expanded`, `icon` and
  `hidden` modes, `Sidebar.Provider`, `Sidebar.useSidebar` and `--sidebar-width-icon`. Each part renders one element, so
  the app builds the scroll viewport, group guide and list, and a `Drawer` overlay. To replace `tooltip`, compose a
  `Tooltip` and pass `ButtonTrigger` an `iconLabel`: string children no longer name it in `icon` mode. Put its text in
  `ButtonLabel`, and give `Trigger` its glyph.
- Add `Tree` to `@workspace/ds/tree`. `Tree.Trigger` adds no wrappers: put it in `List.ItemContent` > `List.ItemTitle`.
- Add the `AppShell` namespace to `@workspace/ds/app-shell`, an admin frame. `AppShell.Main` is a `ScrollArea.Root`: add
  a `ScrollArea.Viewport` (it takes `anchor`, `maxHeight` and, as `ref`, the old `viewportRef`), a `Scrollbar` with a
  `Thumb`, and a `Corner`. Leave the `Scrollbar` out instead of `scrollbar="hidden"`.
- Add `position` (`static`, `relative`, `absolute`, `fixed`, `sticky`), `overflow`, `overflowX` and `overflowY`
  (`visible`, `hidden`, `clip`, `auto`, `scroll`) to `Box`. `BoxPosition` and `BoxOverflow` are exported.
- Add `Float` to `@workspace/ds/float`: anchors an element's center to an edge, corner or center of a positioned
  container with `placement`, `offsetX`, `offsetY` and `offset`, and `inside` to put its edge, not its center, on the
  anchor. It follows the writing direction. `AttachmentPreviewAction` is now a `Float`; its look is unchanged.
- Add `opacity` to `Media` (`dim` fades the frame) and a `none` step to its `radius` (square corners).
- Move `Attachment` (with its parts) to `@workspace/ds/attachment`. All remain exported from `@workspace/ui`. It is an
  `Item` painted by its `state` and carries no stylesheet or custom class, so its parts take `Item` and `Stack` props.
  Add `size` to `Item` with a new `sm` step (smaller padding, corners and media); unset, a row takes its `ItemGroup`'s
  size, or `md`. `Attachment` is `sm` and `sm` wide by default (pass `width`); `AttachmentGroup` is a wrapping `Stack`.
  Breaking: `size`, `AttachmentSize`, `orientation` and `AttachmentOrientation` are removed. Size the mark through the
  new `AttachmentMedia`; put an `AttachmentPreview` first for a picture over the row (`bleed` reaches the top and
  sides) and an `AttachmentPreviewAction` for a control over its corner. `AttachmentAction` now defaults to the base
  tone with ghost emphasis (was the `subtle` variant).
- Move `Slider` to `@workspace/ds/slider`. It remains exported from `@workspace/ui`. Add ticks under the track
  (`Slider.Marks`, `Slider.Mark`), each with an optional label. They are decorative and do not snap the thumb.
- `Box` padding props `px`, `py`, `pt`, `pb`, `ps` and `pe` now take the `xs` step, as `p` already did.
- Move `Trace` (with its parts) to `@workspace/ds/trace`. All remain exported from `@workspace/ui`. It is made only of
  DS components (`Stack`, `Text`, `Collapsible`) with no stylesheet. `TraceLine` `status` and `emphasis` now read
  through `Text` tones: a `pending` line takes the muted text level instead of a dimmed opacity, the open chevron is
  the `CollapsibleIcon` `chevron-down` (half a turn, not a quarter), and a wrapped link or button no longer gets a
  focus ring of its own. Parts take `Stack` or `Text` props.
- Add `z` to `Box`, a step of the stacking scale (`base`, `raised`, `chrome`, `floating`, `top`). `BoxZ` is exported
  from `@workspace/ui`.
- Move `Item` (with its parts) to `@workspace/ds/item`. All remain exported from `@workspace/ui`. The styles load from
  `@workspace/ds/styles.css`. The `default` variant is removed (breaking) and `outline` is now the default: a row with
  no `variant` draws a border. The `bare` prop is removed (breaking); pass `px="0"`, `py="0"` and `bordered={false}`
  to drop padding and border. `Item` and its parts render a `Stack` with no custom class, so a row has no focus ring
  of its own; `ItemTrigger` still covers the row and a row with one takes its paint's hover fill on hover.
- Move `Badge` to `@workspace/ds/badge`. It remains exported from `@workspace/ui`. Its stylesheet loads with the
  component. Add `bordered` to turn the border on or off; unset follows the paint.
- Move `Empty` (with its parts) to `@workspace/ds/empty`; all remain exported from `@workspace/ui`. `Empty` renders a
  `Box` and takes its props; the `variant` prop and `EmptyVariant` are removed (breaking): use `bordered={false}` and
  `radius="0"` for `variant="plain"`, and `variant` now paints the box. Styles load from `@workspace/ds/styles.css`.
- Move `Kbd` (`Kbd.Root`, `Kbd.Group`) and `Breadcrumb` (with its parts) to `@workspace/ds/kbd` and `/breadcrumb`.
  Both remain exported from `@workspace/ui`; `Kbd` loads its stylesheet with the component, `Breadcrumb` has none.
- Add the `--icon-xl` token (1.5rem) and an `xl` step to `Icon`.
- Move `Spinner` to `@workspace/ds/spinner`. It remains exported from `@workspace/ui`. Its stylesheet loads with the
  component. `Spinner` now draws its own SVG instead of the `loader-2` icon, so it no longer depends on the icon pack.
  Add `variant` (`ring`, `spokes`, `dots`, `pulse`) and `size` (`xs` to `xl`, the icon steps). `ring` replaces the pack
  glyph and may differ slightly from it. `role` and `data-slot` can no longer be overridden; `aria-label` still can.
  Under `prefers-reduced-motion` the turn slows to 4s.
- Move `Skeleton` to `@workspace/ds/skeleton`. It remains exported from `@workspace/ui`. Its stylesheet loads with the
  component. `Skeleton.Size` is now `Button.Size` (`xs` to `lg`); `xl` is removed. `Skeleton` now renders a `Box`, so it
  takes `Box` props including `variant`, `tone` and `emphasis` for its paint. Add `shape` (`rect`, `text`, `circle`).
  `size` now sets only the height, so a `size` skeleton no longer forces `width: 100%`. The skeleton is `aria-hidden`,
  and its pulse stops under `prefers-reduced-motion`. It no longer takes `children`.
- Move `Toolbar`, `Toggle`, `ToggleGroup`, `Drawer`, `Tooltip`, `Popover` (these three with their parts), `ButtonGroup`
  and `ButtonGroupSeparator` to `@workspace/ds/toolbar`, `/toggle`, `/toggle-group`, `/drawer`, `/tooltip`, `/popover`
  and `/button-group`. All remain exported from `@workspace/ui`. Except `Toolbar`'s, their styles load from
  `@workspace/ds/styles.css`. The tooltip arrow now juts out by `--tooltip-arrow-reach` (replaces
  `--tooltip-arrow-inset`) on every side and layout, and keeps clear of the content's rounded corners.
- Add `width` (`FieldWidth`: `hug` or a box size step) to `Input`, `Textarea`, `InputGroup`, `Combobox.InputGroup` and
  `Combobox.Chips`, and widen `Select.Trigger` `width` to the same set. A horizontal `Field` gives the label the rest of
  the row beside a sized control.
- Stop `--box-elevation` inheriting, so a `Box`, `Stack` or `Grid` inside a shadowed `Box` no longer paints its
  ancestor's shadow.
- Move `DropdownMenu` and `ContextMenu` (with their parts) to `@workspace/ds/dropdown-menu` and
  `@workspace/ds/context-menu`, and `OverlayWidth` to `@workspace/ds`. All remain exported from `@workspace/ui`. Both
  menus now style only with the shared `menu` and `floating` recipes; their own `dropdown-menu-*` and `context-menu-*`
  classes and CSS files are removed.
- Add `Accordion` at `@workspace/ds/accordion`, exported as a namespace like Base UI: `Accordion.Root`,
  `Accordion.Item`, `Accordion.Header`, `Accordion.Trigger`, `Accordion.Panel`, `Accordion.Separator`,
  `Accordion.Guide` and `Accordion.Icon`, with props types such as `Accordion.Root.Props`.
  `Collapsible` and `Accordion` share the new `disclosure` recipe for the icon turn and the panel height animation;
  `--collapsible-icon-open-rotate` and `--accordion-icon-open-rotate` still set the turn.
- `Button` accepts `justify` to align its contents, for example `justify="space-between"`.
- `Box` takes `bordered="start"` and `bordered="end"`, the inline edges, which swap in right-to-left; `left` and `right`
  stay physical. `CollapsibleGuide` draws a guide line along the inline start edge and indents its content.
- Move `Collapsible` to `@workspace/ds/collapsible`; it remains exported from `@workspace/ui`. The root renders a
  `Stack` with no gap, because the panel animates its height to 0 (put the spacing inside the panel). The panel
  inherits its container's text role. The plain trigger spans the row and can render a `Button` for styling.
  `Collapsible.Icon` turns the default chevron down by 180 degrees when open. Use `name` to pick the glyph and
  `--collapsible-icon-open-rotate` to set the angle.
- Round the items inside a group concentrically: `--group-item-radius` is now the group's corner minus its padding
  (never below zero) instead of a fixed step, so the curves of a group and the items it holds stay evenly spaced.
  It applies to `InputGroup`, `Toolbar` and `TabsList`.
- Move `Tabs` into the design system; it is still exported from `@workspace/ui`, and its stylesheet loads with the
  component. The story moves to `storybook-ds` as `Components/Tabs`. `Tabs.Trigger` uses the `action` recipe
  (`base-ghost` paint), `Tabs.List` takes `size` (`sm`, `md` or `lg`, default `md`) like the groups do, and the selected
  tab is drawn by the Base UI `Tabs.Indicator`. The `--tab-indicator-offset`, `--tab-trigger-shrink` and every
  `--tab-active-*` and `--tab-line-*` token are removed; the pill behind the active tab uses `--base-bg-elevate`.
- Move `Bubble` (as `Bubble.Root`, `Bubble.Content` and `Bubble.Group`) into the design system; all are still exported
  from `@workspace/ui`. Its stylesheet loads with the component, so `ui` no longer imports it. The story moves to
  `storybook-ds` as `Components/Bubble`; the `Show More / Collapsible` story is dropped because `ds` has no
  `Collapsible`.
- `Bubble` is laid out and painted by `Bubble.css` through its own `data-bubble` hooks and `data-paint`, so a `render`
  replacement keeps the column, paint, padding and radius. It paints with the surface paint: `variant` takes a surface
  variant (`primary` by default) or `tone` with `emphasis`. The custom variants are gone: `default` is `primary`,
  `muted` is `subtle`, `ghost` is `plain`, and `tinted` is `tone="primary" emphasis="solid-subtle"`. `BubbleVariant`
  is removed, `Bubble.Content` takes `div` props, and the `--bubble-edge` token is dropped.
- Move `Avatar` (as `Avatar.Root`, `Image`, `Fallback`, `Badge`, `Group` and `GroupCount`) into the design system; all
  are still exported from `@workspace/ui`. Its stylesheet loads with the component, so `ui` no longer imports it. The
  story moves to `storybook-ds` as `Components/Avatar`; the `Dropdown` story is dropped because `ds` has no menu.
- `Header` renders a `Box`, so it takes the `Box` props (padding, border, paint, and so on).
- `Media` renders a `Box` and takes `bordered` (off by default), so `variant="outline"` no longer draws a border
  on its own.
- Move `Alert` into the design system and rename it `Banner` (with `BannerContent`, `BannerTitle`, `BannerDescription`,
  `BannerAction`, `BannerMedia` and `BannerVariant`); all are exported from `@workspace/ui`. The `alert` and `alert-*`
  classes and slots become `banner` and `banner-*`. `Banner` renders a `Header` and adds `BannerMedia` (a
  `HeaderMedia`), so it no longer uses the `list` recipe. The story moves to `storybook-ds` as `Components/Banner`.
- Move `Table` (as `Table.Container`, `Root`, `Header`, `Body`, `Footer`, `Row`, `Head`, `Cell` and `Caption`) into the
  design system; all are still exported from `@workspace/ui`. Its stylesheet loads with the component, so `ui` no longer
  imports it. The story moves to `storybook-ds` as `Components/Table`; the `Actions` story's dropdown menu becomes
  buttons because `ds` has no menu.
- Move `HighlightedText` into the design system and rename it `TextHighlight`; it is exported from `@workspace/ui` under
  the new name only. Its stylesheet loads with the component, so `ui` no longer imports it. The class names become
  `text-highlight` and `text-highlight-mark`, and the `data-slot` values follow. The story moves to `storybook-ds` as
  `Components/TextHighlight`.
- Move the focus and invalid ring of a group into the `group` recipe and remove the `state-ring-group` class. The recipe
  sets `--group-focus-*` and `--group-invalid-*` tokens that `InputGroup` reads on its own border, shadow and outline,
  so the ring no longer depends on layer order. A `ghost` `InputGroup` draws no focus ring.
- Move `Combobox` and `Select` (with their parts) into the design system; both are exported from `@workspace/ds`,
  and their stories move to `storybook-ds`. `Combobox.Chips` is an `InputGroup`, so it shares its ring and size tokens.
- Move `Textarea` into the design system; it is still exported from `@workspace/ui`. Its stylesheet is imported by
  `@workspace/ds/styles.css`, so `ui` no longer imports it. The `textarea` class is kept. The story moves to
  `storybook-ds`.
- Move `InputGroup` and the group paint helpers into the design system; it is still exported from `@workspace/ui`.
  `InputGroup.Button` is built on `Action`, so its `variant` takes `Action` presets (`plain` replaces `ghost`, `subtle`
  replaces `muted`) and it ignores `Button`-only props.
- `field-control` now owns the shape of every field-like control: single-line height, inline padding, gap and radius,
  the file input skin and the layout of a button-based field (the select trigger). `Input.css` and the `select-trigger`
  class are removed; `SelectTrigger` sets `data-field-width` (`hug` or `full`) instead of `data-width`. Textarea and
  combobox chips keep their own height and padding.
- `Select` takes a `size` (`xs`, `sm`, `md`, `lg`; `md` by default) that the trigger and the popup share, so the popup
  covers the trigger edge to edge at every size. `SelectTrigger` keeps `size` as an override for the trigger only. The
  `data-field-size` sets in `field-control.css` are no longer nested in `.field-control`, and `menu.css` reads a
  `--menu-row-px` hook for the row and label padding (default unchanged).
- Move `Switch`, `Checkbox` and `RadioGroup` (`RadioGroup.Root`, `RadioGroup.Item`) into the design system; all are
  still exported from `@workspace/ui`. Their stylesheets load with the component, so `ui` no longer imports them. The
  `Checkbox` glyphs are the consumer's, so `ds` does not depend on `Icon`. The stories move to `storybook-ds`.
- Move `Field` (with `FieldSet`, `FieldGroup`, `FieldLabel` and the rest) and `Label` into the design system; both are
  still exported from `@workspace/ui`. `Label` loads its stylesheet with the component, `Field` still from
  `@workspace/ds/styles.css`; `ui` imports neither. The `Field` story moves to `storybook-ds`.
- Move `Dialog` into the design system; it is still exported from `@workspace/ui`. It has no stylesheet of its own and
  is built from `Panel`, `PanelHeader*`, `PanelBody`, `PanelScrollArea` and `PanelFooter`. `DialogHeader` now wraps
  `DialogHeaderMedia`, `DialogHeaderContent` and `DialogHeaderAction`; the `leading` prop is removed. `DialogClose` is
  an `Action` that closes the dialog (`outline` unless a paint is given), so it takes `Action` sizes and paints, and
  the footer's `showCloseButton` is removed. `fill` becomes `scroll="inside"`, and `scroll="outside"` scrolls
  the viewport behind a dialog that keeps its full height. `size="full"` covers the whole screen at every width, inside
  the safe area; its default scroll is `inside`. The corner close action is an `Action`.
- `Media` defaults to the `subtle` paint instead of `secondary`: no tile behind the content at rest. The `secondary`
  tile had the same color as the card and dialog surface in dark mode, so it was invisible there.
- Move `AlertDialog` into the design system; it is still exported from `@workspace/ui`. It has no stylesheet of its
  own and is built from `Panel`, `PanelHeader*` and `PanelFooter`: the header is no longer centered on a phone, a `sm`
  footer stacks its actions like a `md` one, and the media sits beside the text. `AlertDialogHeader` now wraps
  `AlertDialogHeaderMedia` and `AlertDialogHeaderContent`, which holds the title and description. `AlertDialogAction`
  and `AlertDialogCancel` are `Action`s, so they take `Action` sizes and paints, not `Button` ones.
- Add `PanelHeaderContent`, `PanelHeaderAction`, `PanelHeaderTitle` and `PanelHeaderDescription`, so a panel header
  is built from the `Panel` family alone; `Header` still owns their layout and type. `Card` now builds on them.
- Replace the Tailwind color palette with Radix Colors (breaking, no alias). `@workspace/ds` now depends on
  `@radix-ui/colors`; `theme/palette.css`, `theme/swatches.css` and the per-hue `variants/*.css` are removed in favor
  of `theme/radix.css` and `variants/tone.css`. `ColorName`, `COLOR_NAMES`, `SwatchTone` and the `tone` values are now
  Radix hues: `emerald`, `rose`, `fuchsia`, `neutral`, `zinc`, `stone`, `mist` and `taupe` are gone; `tomato`, `ruby`,
  `crimson`, `plum`, `iris`, `jade`, `grass`, `bronze`, `gold`, `brown`, `mint`, `sage` and `sand` are new.
  `data-appearance-base` takes `gray`, `mauve`, `slate`, `sage`, `olive` or `sand`. Role slots such as
  `--primary-strong-bg` keep their names; the `--base-0` … `--base-1000` scale is now `--base-1` … `--base-12`.
- Move `Input` and `Separator` from `@workspace/ui` to `@workspace/ds`; `@workspace/ui` still re-exports them.
  `Separator` also takes `thickness` (`thin`, `thick`) and `lineStyle` (`solid`, `dashed`, `dotted`).
- Add `autoHide` to `ScrollArea`: `false` keeps the scrollbar visible instead of showing it only on hover or while
  scrolling.
- Remove `Section` and its parts, `SectionBodyProps`, `SectionBodyWidth`, `SectionFooterProps`, `SectionFooterAlign` and
  the `--content-width` token (breaking, no alias).
- Separate the border from emphasis (breaking, no alias). Emphasis is now `solid`, `solid-subtle`, `ghost`,
  `ghost-subtle` and `ghost-muted`: `soft` is renamed `solid-subtle`, `outline` is no longer an emphasis, and `muted`
  is removed from `ActionEmphasis` (the Button preset `muted` still maps to `ghost-subtle`). Every paint now carries
  its tone's border color; `variant="outline"` is `ghost` with a border, and `Box` draws a border only through
  `bordered` (the paint ring is removed; `bordered={false}` removes the border of an `outline` preset).
- Replace the `--panel-w-*`, `--panel-h-*` and `--box-size-*` tokens with one size scale on two axes, `--surface-w-*`
  and `--surface-h-*`, from `xs` (8rem) to `4xl` (60rem) (breaking, no alias). Floating, modal, tooltip, empty, menu and
  attachment min-width keep their sizes. The vertical attachment widens from 6 and 7rem to 8rem, and `ScrollArea`
  `max-height` `lg` goes from 27 to 30rem and `xl` from 37.5 to 40rem.
- Add `width` and `height` props to `Box`, and so to `Stack`, `Flex` and `Grid`, with the type `BoxSize`: a step of the
  box size scale, or `full` for 100%. The types reject `width` together with `bleed="x"` or `bleed="all"`, so
  `PaneHeader` and `PaneFooter` no longer accept `width`.
- Add the DS `Header` family (`Header`, `HeaderMedia`, `HeaderContent`, `HeaderAction`, `HeaderTitle`,
  `HeaderDescription`). `Header` takes a `size` of `md` or `sm`, and the title and description take `render`. The `Card`
  header parts are built from it. `@workspace/ui` now re-exports DS components by name and does not export `Header`.
- `Card` headers share a new `header` recipe. They gain a gap between media, content and actions, and
  between actions, and they wrap, so a full-width header media sits above the text. Add `CardHeaderMedia`.
- Move `Card` into the design system; it is still exported from `@workspace/ui`. Only `CardMedia` bleeds to the card
  edge; a bare `img` child no longer does. The media bleed, media action and hover reveal are now panel parts.
- Move `Media` into the design system; it is still exported from `@workspace/ui`.
- Move `Text` into the design system; it now takes `render` instead of `as`.
- `Action` and every element with the `action` class use the label font, set per size from the size set
  (`--role-label-sm-*` for `xs` and `sm`, `--role-label-*` for `md` and `lg`). `ActionLink` has a single size and
  inherits its font from the parent. `Button` keeps its type role.
- Add the DS `ActionLink` component, an anchor that shares `Action`'s paint but never draws a
  border or a background, with a `tone`, a `ghost` or `ghost-subtle` emphasis and an `underline` prop.
- Add the DS `Action` component, a native button styled only by the `action` recipe, and move the shared border
  and row size rules of `Button` and `Toggle` into that recipe.
- Add one source for the focus and invalid ring (`--state-*` tokens and a `state-ring-group` recipe), so every control,
  input group, and combobox chips share the same ring.
- Use the button and input focus and invalid style (border color plus soft halo) on choice controls, slider, tabs,
  scroll area, attachment, badge, bubble, item, and trace.
- Add a reusable docked Panel with a border, rounded corners, and shadow based on Chakra FloatingPanel styles,
  and use it for workspace regions with dotted resize grips and separator lines shown only while dragging.
- Add shared layout space and gap scales, enforce spacing boundaries, and resolve floating insets from tokens.
- Keep collapsed activity tabs accessible, preserve drafts when toggling sidebars, and use Chakra Tabs in the shell.
- Use Chakra UI's default component styles for the app shell while retaining its layout.
- Replace the greeting example with a generic library scaffold and document its layout.
- Replace the app shell with a VSCode-style layout: header, left block, main, and a right sidebar that can be
  docked, floating, or closed.
