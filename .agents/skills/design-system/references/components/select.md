# Select

`Select` is a single choice, or several, from a known list in a popup.

Source: `packages/ds/src/components/select/Select.tsx`.

## Role

- Use `Select` for a choice from a list that is known and short enough to scan.
- Use [`Combobox`](combobox.md) when the list needs search.
- Use [`RadioGroup`](radio-group.md) for two to five options that should stay visible.
- Use [`DropdownMenu`](dropdown-menu.md) for commands, not for a value.
- Wrap it in [`Field`](field.md) and give the trigger an `id` that `Field.Label` points to, or an `aria-label`.

## Markup

`Select` is a compound component with seventeen parts, built on the Base UI select. Assemble `Root`, a `Trigger`
with a `Value` and an `Icon`, and a `Portal` that holds a `Positioner`, a `Popup`, a `Content`, and a `List` of
`Item` parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | No element | Holds the value, the open state, and the `size` |
| `Trigger` | `<button>` | The bordered field that opens the popup |
| `Value` | `<span>` | The chosen label, or the `placeholder` |
| `Icon` | [`Icon`](icon.md) | A chevron unless `render` replaces it |
| `Portal` | Portal | Moves the popup to the document body |
| `Positioner` | `<div>` | Places the popup below the trigger |
| `Popup` | `<div>` | The surface; takes the size of the root |
| `Content` | [`List.PopupContent`](list.md) | Holds the scroll arrows and the list |
| `List` | [`List.Root`](list.md) | The scrolling list |
| `Group` | [`List.Group`](list.md) | A set of items |
| `GroupLabel` | [`List.GroupHeader`](list.md) | The title of a group; compose a `List.GroupLabel` inside |
| `Item` | [`List.Item`](list.md) | One option |
| `ItemText` | [`List.ItemTitle`](list.md) | The label that the trigger shows once the item is chosen |
| `ItemIndicator` | [`Icon`](icon.md) | A check that shows only on the chosen item |
| `Separator` | [`Separator`](separator.md) | A line between groups |
| `ScrollUpArrow` | Base UI arrow | Shows while the list can scroll up |
| `ScrollDownArrow` | Base UI arrow | Shows while the list can scroll down |

- Each part has `data-select` set to its name in kebab case, such as `trigger`, `item-text`, or `scroll-up-arrow`.
  `Root` renders no element and sets none.
- `Trigger` is a `Control.Field` (`data-control="field"`) with `data-control-size` from its `size` or the root's, and
  `data-field-width`. `Popup` sets `data-control-size` from the root, so the popup lines up with the trigger.
- The scroll arrows also set `data-scroll="button"` and `data-edge` (`top` or `bottom`).
- `Positioner` and `Popup` also set `data-popup`. `Positioner` sets `data-align-trigger`.
- `Item` has no layout of its own: put a [`List.ItemContent`](list.md) with a `Select.ItemText` in it, and a
  [`List.ItemAddon`](list.md) with `align="end"` that holds the `ItemIndicator`.
- `Content` fills the popup and clips it, so the list scrolls between the two arrows.
- By default the popup opens below the trigger. With `alignItemWithTrigger` the chosen item sits over the trigger's
  value, and the popup overhangs the trigger.
- Pass `items` to `Root` so `Value` can show the label of the chosen value before the popup has opened.

## Examples

A select with a group:

