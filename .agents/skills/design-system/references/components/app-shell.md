# AppShell

`AppShell` is a page frame that fills the viewport: an optional header and sidebars around a main area that scrolls on
its own.

Source: `packages/ds/src/components/app-shell/AppShell.tsx`.

## Role

- Use `AppShell` for the frame of a whole page, such as an admin layout, a settings page, or a sign-in page.
- Every part is optional. Use `Main` alone for a page with no header or sidebar.
- Use [`Sidebar`](sidebar.md) for the columns beside the main area. `AppShell` places nothing itself, so a sidebar
  works the same in any other layout.
- Use [`Flex`](flex.md) or [`Stack`](stack.md) for a layout inside a page.

## Markup

`AppShell` is a compound component with five parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`Flex`](flex.md) | A full-width column that clips its overflow |
| `Header` | `<header>` | A [`Flex`](flex.md) bar with a rule under it |
| `Body` | [`Flex`](flex.md) | The row that holds sidebars and `Main`; takes the free height |
| `Page` | [`Flex`](flex.md) | A column that holds its own `Header` above `Main`; takes the free width of the body |
| `Main` | `<main>` | A [`ScrollArea`](scroll-area.md) with its own viewport, scrollbar, and corner |

- Each part has `data-app-shell` set to `root`, `header`, `body`, `page`, or `main`. Inside `Main`, the viewport has
  `data-app-shell="viewport"` and the content wrapper has `data-app-shell="content"`.
- `Main` also sets `data-scroll` to `auto` or `none`.
- `Root` is as tall as the viewport, or as tall as its parent with `fit="parent"`.
- The page scrolls inside `Main`, not in the window. A router's scroll restoration cannot reach it: read and set
  `scrollTop` on the element that `viewportRef` gives.
- While an [`Affix`](affix.md) is pinned to the top, `Main` keeps a control that receives focus out from under it.
- A page holds one `main` landmark. For a second `Main`, such as a nested frame, pass another element with `render`.
- Put `Header` inside a `Page` to run the sidebar the full height of the body. Put it directly in `Root` to run the
  header across the sidebars.

## Examples

A header above a sidebar and a scrolling main area:

```tsx
import { AppShell } from '@workspace/ds/app-shell';

<Sidebar.Provider>
  <AppShell.Root>
    <AppShell.Header>
      <Sidebar.Trigger><Icon name="panel-left" /></Sidebar.Trigger>
      <Text variant="label">Dashboard</Text>
    </AppShell.Header>
    <AppShell.Body>
      <Sidebar.Root>...</Sidebar.Root>
      <AppShell.Main>...</AppShell.Main>
    </AppShell.Body>
  </AppShell.Root>
</Sidebar.Provider>
```

A header beside the sidebar, so the sidebar runs the full height:

```tsx
<AppShell.Root>
  <AppShell.Body>
    <Sidebar.Root>...</Sidebar.Root>
    <AppShell.Page>
      <AppShell.Header>...</AppShell.Header>
      <AppShell.Main>...</AppShell.Main>
    </AppShell.Page>
  </AppShell.Body>
</AppShell.Root>
```

A sign-in page with one block in the middle:

```tsx
<AppShell.Root emphasis="surface-secondary">
  <AppShell.Main align="center" padding="lg" gap="xl">
    <Text variant="title-sm">Acme Inc.</Text>
    <Card.Root>...</Card.Root>
  </AppShell.Main>
</AppShell.Root>
```

Content capped in width and centered in a wide area:

```tsx
<AppShell.Main maxWidth="xl" padding="lg" gap="md">...</AppShell.Main>
```

A frame inside another layout, with a page that scrolls a part of itself:

```tsx
<AppShell.Main scroll="none">
  <AppShell.Root fit="parent">
    <AppShell.Main aria-label="Conversation" render={<Box role="region" />}>...</AppShell.Main>
    <Flex p="lg" bordered="top">...</Flex>
  </AppShell.Root>
</AppShell.Main>
```

## API reference

### AppShell.Root

`AppShell.Root.Props` is `Flex.Props` plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `fit` | `viewport`, `parent` | `viewport` | The height the frame fills: the viewport, or what its parent gives it |

### AppShell.Main

`AppShell.Main.Props` is `ScrollArea.Root.Props` without `orientation`, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `align` | `start`, `center` | `start` | `center` centers the content on both axes, for a page that holds one block |
| `scroll` | `auto`, `none` | `auto` | `none` clips the content to the area and sizes it to the area's height |
| `padding` | See [`Box`](box.md) | unset | The padding around the content |
| `maxWidth` | See [`Box`](box.md) | unset | The widest the content grows; it is centered when narrower |
| `gap` | See [`Box`](box.md) | unset | The space between the children |
| `viewportRef` | `React.Ref<HTMLDivElement>` | unset | The element that scrolls |

`render` defaults to `<main />`. Pass the page as `children`: `Main` brings its own viewport and scrollbar.

### Other parts

| Part | Props |
| --- | --- |
| `AppShell.Header` | `Flex.Props`; `render` defaults to `<header />` |
| `AppShell.Body` | `Flex.Props` |
| `AppShell.Page` | `Flex.Props` |

The value types are exported as `AppShell.Fit`, `AppShell.Scroll`, and `AppShell.Align`.
