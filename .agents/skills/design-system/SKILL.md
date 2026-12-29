---
name: design-system
description: How to build UI with the `@workspace/ds` design system, which components and design tokens it has. Use when choosing or composing a component, choosing a color, size, or other token value, or checking whether one already exists.
---

# Design system

Pick an existing `@workspace/ds` component before writing markup or styles for one.
Package rules, such as colors and styling hooks, live in [`packages/ds/README.md`](../../../packages/ds/README.md).

## Rules

- Build UI only from existing `@workspace/ds` components. Do not write new components or one-off markup.
- Do not use plain HTML elements such as `div`, `span`, `button`, or `input`. Use `Box`, `Flex`, `Stack`, `Grid`, `Text`, `Button`, `Input`, and the other components in the table below.
- Exception: inside `Chart.Root`, build the chart from the Recharts primitives imported from `recharts` (`BarChart`, `Bar`, `XAxis`, `Tooltip` and so on). Set each series color through the `Chart.Root` config.
- Do not use Tailwind classes or `className` utilities. Style through component props and variants.
- If no component fits, stop and ask the user instead of working around the gap.

## Steps

1. Find the component in the table below.
2. Read its source in `packages/ds/src/components/<folder>/` for parts, props, and states.
3. Read `apps/storybook-ds/src/stories/<Component>.stories.tsx` for usage. `Label` has no story file.

## Tokens

Use a design token for every color, size, radius, shadow, font, and motion value that one covers.
Start at the group table in [`references/tokens/index.md`](references/tokens/index.md).

| Group | File | Covers |
| --- | --- | --- |
| Color | [color.md](references/tokens/color.md) | Base, primary, and status roles; tone and emphasis; chart series |
| Layout | [layout.md](references/tokens/layout.md) | Space, box, modal, popup, and control sizes; icon size; density |
| Shape | [shape.md](references/tokens/shape.md) | Radius sets and border width sets |
| Typography | [typography.md](references/tokens/typography.md) | Font, scale, weight, and leading; knobs; text roles |
| Elevation | [elevation.md](references/tokens/elevation.md) | Shadow roles and the shadow axis |
| Glass | [glass.md](references/tokens/glass.md) | The material axis (solid, frost, glass) and the glass appearance axis |
| State | [state.md](references/tokens/state.md) | Focus and invalid rings and the ring axes |
| Motion | [motion.md](references/tokens/motion.md) | Durations, easings, z-index, and dim opacity |
| Appearance | [appearance.md](references/tokens/appearance.md) | Every `data-appearance-*` axis and the groups it rebinds |
| Control parts | [control-parts.md](references/tokens/control-parts.md) | Inner geometry and paint of individual controls: switch, slider, scrollbar, tooltip, tabs, field |

## Imports

Import from `@workspace/ds/<folder>`, or from the `@workspace/ds` root.

```tsx
import { Button } from '@workspace/ds/button';
import { Dialog } from '@workspace/ds/dialog'; // compound: <Dialog.Root>, <Dialog.Trigger>, ...
```

In the **Shape** column, `Single` is one component and `Compound` is a namespace of parts (`X.Root`, ...).

## Components

### Layout

| Component | Folder | Shape | Use for |
| --- | --- | --- | --- |
| [Affix](references/components/affix.md) | `affix` | Single | An element that stays in view of its scroll container, pinned to the top edge or centered in the visible part of its parent |
| [AppShell](references/components/app-shell.md) | `app-shell` | Compound | A page frame: optional header and sidebars around a scrolling main area that can center its content; a page column keeps the header beside the sidebars |
| [Box](references/components/box.md) | `box` | Single | The base surface and spacing primitive |
| [Dock](references/components/dock.md) | `dock` | Compound | A surface pinned to the bottom of the viewport and centered on an anchor region, for actions on a selection |
| [Flex](references/components/flex.md) | `flex` | Compound | Full control of direction, alignment, justification, and wrapping |
| [Float](references/components/float.md) | `float` | Single | An element anchored to an edge or corner of a container |
| [Grid](references/components/grid.md) | `grid` | Single | Equal columns for cards or tiles; `Grid.Item` spans columns, with a span per breakpoint |
| [Header](references/components/header.md) | `header` | Compound | A title and description with optional media and actions |
| [Overflow](references/components/overflow.md) | `overflow` | Compound | A row of actions that folds the ones that do not fit into a menu, inside any host such as `Toolbar` or `Header` |
| [Resizer](references/components/resizer.md) | `resizer` | Single | A drag and keyboard handle on an edge of a resizable element |
| [Scrollable](references/components/scrollable.md) | `scrollable` | Compound | An overflowing strip or list with faded ends and arrows |
| [ScrollArea](references/components/scroll-area.md) | `scroll-area` | Compound | A scrollable region with an overlay scrollbar |
| [Separator](references/components/separator.md) | `separator` | Single | A divider line between groups |
| [Sidebar](references/components/sidebar.md) | `sidebar` | Compound | A navigation or tools column beside the main area |
| [Stack](references/components/stack.md) | `stack` | Single | A row or column of children with one gap |
| [ThemeProvider](references/components/theme-provider.md) | `theme-provider` | Compound | Stores and applies the light mode and the appearance (`useTheme`); `ThemeScript` in the head avoids a flash |

