# Drawer

`Drawer` is a panel that slides in from a screen edge and closes by swiping back toward that edge.

Source: `packages/ds/src/components/drawer/Drawer.tsx`.

## Role

- Use `Drawer` for a side panel, such as filters, details, or navigation on a narrow viewport.
- Use [`Dialog`](dialog.md) for a centered modal, and [`AlertDialog`](alert-dialog.md) for a decision.
- Use [`Sidebar`](sidebar.md) for navigation that stays docked. It becomes a `Drawer` on a narrow viewport.

## Markup

`Drawer` is a compound component built on the Base UI drawer. Assemble `Root`, a `Trigger`, and in a `Portal` a
`Backdrop` and a `Viewport` that holds a `Popup` and, in it, a `Content` with a header, body, and footer.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | No element | Holds the open state and the `side` |
| `Trigger` | Base UI drawer trigger (`button`) | Opens the drawer; pass `render` to paint it |
| `Close` | Base UI drawer close (`button`) | Closes the drawer; pass `render` to paint it |
| `Portal` | Base UI portal | Moves the drawer to the end of the page |
| `Backdrop` | Base UI backdrop | The scrim behind the popup |
| `Viewport` | Base UI viewport | Positions the popup on its edge |
| `Popup` | Base UI popup | Places, slides, and stacks the drawer |
| `CloseButton` | Base UI drawer close as a ghost icon `Button` | An icon button that closes the drawer |
| `Content` | Base UI drawer content as [`Panel.Root`](panel.md) | An elevated base surface with an overlay shadow |
| `Header` | [`Panel.Header`](panel.md) | The band at the top |
| `HeaderContent` | [`Panel.HeaderContent`](panel.md) | Holds the title and description |
| `Title` | Base UI drawer title as [`Panel.HeaderTitle`](panel.md) | Names the drawer for assistive technology |
| `Description` | Base UI drawer description as [`Panel.HeaderDescription`](panel.md) | Describes it |
| `Body` | [`Panel.ScrollArea`](panel.md) | Takes the free height and scrolls |
| `Footer` | [`Panel.Footer`](panel.md) | A band of actions at the bottom, right-aligned |

- Each part except `Root` has `data-drawer` set to its name in kebab case: `trigger`, `close`, `portal`, `backdrop`,
  `viewport`, `popup`, `close-button`, `content`, `header`, `header-content`, `body`, `title`, `description`, or
  `footer`.
- `Backdrop`, `Viewport`, `Popup`, and `Content` also have `data-modal` (`overlay`, `viewport`, `popup`, `content`) and
  `data-modal-placement="side"`. `Viewport`, `Popup`, and `Content` have `data-side` with the `side` of `Root`.
  `Content` has `data-modal-width` with its `width`.
- `side` on `Root` is `right` by default. It also sets the swipe direction: `top` swipes up, `right` right, `bottom`
  down, and `left` left. You cannot pass `swipeDirection`.
- `Content` is `tone="base"`, `emphasis="surface-elevate"`, and `shadow="overlay"`. Its `width` sizes a left or right
  drawer.
- `Body` is a [`Panel.ScrollArea`](panel.md) with a vertical `orientation`: pass the content as its `children`.
- `Footer` sits at the bottom edge and puts its children at the end; pass `justify` to change that.
- `CloseButton` holds the glyph you pass, such as `<Icon name="x" />`, and has `aria-label="Close"`; pass `aria-label`
  to rename it. It sets no position: place it in a [`Float`](float.md) with `inside` and `placement="top-end"`.
- There is no `HeaderMedia` or `HeaderAction` part.

## Examples

A drawer from the right with a header, body, and footer:

```tsx
import { Button } from '@workspace/ds/button';
import { Drawer } from '@workspace/ds/drawer';
import { Float } from '@workspace/ds/float';
import { Icon } from '@workspace/ds/icon';

<Drawer.Root>
  <Drawer.Trigger render={<Button variant="outline" />}>Filters</Drawer.Trigger>
  <Drawer.Portal>
    <Drawer.Backdrop />
    <Drawer.Viewport>
      <Drawer.Popup>
        <Drawer.Content width="md">
          <Float placement="top-end" inside offset="sm">
            <Drawer.CloseButton><Icon name="x" /></Drawer.CloseButton>
          </Float>
          <Drawer.Header>
            <Drawer.HeaderContent>
              <Drawer.Title>Filters</Drawer.Title>
              <Drawer.Description>Narrow the list.</Drawer.Description>
            </Drawer.HeaderContent>
          </Drawer.Header>
          <Drawer.Body>{filters}</Drawer.Body>
          <Drawer.Footer>
            <Drawer.Close render={<Button variant="outline" />}>Cancel</Drawer.Close>
            <Button onClick={apply}>Apply</Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer.Popup>
    </Drawer.Viewport>
  </Drawer.Portal>
</Drawer.Root>
```

A drawer from the left:

```tsx
<Drawer.Root side="left">...</Drawer.Root>
```

## API reference

### Drawer.Root

`Drawer.Root.Props` is the Base UI drawer root props without `swipeDirection`, plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `side` | `top`, `right`, `bottom`, `left` | `right` | The edge the drawer opens from; exported as the `Side` type |

### Drawer.Content

`Drawer.Content.Props` is [`Panel.Root.Props`](panel.md) without `width`, plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `width` | `sm`, `md`, `lg`, `xl` | `sm` | A step of the `--modal-w-*` scale for a left or right drawer; exported as the `Width` type |

### Other parts

| Part | Props |
| --- | --- |
| `Drawer.Trigger`, `Drawer.Close`, `Drawer.Portal`, `Drawer.Backdrop`, `Drawer.Viewport`, `Drawer.Popup` | Base UI drawer props of the part |
| `Drawer.CloseButton` | Base UI drawer close props; `render` defaults to a ghost small icon `Button` |
| `Drawer.Header`, `Drawer.HeaderContent`, `Drawer.Footer` | The [`Panel`](panel.md) props of the part; `Footer` sets `justify="flex-end"` |
| `Drawer.Body` | [`Panel.ScrollArea`](panel.md) props; `orientation` defaults to `vertical` |
| `Drawer.Title`, `Drawer.Description` | Base UI props of the part; `render` defaults to the [`Panel`](panel.md) title or description |

Each part exports its props as `Drawer.<Part>.Props`.