```tsx
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { Select } from '@workspace/ds/select';

const FRUITS = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
];

<Select.Root items={FRUITS} defaultValue="banana">
  <Select.Trigger width="md" aria-label="Fruit">
    <Select.Value placeholder="Select a fruit" />
    <Select.Icon />
  </Select.Trigger>
  <Select.Portal>
    <Select.Positioner>
      <Select.Popup>
        <Select.Content>
          <Select.ScrollUpArrow><Icon name="chevron-up" /></Select.ScrollUpArrow>
          <Select.List>
            <Select.Group>
              <Select.GroupLabel><List.GroupLabel>Fruits</List.GroupLabel></Select.GroupLabel>
              {FRUITS.map((fruit) => (
                <Select.Item key={fruit.value} value={fruit.value}>
                  <List.ItemContent>
                    <Select.ItemText>{fruit.label}</Select.ItemText>
                  </List.ItemContent>
                  <List.ItemAddon align="end"><Select.ItemIndicator /></List.ItemAddon>
                </Select.Item>
              ))}
            </Select.Group>
          </Select.List>
          <Select.ScrollDownArrow><Icon name="chevron-down" /></Select.ScrollDownArrow>
        </Select.Content>
      </Select.Popup>
    </Select.Positioner>
  </Select.Portal>
</Select.Root>
```

A small select in a field. The popup keeps the size of the root:

```tsx
<Field.Root>
  <Field.Label htmlFor="fruit">Fruit</Field.Label>
  <Select.Root items={FRUITS} size="sm">
    <Select.Trigger id="fruit" width="full">
      <Select.Value placeholder="Select a fruit" />
      <Select.Icon />
    </Select.Trigger>
    ...
  </Select.Root>
</Field.Root>
```

A select in a right-to-left page. `dir` on `Root` sets the direction Base UI uses to align the chosen item. It reaches
no element, so `Trigger` and `Popup` take `dir` too, which sets the direction of the trigger and the portaled popup:

```tsx
<Select.Root items={FRUITS} dir="rtl">
  <Select.Trigger dir="rtl">
    <Select.Value />
    <Select.Icon />
  </Select.Trigger>
  <Select.Portal>
    <Select.Positioner>
      <Select.Popup dir="rtl">...</Select.Popup>
    </Select.Positioner>
  </Select.Portal>
</Select.Root>
```

## API reference

### Select.Root

`Select.Root.Props<Value, Multiple>` is the Base UI select root props, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | The size of the trigger and the popup |
| `dir` | `ltr`, `rtl` | unset | The reading direction; wraps the root in a direction provider. Set it on `Trigger` and `Popup` too |
| `items` | list of `{ label, value }` or groups, or a record of value to label | unset | Lets `Value` show a label before the popup opens |
| `value`, `defaultValue` | any | unset | Controlled and uncontrolled value; pair `value` with `onValueChange` |
| `multiple` | `boolean` | `false` | Picks several values |
| `disabled`, `readOnly`, `required` | `boolean` | `false` | Base UI state props |

### Select.Trigger

`Select.Trigger.Props` is the Base UI select trigger props, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `size` | `xs`, `sm`, `md`, `lg` | the root's `size` | Overrides the root for the trigger only |
| `width` | `hug`, `xs` to `5xl`, `full`, `screen` | `hug` | `hug` fits the label; `full` fills the parent |

### Select.Positioner

`Select.Positioner.Props` is the Base UI select positioner props, with these defaults.

| Prop | Default |
| --- | --- |
| `side` | `bottom` |
| `sideOffset` | `4` |
| `align` | `start` |
| `alignOffset` | `0` |
| `alignItemWithTrigger` | `false` |

### Select.Content

`Select.Content.Props` is [`List.PopupContent.Props`](list.md). `width` defaults to `anchor`.

### Other parts

| Part | Props |
| --- | --- |
| `Select.Value`, `Select.Portal`, `Select.Popup` | Base UI props of the part; `Value` takes `placeholder` |
| `Select.Icon` | Base UI icon props; `render` defaults to a `chevron-down` icon |
| `Select.List`, `Select.Group`, `Select.GroupLabel`, `Select.Item`, `Select.ItemText` | Base UI props of the part; `render` defaults to the list part in the table above |
| `Select.ItemIndicator` | Base UI props; `render` defaults to a `check` icon |
| `Select.Separator` | Base UI props; `render` defaults to a `Separator` |
| `Select.ScrollUpArrow`, `Select.ScrollDownArrow` | Base UI props; put an icon inside |

The types are `Select.Root.Props` and one `Props` for each part. `Select.TriggerSize` is the `size` type.
