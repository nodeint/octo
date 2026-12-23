# Item

`Item` is a row for one entity, with media, a title and description, and actions.

Source: `packages/ds/src/components/item/Item.tsx`.

## Role

- Use `Item` for a row about one entity, such as a person or a file.
- Use [`Card`](card.md) for a standalone surface, and [`Table`](table.md) to compare several records.
- Use [`List`](list.md) for pressable commands or links, and [`DescriptionList`](description-list.md) for label and
  value pairs.

## Markup

`Item` is a compound component with thirteen parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`Stack`](stack.md) | The row: horizontal, wrapping, bordered outside a group |
| `Media` | [`Media`](media.md) | The mark of the row |
| `Content` | [`Stack`](stack.md) | The text column; takes the free width |
| `Title` | [`Text`](text.md) | A horizontal stack; plain text truncates |
| `Trigger` | `<button>` | The primary action, stretched over the row |
| `Description` | `<p>` | Up to three lines |
| `Meta` | `<p>` | One quiet line, such as a time |
| `Actions` | [`Stack`](stack.md) | Trailing controls, above the trigger |
| `Header` | [`Stack`](stack.md) | A vertical stack |
| `Footer` | [`Stack`](stack.md) | A full-width row under the content, its ends spread apart |
| `Group` | [`Stack`](stack.md) with `role="list"` | One bordered surface of rows |
| `GroupLabel` | [`Text`](text.md) | A quiet label for a group |
| `Separator` | [`Separator`](separator.md) | A line between two rows of a group |

- Each part has `data-item` set to `root`, `media`, `content`, `title`, `trigger`, `description`, `meta`,
  `actions`, `header`, `footer`, `group`, `group-label`, or `separator`.
- `Root` and `GroupLabel` add `data-size`. `Trigger` adds `data-slot="item-trigger"`.
- In a `Group`, a row has no border or corners and has `role="listitem"`. It takes the size of the group unless it
  sets its own `size`.
  A row with `render` keeps the role of its element, so pass `role="listitem"`.
- `Root` takes no click handler. Put a `Trigger` in `Title` so the whole row acts and `Actions` still work.
- To keep an element such as a [`Badge`](badge.md) whole beside a long title, wrap the title text in a `Text` with
  `overflow="truncate"`.
- Give `GroupLabel` an `id`, point the `Group` at it with `aria-labelledby`, and give both the same `size`.

## Examples

A row with media, a trigger, and an action:

```tsx
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { Item } from '@workspace/ds/item';

<Item.Root>
  <Item.Media>
    <Icon name="calendar" />
  </Item.Media>
  <Item.Content>
    <Item.Title>
      <Item.Trigger onClick={openEvent}>Design review</Item.Trigger>
    </Item.Title>
    <Item.Description>Weekly, with the design team.</Item.Description>
    <Item.Meta>Starts in 2 days</Item.Meta>
  </Item.Content>
  <Item.Actions>
    <Button variant="subtle" size="sm" shape="icon" aria-label="More">
      <Icon name="more-horizontal" />
    </Button>
  </Item.Actions>
</Item.Root>
```

A labeled group of rows that act on press:

```tsx
<Item.Group size="sm" aria-labelledby="docs-label">
  <Item.GroupLabel id="docs-label" size="sm">Documentation</Item.GroupLabel>
  <Item.Root>
    <Item.Content>
      <Item.Title>
        <Item.Trigger onClick={openGuide}>Get started</Item.Trigger>
      </Item.Title>
    </Item.Content>
    <Icon name="chevron-right" />
  </Item.Root>
  <Item.Separator />
  <Item.Root>
    <Item.Content>
      <Item.Title>
        <Item.Trigger onClick={openTheming}>Theming</Item.Trigger>
      </Item.Title>
    </Item.Content>
    <Icon name="chevron-right" />
  </Item.Root>
</Item.Group>
```

## API reference

### Item.Root

`Item.Root.Props` is [`Stack`](stack.md) props without `variant`, `orientation`, and `wrap`, plus the prop below.
`render` replaces the element, such as with a link.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `size` | `sm`, `md` | The group size, else `md` | Radius, padding, and gap; wins over the group size |

### Other parts

| Part | Props |
| --- | --- |
| `Item.Group` | `Stack.Props` plus `size`: `sm` or `md` (default) |
| `Item.GroupLabel` | `Stack.Props` plus `size`: `sm` or `md` (default) |
| `Item.Media` | `Media.Props`; `radius` defaults to `adaptive` and `variant` to `secondary` |
| `Item.Content`, `Item.Title`, `Item.Actions`, `Item.Header`, `Item.Footer` | `Stack.Props` |
| `Item.Trigger` | `button` props and `render` |
| `Item.Description`, `Item.Meta` | `p` props |
| `Item.Separator` | [`Separator`](separator.md) props; horizontal |
