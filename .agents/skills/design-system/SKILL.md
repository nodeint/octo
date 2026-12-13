---
name: design-system
description: How to build UI with the `@workspace/ds` design system and which components it has. Use when choosing or composing a component, or checking whether one already exists.
---

# Design system

Pick an existing `@workspace/ds` component before writing markup or styles for one.
Package rules, such as colors and styling hooks, live in [`packages/ds/README.md`](../../../packages/ds/README.md).

## Steps

1. Find the component in the table below.
2. Read its source in `packages/ds/src/components/<folder>/` for parts, props, and states.
3. Read `apps/storybook-ds/src/stories/<Component>.stories.tsx` for usage. `Label` has no story file.

## Imports

Import from `@workspace/ds/<folder>`, or from the `@workspace/ds` root.

```tsx
import { Button } from '@workspace/ds/button';
import { Dialog } from '@workspace/ds/dialog'; // compound: <Dialog.Root>, <Dialog.Trigger>, ...
```

In the **Shape** column, `Single` is one component and `Compound` is a namespace of parts (`X.Root`, ...).

## Components

| Component | Folder | Shape | Use for |
| --- | --- | --- | --- |
| Accordion | `accordion` | Compound | Several related sections, each opening one panel |
| Action | `action` | Compound | A custom row or card that acts as a control |
| AlertDialog | `alert-dialog` | Compound | A modal that asks for a decision and ignores outside presses |
| AppShell | `app-shell` | Compound | A page frame: header above sidebars and a main area |
| Attachment | `attachment` | Compound | A file chip with upload and processing states |
| Avatar | `avatar` | Compound | A round picture of a person or entity, with fallback initials |
| Badge | `badge` | Single | A pill for a status, count, or label |
| Banner | `banner` | Compound | A page-level status or alert callout |
| Box | `box` | Single | The base surface and spacing primitive |
| Breadcrumb | `breadcrumb` | Compound | The path to the current page |
| Bubble | `bubble` | Compound | A chat message bubble aligned to the start or end |
| Button | `button` | Single | A command |
| ButtonGroup | `button-group` | Compound | Related actions joined edge to edge |
| Calendar | `calendar` | Compound | A grid of days to pick one date or a span of dates |
| Card | `card` | Compound | A bordered self-contained item |
| Checkbox | `checkbox` | Compound | A checked, unchecked, or indeterminate choice |
| Collapsible | `collapsible` | Compound | One region of secondary content that opens and closes |
| Combobox | `combobox` | Compound | A single choice from a searchable list |
| ContextMenu | `context-menu` | Compound | A menu that opens on right click or long press |
| DataTable | `data-table` | Compound | A `Table` driven by a TanStack Table instance: sorting, selection, filtering, paging |
| DatePicker | `date-picker` | Compound | A typed date field with a calendar popup, for one date or a span of dates |
| Dialog | `dialog` | Compound | A centered modal for content or a form |
| Drawer | `drawer` | Compound | A panel that slides in from a screen edge |
| DropdownMenu | `dropdown-menu` | Compound | A menu of actions that opens from a button |
| Empty | `empty` | Compound | A placeholder for a region with nothing to show |
| Field | `field` | Compound | A form control with its label, description, and error |
| Flex | `flex` | Compound | Full control of direction, alignment, justification, and wrapping |
| Float | `float` | Single | An element anchored to an edge or corner of a container |
| Grid | `grid` | Single | Equal columns for cards or tiles |
| Header | `header` | Compound | A title and description with optional media and actions |
| Icon | `icon` | Single | A glyph from the closed icon catalog |
| Input | `input` | Single | A single-line text field |
| InputGroup | `input-group` | Compound | A field with icon, text, or button addons |
| Item | `item` | Compound | A row for one entity with media, text, and actions |
| Kbd | `kbd` | Compound | A key or shortcut cap |
| Label | `label` | Single | A label for a control that is not part of a form |
| LinkButton | `link-button` | Single | Navigation with quiet button paint |
| List | `list` | Compound | A short list of pressable commands or links outside a menu |
| Media | `media` | Single | A small square or ratio-shaped icon or image |
| Pagination | `pagination` | Compound | A bar with the shown range, a page size choice, and first, previous, next and last page controls |
| Panel | `panel` | Compound | A dashboard tile or settings section with a scrolling body |
| Popover | `popover` | Compound | Interactive floating content anchored to a trigger |
| RadioGroup | `radio-group` | Compound | One choice among a few visible options |
| Resizer | `resizer` | Single | A drag and keyboard handle on an edge of a resizable element |
| ScrollArea | `scroll-area` | Compound | A scrollable region with an overlay scrollbar |
| Scrollable | `scrollable` | Compound | An overflowing strip or list with faded ends and arrows |
| Select | `select` | Compound | A single choice from a known list |
| SensitiveInput | `sensitive-input` | Compound | A password or API key field with show/hide and copy |
| Separator | `separator` | Single | A divider line between groups |
| Sidebar | `sidebar` | Compound | A navigation or tools column beside the main area |
| Skeleton | `skeleton` | Single | A loading placeholder for content of a known shape |
| Slider | `slider` | Compound | An approximate number picked from a range |
| Spinner | `spinner` | Single | A wait of unknown shape or length |
| Stack | `stack` | Single | A row or column of children with one gap |
| Switch | `switch` | Compound | An on or off setting in a form |
| Table | `table` | Compound | Rows of comparable records |
| Tabs | `tabs` | Compound | Switching between peer views |
| Text | `text` | Single | A run of text that follows the type roles |
| TextButton | `text-button` | Single | A quiet command |
| TextHighlight | `text-highlight` | Compound | Marking the parts of text that match a search query |
| Textarea | `textarea` | Single | A multi-line text field |
| Toast | `toast` | Compound | A brief stacked notification that dismisses itself |
| Toggle | `toggle` | Single | A two-state button |
| ToggleGroup | `toggle-group` | Single | Toggles that share a value |
| Toolbar | `toolbar` | Compound | A horizontal strip of buttons, toggles, and inputs |
| Tooltip | `tooltip` | Compound | A short label on hover or focus |
| Trace | `trace` | Compound | A list of one-line steps with their status |
| Tree | `tree` | Compound | Folders and files, or nested navigation |

## Maintenance

Update the table in the same change that adds, renames, or removes a folder in `packages/ds/src/components/`.
