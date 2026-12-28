# Card

`Card` is a bordered surface for one self-contained item, with a header, media, content, and a footer.

Source: `packages/ds/src/components/card/Card.tsx`.

## Role

- Use `Card` for a self-contained item, often one of several in a [`Grid`](grid.md).
- Use [`Panel`](panel.md) for a dashboard tile or a section with a scrolling body.
- Use [`Item`](item.md) for a row about one entity.

## Markup

`Card` is a compound component with eleven parts. Each part is a [`Panel`](panel.md) part.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`Panel.Root`](panel.md) | With `transition`, `figureBleed`, and `revealScope` on |
| `Header` | [`Panel.Header`](panel.md) | The strip at the top |
| `HeaderMedia` | [`Panel.HeaderMedia`](panel.md) | A mark beside or above the title |
| `HeaderContent` | [`Panel.HeaderContent`](panel.md) | Holds the title and description |
| `HeaderAction` | [`Panel.HeaderAction`](panel.md) | The actions at the end of the header |
| `Title` | [`Panel.HeaderTitle`](panel.md) | The title |
| `Description` | [`Panel.HeaderDescription`](panel.md) | The description |
| `Media` | [`Panel.Figure`](panel.md) | An image or other figure that reaches the card edges |
| `MediaAction` | [`Panel.FigureAction`](panel.md) | An action on the top end corner of the media |
| `Content` | [`Panel.Body`](panel.md) | The body |
| `Footer` | [`Panel.Footer`](panel.md) | A band of actions, with a rule and a fill |

- Each part has `data-card` set to `root`, `header`, `header-media`, `header-content`, `header-action`, `title`,
  `description`, `media`, `media-action`, `content`, or `footer`, plus the `data-panel` of its [`Panel`](panel.md) part.
- Put `MediaAction` inside `Media`.
- A `MediaAction` with `data-reveal="hover-keep-pressed"` shows while the card is hovered or focused inside.
  A child with `aria-pressed="true"` stays visible.

## Examples

A card with a header action, content, and a footer:

```tsx
import { Button } from '@workspace/ds/button';
import { Card } from '@workspace/ds/card';
import { Text } from '@workspace/ds/text';

<Card.Root>
  <Card.Header>
    <Card.HeaderContent>
      <Card.Title>Delete project</Card.Title>
      <Card.Description>This action cannot be undone.</Card.Description>
    </Card.HeaderContent>
    <Card.HeaderAction>
      <Button variant="outline" size="sm">Export</Button>
    </Card.HeaderAction>
  </Card.Header>
  <Card.Content>
    <Text>All deployments will be removed.</Text>
  </Card.Content>
  <Card.Footer justify="flex-end">
    <Button variant="destructive">Delete</Button>
  </Card.Footer>
</Card.Root>
```

Media on top, with an action that shows on hover:

```tsx
<Card.Root size="sm">
  <Card.Media>
    <Media size="fill" ratio="16:9">
      <Icon name="calendar" />
    </Media>
    <Card.MediaAction data-reveal="hover-keep-pressed">
      <Toggle aria-label="Favorite">
        <Icon name="check" />
      </Toggle>
    </Card.MediaAction>
  </Card.Media>
  <Card.Header>
    <Card.HeaderContent>
      <Card.Title>Design systems meetup</Card.Title>
    </Card.HeaderContent>
  </Card.Header>
</Card.Root>
```

`Media`, `Icon`, and `Toggle` come from [`Media`](media.md), [`Icon`](icon.md), and [`Toggle`](toggle.md).

## API reference

### Card.Root

`Card.Root.Props` is [`Panel.Root.Props`](panel.md) without `size`, `transition`, `figureBleed`, and `revealScope`, plus
the
prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `size` | `md`, `sm` | `md` | Inset, radius, and header type step |

### Other parts

Each `Card.X.Props` is the props of its [`Panel`](panel.md) part:

| Part | Props |
| --- | --- |
| `Card.Header` | `bordered` and `filled` turn the header into a band |
| `Card.HeaderMedia` | [`Media`](media.md) props plus `placement` |
| `Card.Media` | `div` props plus `placement` |
| `Card.Footer` | `bordered` and `filled` default to `true` |

The size type is exported as `Card.Size`.
