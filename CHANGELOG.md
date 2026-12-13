# Changelog

## Unreleased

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