### Typography and media

| Component | Folder | Shape | Use for |
| --- | --- | --- | --- |
| [Avatar](references/components/avatar.md) | `avatar` | Compound | A round picture of a person or entity, with fallback initials |
| [Icon](references/components/icon.md) | `icon` | Single | A glyph from the icon catalog; `Icon.Provider` supplies the glyphs |
| [Kbd](references/components/kbd.md) | `kbd` | Compound | A key or shortcut cap |
| [Label](references/components/label.md) | `label` | Single | A label for a control that is not part of a form |
| [Media](references/components/media.md) | `media` | Single | A small square or ratio-shaped icon or image |
| [Text](references/components/text.md) | `text` | Single | A run of text that follows the type roles |
| [TextHighlight](references/components/text-highlight.md) | `text-highlight` | Compound | Marking the parts of text that match a search query |

### Actions

| Component | Folder | Shape | Use for |
| --- | --- | --- | --- |
| [Action](references/components/action.md) | `action` | Compound | A custom row or card that acts as a control |
| [Button](references/components/button.md) | `button` | Single | A command |
| [ButtonGroup](references/components/button-group.md) | `button-group` | Compound | Related actions joined edge to edge |
| [ControlGroup](references/components/control-group.md) | `control-group` | Compound | Size, corners and separators for related controls |
| [LinkButton](references/components/link-button.md) | `link-button` | Single | Navigation with quiet button paint |
| [LightModeMenu](references/components/light-mode-menu.md) | `light-mode-menu` | Single | A menu to pick light, dark or system mode; UI only, it stores nothing |
| [LightModeToggle](references/components/light-mode-toggle.md) | `light-mode-toggle` | Single | A button that flips between light and dark; UI only, it stores nothing |
| [List](references/components/list.md) | `list` | Compound | A short list of pressable commands or links outside a menu |
| [TextButton](references/components/text-button.md) | `text-button` | Single | A quiet command |
| [Toggle](references/components/toggle.md) | `toggle` | Single | A two-state button |
| [ToggleGroup](references/components/toggle-group.md) | `toggle-group` | Single | Toggles that share a value |
| [Toolbar](references/components/toolbar.md) | `toolbar` | Compound | A horizontal strip of buttons, toggles, and inputs |

### Form controls

| Component | Folder | Shape | Use for |
| --- | --- | --- | --- |
| [Calendar](references/components/calendar.md) | `calendar` | Compound | A grid of days to pick one date or a span of dates |
| [Checkbox](references/components/checkbox.md) | `checkbox` | Compound | A checked, unchecked, or indeterminate choice |
| [ColorSwatchPicker](references/components/color-swatch-picker.md) | `color-swatch-picker` | Compound | One color picked from a set of swatches |
| [Combobox](references/components/combobox.md) | `combobox` | Compound | A single choice from a searchable list |
| [DatePicker](references/components/date-picker.md) | `date-picker` | Compound | A typed date field with a calendar popup, for one date or a span of dates |
| [Field](references/components/field.md) | `field` | Compound | A form control with its label, description, and error |
| [Input](references/components/input.md) | `input` | Single | A single-line text field |
| [InputGroup](references/components/input-group.md) | `input-group` | Compound | A field with icon, text, or button addons |
| [OtpField](references/components/otp-field.md) | `otp-field` | Compound | A one-time code entered one character per box |
| [RadioGroup](references/components/radio-group.md) | `radio-group` | Compound | One choice among a few visible options |
| [Select](references/components/select.md) | `select` | Compound | A single choice from a known list |
| [SensitiveInput](references/components/sensitive-input.md) | `sensitive-input` | Compound | A password or API key field with show/hide and copy |
| [Slider](references/components/slider.md) | `slider` | Compound | An approximate number picked from a range |
| [Switch](references/components/switch.md) | `switch` | Compound | An on or off setting in a form |
| [Textarea](references/components/textarea.md) | `textarea` | Single | A multi-line text field |

