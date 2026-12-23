# DescriptionList

`DescriptionList` shows label and value pairs as a `<dl>`, such as the details of a record or the figures of a legend.

Source: `packages/ds/src/components/description-list/DescriptionList.tsx`.

## Role

- Use `DescriptionList` to name the values of one record, or the figures beside a chart.
- Use [`Item`](item.md) for a row about one entity with media, text, and actions.
- Use [`Table`](table.md) to compare several records.

## Markup

`DescriptionList` is a compound component with four parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `<dl>` | A [`Stack`](stack.md), or a [`Grid`](grid.md) when `columns` is set |
| `Item` | [`Box`](box.md) | One pair |
| `Label` | `<dt>` | A [`Text`](text.md) with `emphasis="subtle"` |
| `Value` | `<dd>` | A [`Text`](text.md) with `emphasis="strong"` |

- Each part has `data-description-list` set to `root`, `item`, `label`, or `value`.
- `Root` adds `data-size`, `data-item-orientation`, and, for a divided one-column list, `data-divided`.
- A `horizontal` item puts the value at the end of the label's line. A `vertical` item puts it under the label,
  and the label takes the caption size.
- `Label` and `Value` wrap long content. To truncate a label, wrap its text in a `Text` with `overflow="truncate"`.
- In a horizontal item, the label column keeps at least `--description-list-label-min` (`5rem`) before the value wraps.

## Examples

The details of a record, with a line between pairs:

```tsx
import { DescriptionList } from '@workspace/ds/description-list';

<DescriptionList.Root divided>
  <DescriptionList.Item>
    <DescriptionList.Label>Status</DescriptionList.Label>
    <DescriptionList.Value><Badge tone="success" emphasis="solid-subtle">Active</Badge></DescriptionList.Value>
  </DescriptionList.Item>
</DescriptionList.Root>
```

Key figures in columns that change with the viewport:

```tsx
<DescriptionList.Root orientation="vertical" columns={{ base: 1, md: 2, lg: 3 }}>
  <DescriptionList.Item>
    <DescriptionList.Label>Members</DescriptionList.Label>
    <DescriptionList.Value numeric>12</DescriptionList.Value>
  </DescriptionList.Item>
</DescriptionList.Root>
```

A chart legend with a mark in each label:

```tsx
<DescriptionList.Root size="sm">
  <DescriptionList.Item>
    <DescriptionList.Label emphasis="strong">
      <Dot tone="blue" />
      <Text overflow="truncate" emphasis="subtle">Starter</Text>
    </DescriptionList.Label>
    <DescriptionList.Value numeric>16 · $348/mo</DescriptionList.Value>
  </DescriptionList.Item>
</DescriptionList.Root>
```

## API reference

### DescriptionList.Root

`DescriptionList.Root.Props` is `Stack.Props` without `orientation`, `wrap`, `align`, and `divided`,
plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `size` | `sm`, `md` | `md` | The text size and the space between items |
| `orientation` | `horizontal`, `vertical` | `horizontal` | Where each value sits against its label |
| `divided` | `boolean` | `false` | A line between items; ignored with `columns` |
| `columns` | As [`Grid`](grid.md) `columns` | unset | Equal columns; unset stacks the items in one column |
| `gap` | See [`Box`](box.md) | See below | Space between items |

The default `gap` is `lg` with `columns`, `0` when `divided`, and otherwise `xs` for `sm` and `sm` for `md`.
A divided list spaces its items with their padding.

### Other parts

| Part | Props |
| --- | --- |
| `DescriptionList.Item` | `Box.Props` |
| `DescriptionList.Label` | `Text.Props<'dt'>` |
| `DescriptionList.Value` | `Text.Props<'dd'>`; pass `numeric` for figures |

The value types are exported as `DescriptionList.Size` and `DescriptionList.Orientation`.
