# Combobox

`Combobox` is a text field that filters a list and picks from it.

Source: `packages/ds/src/components/combobox/Combobox.tsx`.

## Role

- Use `Combobox` when the list is long enough to need search, or when the reader may pick several values as chips.
- Use [`Select`](select.md) for a short list that needs no search.
- Use [`Popover`](popover.md) for floating content that is not a list of values.
- Wrap it in [`Field`](field.md) and name the input with `Field.Label` or `aria-label`.

## Markup

`Combobox` is a compound component with twenty-five parts, built on the Base UI combobox and shown in three forms.

- A search field: `Root`, an `InputGroup` with an `Input` and addons, and a popup.
- A button field: `Root`, a `Trigger` with a `Value` and an `Icon`, and a popup whose `Content` starts with a
  `ghost` `InputGroup` that holds an `Input`.
- Chips for several values: `Root` with `multiple`, a `Chips` row of `Chip` parts and a `ChipsInput`, and a popup.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | No element | Holds the value, the open state, and the typed text |
| `InputGroup` | [`InputGroup.Root`](input-group.md) | The box of the input and its addons; the popup lines up with it |
| `Input` | [`Input`](input.md) | The search input |
| `InputTrigger` | [`InputGroup.Button`](input-group.md) | The icon button that opens the popup |
| `Clear` | [`InputGroup.Button`](input-group.md) | Clears the value; hides `InputTrigger` beside it |
| `Trigger` | [`Action`](action.md) as a `<button>` | A bordered field that opens the popup |
| `Value` | No element | The chosen value, or a `placeholder` |
| `Icon` | [`Icon`](icon.md) | A small chevron unless `render` replaces it |
| `Chips` | [`InputGroup.Root`](input-group.md) | The row of chips and their input |
| `Chip` | Base UI chip | One picked value |
| `ChipRemove` | [`Button`](button.md) | Removes a chip |
| `ChipsInput` | `<input>` | A bare input in the chips row |
| `Portal` | Portal | Moves the popup to the document body |
| `Positioner` | `<div>` | Places the popup below its anchor |
| `Popup` | `<div>` | The surface |
| `Content` | [`List.PopupContent`](list.md) | Holds the list and the empty state |
| `List` | [`List.Root`](list.md) | The scrolling list |
| `Item` | [`List.Item`](list.md) | One option |
| `ItemText` | `<span>` | The label of an item |
| `ItemIndicator` | [`Icon`](icon.md) | A check that shows only on a picked item |
| `Group` | [`List.Group`](list.md) | A set of items |
| `GroupLabel` | [`List.GroupHeader`](list.md) | The title of a group; compose a `List.GroupLabel` inside |
| `Collection` | No element | Renders the items of one group |
| `Empty` | Base UI empty | Shows only while no item matches |
| `Separator` | [`Separator`](separator.md) | A line between groups |

The hooks `useAnchor` and `useQuery` complete the API.

- Each part with an element has `data-combobox` set to its name in kebab case, such as `input-group`, `chips-input`,
  or `item-indicator`. `Root`, `Value`, and `Collection` set none.
- `InputTrigger` also sets `data-combobox-pressed-reset`, which removes the pressed fill of its button.
- `Positioner` and `Popup` also set `data-popup`. `Popup` sets `data-field-size="md"`, so the popup is always the
  medium size. `Positioner` sets `data-chips` when it has an `anchor`.
- `Item` has no layout of its own: put a [`List.ItemContent`](list.md) in it, and a
  [`List.ItemAddon`](list.md) with `align="end"` that holds the `ItemIndicator`.
- `Content` clips the popup, so the list scrolls. Its `width` defaults to `anchor`, the width of the field.
- For chips, call `Combobox.useAnchor()`, pass the ref to `Chips`, and pass it as `anchor` to `Positioner`
  so the popup opens under the row.
- `Combobox.useQuery()` returns the text in the input of the nearest `Root`, controlled or not. Use it to mark the
  match with [`TextHighlight`](text-highlight.md) inside an item.
- `InputGroup` ignores presses while its own `disabled` is set, because Base UI reads `disabled` from the root only.
  Also disable the `Input` and the buttons in it.

## Examples

A search field with a button that opens the list:

```tsx
import { Combobox } from '@workspace/ds/combobox';
import { InputGroup } from '@workspace/ds/input-group';
import { List } from '@workspace/ds/list';

const FRAMEWORKS = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro'];

<Combobox.Root items={FRAMEWORKS}>
  <Combobox.InputGroup width="md">
    <Combobox.Input placeholder="Select a framework" aria-label="Framework" />
    <InputGroup.Addon align="inline-end">
      <Combobox.InputTrigger><Combobox.Icon /></Combobox.InputTrigger>
      <Combobox.Clear><Icon name="x" /></Combobox.Clear>
    </InputGroup.Addon>
  </Combobox.InputGroup>
  <Combobox.Portal>
    <Combobox.Positioner>
      <Combobox.Popup>
        <Combobox.Content>
          <Combobox.Empty>No items found.</Combobox.Empty>
          <Combobox.List>
            {(item: string) => (
              <Combobox.Item key={item} value={item}>
                <List.ItemContent>{item}</List.ItemContent>
                <List.ItemAddon align="end"><Combobox.ItemIndicator /></List.ItemAddon>
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Popup>
    </Combobox.Positioner>
  </Combobox.Portal>
</Combobox.Root>
```