### Navigation

| Component | Folder | Shape | Use for |
| --- | --- | --- | --- |
| [Breadcrumb](references/components/breadcrumb.md) | `breadcrumb` | Compound | The path to the current page |
| [Pagination](references/components/pagination.md) | `pagination` | Compound | A bar with the shown range, a page size choice, and first, previous, next and last page controls |
| [Tabs](references/components/tabs.md) | `tabs` | Compound | Switching between peer views |
| [Tree](references/components/tree.md) | `tree` | Compound | Folders and files, or nested navigation |

### Modals

| Component | Folder | Shape | Use for |
| --- | --- | --- | --- |
| [AlertDialog](references/components/alert-dialog.md) | `alert-dialog` | Compound | A modal that asks for a decision and ignores outside presses |
| [Dialog](references/components/dialog.md) | `dialog` | Compound | A centered modal for content or a form |
| [Drawer](references/components/drawer.md) | `drawer` | Compound | A panel that slides in from a screen edge |

### Floating

| Component | Folder | Shape | Use for |
| --- | --- | --- | --- |
| [ContextMenu](references/components/context-menu.md) | `context-menu` | Compound | A menu that opens on right click or long press |
| [DropdownMenu](references/components/dropdown-menu.md) | `dropdown-menu` | Compound | A menu of actions that opens from a button |
| [Popover](references/components/popover.md) | `popover` | Compound | Interactive floating content anchored to a trigger |
| [Tooltip](references/components/tooltip.md) | `tooltip` | Compound | A short label on hover or focus |

### Data display

| Component | Folder | Shape | Use for |
| --- | --- | --- | --- |
| [Accordion](references/components/accordion.md) | `accordion` | Compound | Several related sections, each opening one panel |
| [Badge](references/components/badge.md) | `badge` | Single | A pill for a status, count, or label |
| [Card](references/components/card.md) | `card` | Compound | A bordered self-contained item |
| [Chart](references/components/chart.md) | `chart` | Compound | A bar, line, area or pie chart composed from Recharts primitives, themed with the design system |
| [Collapsible](references/components/collapsible.md) | `collapsible` | Compound | One region of secondary content that opens and closes |
| [DataGrid](references/components/data-grid.md) | `data-grid` | Compound | The rows of a `DataTable` as a grid of items, in place of `DataTable.Content`; shares its `Root`, `Filter` and `Pagination` |
| [DataTable](references/components/data-table.md) | `data-table` | Compound | A TanStack Table instance shown as a `Table`: sorting, selection, filtering, paging, resizing and pinning |
| [DescriptionList](references/components/description-list.md) | `description-list` | Compound | Label and value pairs, such as the details of a record or the figures of a legend |
| [Dot](references/components/dot.md) | `dot` | Single | A small status or unread mark, a quarter of the height of a control (`xs` to `lg`) |
| [Item](references/components/item.md) | `item` | Compound | A row for one entity with media, text, and actions |
| [Panel](references/components/panel.md) | `panel` | Compound | A dashboard tile or settings section with a scrolling body |
| [Table](references/components/table.md) | `table` | Compound | Rows of comparable records |

### Feedback

| Component | Folder | Shape | Use for |
| --- | --- | --- | --- |
| [Banner](references/components/banner.md) | `banner` | Compound | A page-level status or alert callout |
| [Empty](references/components/empty.md) | `empty` | Compound | A placeholder for a region with nothing to show |
| [Skeleton](references/components/skeleton.md) | `skeleton` | Single | A loading placeholder for content of a known shape |
| [Spinner](references/components/spinner.md) | `spinner` | Single | A wait of unknown shape or length |
| [Toast](references/components/toast.md) | `toast` | Compound | A brief stacked notification that dismisses itself |

### Chat and AI

| Component | Folder | Shape | Use for |
| --- | --- | --- | --- |
| [Attachment](references/components/attachment.md) | `attachment` | Compound | A file chip with upload and processing states |
| [Bubble](references/components/bubble.md) | `bubble` | Compound | A chat message bubble aligned to the start or end |
| [Trace](references/components/trace.md) | `trace` | Compound | A list of one-line steps with their status |

## Maintenance

Update the matching group table in the same change that adds, renames, or removes a folder in `packages/ds/src/components/`.
