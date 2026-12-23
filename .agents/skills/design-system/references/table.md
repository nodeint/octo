# Table

`Table` shows rows of comparable records as a semantic `<table>`, inside a frame that scrolls sideways.

Source: `packages/ds/src/components/table/Table.tsx`.

## Role

- Use `Table` to compare several records by the same columns.
- Use [`DataTable`](data-table.md) for sorting, selection, filtering, paging, resizing, or pinning.
- Use [`DescriptionList`](description-list.md) for the label and value pairs of one record.

## Markup

`Table` is a compound component with nine parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Container` | [`Box`](box.md) | A bordered frame with `md` radius; full width, scrolls sideways |
| `Root` | `<table>` | Full width |
| `Header` | `<thead>` | A bottom rule |
| `Body` | `<tbody>` | A rule between rows |
| `Footer` | `<tfoot>` | A secondary fill and a top rule |
| `Row` | `<tr>` | |
| `Head` | `<th>` | Padded, start aligned |
| `Cell` | `<td>` | Padded |
| `Caption` | `<caption>` | Names the table |

- Each part is a `Box` with `data-table` set to `container`, `root`, `header`, `body`, `footer`, `row`, `head`,
  `cell`, or `caption`.
- `Root` does not add the frame: wrap it in `Container`.

## Examples

A list with a total in the footer:

```tsx
import { Table } from '@workspace/ds/table';

<Table.Container>
  <Table.Root>
    <Table.Caption>Recent invoices</Table.Caption>
    <Table.Header>
      <Table.Row>
        <Table.Head>Invoice</Table.Head>
        <Table.Head textAlign="end">Amount</Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      <Table.Row>
        <Table.Cell>INV001</Table.Cell>
        <Table.Cell textAlign="end">$250.00</Table.Cell>
      </Table.Row>
    </Table.Body>
    <Table.Footer>
      <Table.Row>
        <Table.Cell>Total</Table.Cell>
        <Table.Cell textAlign="end">$250.00</Table.Cell>
      </Table.Row>
    </Table.Footer>
  </Table.Root>
</Table.Container>
```

## API reference

Every part takes [`Box`](box.md) props for its element, and the element's own attributes, such as `colSpan` on a
cell.

| Part | Props | Defaults |
| --- | --- | --- |
| `Table.Container` | `Box.Props` | `width="full"`, `bordered`, `radius="md"`, `overflowX="auto"` |
| `Table.Root` | `Box.Props<'table'>` | `width="full"` |
| `Table.Header` | `Box.Props<'thead'>` | `bordered="bottom"` |
| `Table.Body` | `Box.Props<'tbody'>` | `divided="y"` |
| `Table.Footer` | `Box.Props<'tfoot'>` | `variant="secondary"`, `bordered="top"` |
| `Table.Row` | `Box.Props<'tr'>` | None |
| `Table.Head` | `Box.Props<'th'>` | `px="md"`, `py="sm"`, `textAlign="start"` |
| `Table.Cell` | `Box.Props<'td'>` | `px="md"`, `py="sm"` |
| `Table.Caption` | `Box.Props<'caption'>` | None |