Several values as chips, with the popup under the row:

```tsx
const anchor = Combobox.useAnchor();

<Combobox.Root items={FRAMEWORKS} multiple>
  <Combobox.Chips ref={anchor} width="md">
    <Combobox.Value>
      {(values: string[]) => (
        <>
          {values.map((value) => (
            <Combobox.Chip key={value}>
              {value}
              <Combobox.ChipRemove><Icon name="x" /></Combobox.ChipRemove>
            </Combobox.Chip>
          ))}
          <Combobox.ChipsInput aria-label="Frameworks" />
        </>
      )}
    </Combobox.Value>
  </Combobox.Chips>
  <Combobox.Portal>
    <Combobox.Positioner anchor={anchor}>...</Combobox.Positioner>
  </Combobox.Portal>
</Combobox.Root>
```

Mark the typed text inside an item:

```tsx
function MatchedText({ text }: { text: string }): React.JSX.Element {
  const query = Combobox.useQuery();

  return (
    <TextHighlight.Root>
      {TextHighlight.split(text, query).map((segment, index) => (
        segment.highlighted
          ? <TextHighlight.Mark key={index}>{segment.text}</TextHighlight.Mark>
          : <React.Fragment key={index}>{segment.text}</React.Fragment>
      ))}
    </TextHighlight.Root>
  );
}
```

## API reference

### Combobox.Root

`Combobox.Root.Props<Value, Multiple, Item>` is the Base UI combobox root props. `Root` also tracks the input value,
controlled or not, for `useQuery`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `items` | list of values, objects, or groups | unset | The options to filter and pick from |
| `value`, `defaultValue` | any | unset | Controlled and uncontrolled value; pair `value` with `onValueChange` |
| `inputValue`, `defaultInputValue` | Native input `value` and `defaultValue` types | unset | The typed text; `onInputValueChange` runs first |
| `multiple` | `boolean` | `false` | Picks several values |
| `autoHighlight` | `boolean` | `false` | Highlights the first match while typing |
| `disabled` | `boolean` | `false` | Blocks the whole combobox |

### Combobox.InputGroup

`Combobox.InputGroup.Props` is the Base UI input group props, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `outline`, `ghost`, `field` | `field` | The paint of the group; `field` looks like an `Input` |
| `width` | `hug`, `xs` to `5xl`, `full`, `screen` | unset | Unset fills the parent |
| `disabled` | `boolean` | `false` | Keeps a press on the group from opening the popup |

### Combobox.Trigger

`Combobox.Trigger.Props` is the Base UI combobox trigger props, plus the props below. With `render`, the field is
yours and `size`, `shape`, and the paint props do not apply.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | As `Button.Size` |
| `shape` | `default`, `icon` | `default` | As `Button.Shape` |
| `variant` | A `Button` variant | `outline` | Used when `tone` is unset |
| `tone`, `emphasis` | As [`Button`](button.md) | unset | Replace `variant` when `tone` is set |
| `type` | `button`, `submit`, `reset` | `button` | Set only when `render` is unset |

### Combobox.Chips

`Combobox.Chips.Props` is the Base UI chips props with a `ref`, plus `width` (`hug`, `xs` to `5xl`, `full`,
`screen`; unset fills the parent).

### Combobox.Positioner

`Combobox.Positioner.Props` is the Base UI combobox positioner props, with these defaults.

| Prop | Default |
| --- | --- |
| `side` | `bottom` |
| `sideOffset` | `4` |
| `align` | `start` |
| `alignOffset` | `0` |
| `anchor` | unset |

### Combobox.Content

`Combobox.Content.Props` is [`List.PopupContent.Props`](list.md). `width` defaults to `anchor`.

### Other parts

| Part | Props |
| --- | --- |
| `Combobox.Value`, `Combobox.Collection`, `Combobox.Portal`, `Combobox.Popup`, `Combobox.Chip`, `Combobox.ChipsInput`, `Combobox.Empty` | Base UI props of the part |
| `Combobox.Input` | Base UI input props; `render` defaults to an `Input` |
| `Combobox.InputTrigger` | Base UI trigger props; `render` defaults to a ghost icon `InputGroup.Button` |
| `Combobox.Clear` | Base UI clear props; `render` defaults to a subtle icon `InputGroup.Button` |
| `Combobox.ChipRemove` | Base UI props; `render` defaults to a subtle icon `Button` |
| `Combobox.Icon` | Base UI icon props; `render` defaults to a small `chevron-down` icon |
| `Combobox.List`, `Combobox.Item`, `Combobox.Group`, `Combobox.GroupLabel` | Base UI props; `render` defaults to the list part in the table above |
| `Combobox.ItemText` | Native `<span>` props |
| `Combobox.ItemIndicator` | Base UI props; `render` defaults to a `check` icon |
| `Combobox.Separator` | Base UI props; `render` defaults to a `Separator` |

`Combobox.useAnchor()` returns a ref for the chips row. `Combobox.useQuery()` returns the typed text.
The types are `Combobox.Root.Props` and one `Props` for each part.
