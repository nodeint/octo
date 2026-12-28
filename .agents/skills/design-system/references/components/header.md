# Header

`Header` is the strip of media, content, and actions at the top of a section or card.

Source: `packages/ds/src/components/header/Header.tsx`.

## Role

- Use `Header` for a title and description with optional media and actions, above a card, panel, or section.
- Use `AppShell.Header` for the top bar of a page: see [`AppShell`](app-shell.md).
- Use [`Card`](card.md) or [`Panel`](panel.md) when you also need a body and a footer.

## Markup

`Header` is a compound component with seven parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`Stack`](stack.md) | A horizontal, wrapping row; hands its `size` to `Title` and `Description` |
| `Media` | [`Media`](media.md) | The leading tile; it never shrinks |
| `Icon` | `<div>` | A bare glyph, centered on the first line of the title |
| `Content` | [`Stack`](stack.md) | The text column; takes the free space, with no gap |
| `Action` | [`Stack`](stack.md) | A horizontal group at the start of the cross axis; it never shrinks |
| `Title` | `<div>` | A [`Text`](text.md) |
| `Description` | `<div>` | A [`Text`](text.md) with `emphasis="subtle"` |

- Each part has `data-header` set to `root`, `media`, `icon`, `content`, `action`, `title`, or `description`.
- `Root` adds `data-header-size` for `sm` and `lg`; `md` sets none.
- `Media` adds `data-header-media-placement="top"` for `placement="top"`.
- The size sets the type roles and the line clamp of the description:

| Size | Title role | Description role | Description clamp |
| --- | --- | --- | --- |
| `lg` | `title-md` | `body-lg` | 2 lines |
| `md` | `title-sm` | `description` | 2 lines |
| `sm` | `label` | `description` | 3 lines |

- Outside a `Header.Root`, `Title` uses the `label` role and `Description` uses `description` with no clamp.
- A `Media` with `size="fill"` takes its own line.

## Examples

A header with media, text, and an action:

```tsx
import { Header } from '@workspace/ds/header';

<Header.Root>
  <Header.Media size="lg">A</Header.Media>
  <Header.Content>
    <Header.Title>Title</Header.Title>
    <Header.Description>Description</Header.Description>
  </Header.Content>
  <Header.Action><Button>Edit</Button></Header.Action>
</Header.Root>
```

A compact header with a glyph beside the title:

```tsx
<Header.Root size="sm" gap="xs">
  <Header.Icon><Icon name="settings" /></Header.Icon>
  <Header.Content>
    <Header.Title>Settings</Header.Title>
    <Header.Description>Manage your account</Header.Description>
  </Header.Content>
</Header.Root>
```

Media on its own line above the text:

```tsx
<Header.Root>
  <Header.Media placement="top" size="fill">...</Header.Media>
  <Header.Content>...</Header.Content>
</Header.Root>
```

## API reference

### Header.Root

`Header.Root.Props` is `Box.Props` plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `size` | `lg`, `md`, `sm` | `md` | The type set of the title and description |
| `gap` | See [`Box`](box.md) | `sm` | Space between the children |

### Header.Media

`Header.Media.Props` is `Media.Props` plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `placement` | `start`, `top` | `start` | `start` sits beside the content; `top` takes its own line above it |

### Other parts

| Part | Props |
| --- | --- |
| `Header.Icon` | `div` props |
| `Header.Content` | `Stack.Props` |
| `Header.Action` | `Stack.Props` |
| `Header.Title` | `div` props and `render`, which defaults to `<div />` |
| `Header.Description` | `div` props and `render`, which defaults to `<div />` |

The value types are exported as `Header.Size` and `Header.MediaPlacement`.
