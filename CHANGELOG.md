# Changelog

## Unreleased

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
