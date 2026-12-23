# Panel

`Panel` is a bordered surface with header, figure, body, scrolling, and footer parts.

Source: `packages/ds/src/components/panel/Panel.tsx`.

## Role

- Use `Panel` for a dashboard tile or a settings section.
- Use [`Card`](card.md) for a simple self-contained item.
- Use a modal or floating component, such as [`Dialog`](dialog.md), for a panel above the page. Their parts build on
  `Panel`.

## Markup

`Panel` is a compound component with twelve parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`Stack`](stack.md) | A bordered `base` surface with no gap; clips its content |
| `Header` | [`Header.Root`](header.md) | Its title and description follow the panel size |
| `HeaderMedia` | [`Header.Media`](header.md) | A mark beside or above the title |
| `HeaderContent` | [`Header.Content`](header.md) | Holds the title and description |
| `HeaderTitle` | [`Header.Title`](header.md) | The title |
| `HeaderDescription` | [`Header.Description`](header.md) | The description |
| `HeaderAction` | [`Header.Action`](header.md) | The actions at the end of the header |
| `Body` | [`Box`](box.md) | Padded on the block axis; no bottom padding as the last part |
| `ScrollArea` | [`ScrollArea.Root`](scroll-area.md) | Holds its own viewport, scrollbar, and corner |
| `Figure` | `<div>` | An image, chart, or other figure |
| `FigureAction` | `<div>` | On the top end corner of its `Figure` |
| `Footer` | [`Flex`](flex.md) | A row of actions, with a rule and a fill |

- Each part has `data-panel` set to `root`, `header`, `header-media`, `header-content`, `header-title`,
  `header-description`, `header-action`, `body`, `scroll-area`, `figure`, `figure-action`, or `footer`.
- `Root` adds `data-panel-transition`, `data-panel-figure-bleed`, and `data-panel-reveal-scope` for its props.
  `Header`, `Footer`, and `Figure` add `data-panel-header-bordered`, `data-panel-header-filled`,
  `data-panel-footer-bordered`, `data-panel-footer-filled`, and `data-panel-figure-placement`.
- A `Footer` is always the floor of the panel, below a trailing figure.
- With `figureBleed`, a direct `Figure` child reaches the sides. A leading or first figure also takes the top.
  A trailing or last figure takes the bottom, except a trailing figure above a footer.
- `ScrollArea` needs a panel with a bounded height.
- A `FigureAction` with `data-reveal="hover-keep-pressed"` shows while a `revealScope` panel is hovered or focused
  inside. A child with `aria-pressed="true"` stays visible.

## Examples

A settings section:

```tsx
import { Button } from '@workspace/ds/button';
import { Panel } from '@workspace/ds/panel';
import { Text } from '@workspace/ds/text';

<Panel.Root>
  <Panel.Header>
    <Panel.HeaderContent>
      <Panel.HeaderTitle>Deploy settings</Panel.HeaderTitle>
      <Panel.HeaderDescription>Choose when this project ships.</Panel.HeaderDescription>
    </Panel.HeaderContent>
    <Panel.HeaderAction>
      <Button size="sm" variant="outline">History</Button>
    </Panel.HeaderAction>
  </Panel.Header>
  <Panel.Body>
    <Text>Branch: main</Text>
  </Panel.Body>
  <Panel.Footer justify="flex-end">
    <Button>Save</Button>
  </Panel.Footer>
</Panel.Root>
```

A tile of fixed height that scrolls:

```tsx
<Panel.Root size="sm" style={{ height: '18rem' }}>
  <Panel.Header bordered>
    <Panel.HeaderContent>
      <Panel.HeaderTitle>Activity</Panel.HeaderTitle>
    </Panel.HeaderContent>
  </Panel.Header>
  <Panel.ScrollArea>{events}</Panel.ScrollArea>
</Panel.Root>
```

## API reference

### Panel.Root

`Panel.Root.Props` is [`Stack`](stack.md) props plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | Inset, radius, and header type step |
| `tone` | A surface tone | `base` | Without `variant` |
| `emphasis` | A surface emphasis | `surface` | Without `variant` |
| `variant` | A surface preset | unset | Replaces `tone` and `emphasis` |
| `transition` | `boolean` | unset | Transitions color, background, border, and shadow |
| `figureBleed` | `boolean` | unset | Figures reach the panel edges |
| `revealScope` | `boolean` | unset | Hover or focus inside reveals a figure action |

### Header and Footer

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `Header` `bordered` | `boolean` | unset | A bottom rule; the header reaches the top and sides |
| `Header` `filled` | `boolean` | unset | A secondary fill; the header reaches the top and sides |
| `Footer` `bordered` | `boolean` | `true` | A top rule |
| `Footer` `filled` | `boolean` | `true` | A secondary fill |

`Panel.Header.Props` is `Header.Root.Props`, and `Panel.Footer.Props` is `Flex.Props`. Both omit `bordered`, `bleed`,
`width`, `variant`, `tone`, and `emphasis`, and then add `bordered` and `filled` above.

### Other parts

| Part | Props |
| --- | --- |
| `Panel.HeaderMedia` | [`Media`](media.md) props plus `placement`: `start` (default) or `top` |
| `Panel.HeaderContent`, `Panel.HeaderAction` | [`Stack`](stack.md) props |
| `Panel.HeaderTitle`, `Panel.HeaderDescription` | `div` props and `render` |
| `Panel.Body` | [`Box`](box.md) props |
| `Panel.ScrollArea` | `ScrollArea.Root.Props`; `orientation` defaults to `vertical` |
| `Panel.Figure` | `div` props plus `placement`: `leading` or `trailing` |
| `Panel.FigureAction` | `div` props |

The value types are exported as `Panel.Size` and `Panel.FigurePlacement`.
