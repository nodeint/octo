# Empty

`Empty` is a dashed frame that centers a message in a region with nothing to show.

Source: `packages/ds/src/components/empty/Empty.tsx`.

## Role

- Use `Empty` for a list, table, or page with no records, no results, or no access yet, with the next step beside it.
- Use [`Banner`](banner.md) for a status about a region that has content.
- Use [`Skeleton`](skeleton.md) or [`Spinner`](spinner.md) while the content loads.

## Markup

`Empty` is a compound component with six parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`Stack`](stack.md) | The dashed frame, with centered children |
| `Header` | [`Stack`](stack.md) | The media, title, and description in a centered column |
| `Media` | [`Media`](media.md) | The leading tile |
| `Title` | [`Text`](text.md) | The `title-sm` role, centered |
| `Description` | [`Text`](text.md) | The `description` role, centered |
| `Content` | `<div>` | A [`Stack`](stack.md)-styled column for the actions |

- Each part has `data-empty` set to `root`, `header`, `media`, `title`, `description`, or `content`.
- `Root` is large (`width="lg"`, `p="xl"`) and sets `data-stack-size="lg"`. It has a dashed border, a `lg` radius,
  and an `md` gap unless you pass other values.
- `Header` has no gap, so the media, title, and description sit close together.
- `Content` is a plain `div` that takes the `Stack` recipe through `data-stack` attributes, so it takes `div` props
  and not `Stack` props.

## Examples

A list with no results and an action:

```tsx
import { Empty } from '@workspace/ds/empty';

<Empty.Root>
  <Empty.Header>
    <Empty.Media><Icon name="inbox" /></Empty.Media>
    <Empty.Title>No messages</Empty.Title>
    <Empty.Description>New messages appear here.</Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <Button>Compose</Button>
  </Empty.Content>
</Empty.Root>
```

An empty state inside a container that already has a border:

```tsx
<Empty.Root bordered={false} radius="0">
  <Empty.Header>
    <Empty.Title>Nothing to review</Empty.Title>
  </Empty.Header>
</Empty.Root>
```

## API reference

### Empty.Root

`Empty.Root.Props` is `Stack.Props`. Only the defaults below differ from `Stack`.

| Prop | Default | Notes |
| --- | --- | --- |
| `p` | `xl` | Padding |
| `align` | `center` | The cross axis |
| `width` | `lg` | The surface width |
| `bordered` | `true` | Pass `false` to drop the frame |
| `borderType` | `dashed` | |
| `radius` | `lg` | `0` squares the corners |
| `gap` | `md` | Space between the header and the content |

### Other parts

| Part | Props |
| --- | --- |
| `Empty.Header` | `Stack.Props` |
| `Empty.Media` | `Media.Props` |
| `Empty.Title` | `Text.Props` |
| `Empty.Description` | `Text.Props` |
| `Empty.Content` | `div` props |
