# Popover

`Popover` is interactive floating content anchored to a trigger, such as a small form, a set of options, or a
confirmation.

Source: `packages/ds/src/components/popover/Popover.tsx`.

## Role

- Use `Popover` for content the reader can interact with, such as fields, buttons, or text with a title.
- Use [`Tooltip`](tooltip.md) for a short label that needs no interaction.
- Use [`DropdownMenu`](dropdown-menu.md) for a list of commands, and [`Dialog`](dialog.md) for a task that blocks the page.

## Markup

`Popover` is a compound component built on the Base UI popover. Assemble `Root`, a `Trigger`, and in a `Portal` a
`Positioner` that holds a `Popup` and, in it, a `Content` with a header, body, and footer.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | No element | Holds the open state |
| `Trigger` | Base UI popover trigger (`button`) | Opens the popover; pass `render` to paint it |
| `Anchor` | Base UI popover trigger with `nativeButton={false}` | A non-button element that places the popover |
| `Portal` | Base UI portal | Moves the popup to the end of the page |
| `Positioner` | Base UI positioner | Places the popup against the trigger |
| `Popup` | Base UI popup | The floating element |
| `Content` | [`Panel.Root`](panel.md) | An elevated base surface; its parts are the [`Panel`](panel.md) parts |
| `Header` | [`Panel.Header`](panel.md) | The band at the top |
| `HeaderMedia` | [`Panel.HeaderMedia`](panel.md) | An icon or avatar before the text |
| `HeaderContent` | [`Panel.HeaderContent`](panel.md) | Holds the title and description |
| `HeaderAction` | [`Panel.HeaderAction`](panel.md) | The container of the actions at the end of the header |
| `Title` | Base UI popover title as [`Panel.HeaderTitle`](panel.md) | Names the popover for assistive technology |
| `Description` | Base UI popover description as [`Panel.HeaderDescription`](panel.md) | Describes it |
| `Body` | [`Panel.Body`](panel.md) | The content between header and footer |
| `Footer` | [`Panel.Footer`](panel.md) | A band of actions, right-aligned |

- Each part except `Root` has `data-popover` set to its name in kebab case: `trigger`, `anchor`, `portal`,
  `positioner`, `popup`, `content`, `header`, `header-media`, `header-content`, `header-action`, `title`,
  `description`, `body`, or `footer`.
- `Positioner` and `Popup` also have `data-popup`, and `Content` has `data-popup="content"` and `data-popup-width`.
- `Content` is `size="md"`, `tone="base"`, `emphasis="surface-elevate"`, and `shadow="floating"`. Its `width` sizes
  the whole popover. Without it the popover is as wide as its content.
- `Footer` puts its children at the end; pass `justify` to change that.
- For a tall popover, use a [`Panel.ScrollArea`](panel.md) instead of `Body`.
- Base UI sets `data-popup-open` on the trigger while the popover is open.
- `Anchor` is a trigger, not an inert marker: it also opens the popover. Use it when the element to open from is not a
  button, such as a table cell. Compose it through `render`.

## Examples

A popover with a title, a description, and a field:

```tsx
import { Button } from '@workspace/ds/button';
import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { Popover } from '@workspace/ds/popover';

<Popover.Root>
  <Popover.Trigger render={<Button variant="outline" />}>Dimensions</Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner align="start">
      <Popover.Popup>
        <Popover.Content width="lg">
          <Popover.Header>
            <Popover.HeaderContent>
              <Popover.Title>Dimensions</Popover.Title>
              <Popover.Description>Set the dimensions for the layer.</Popover.Description>
            </Popover.HeaderContent>
          </Popover.Header>
          <Popover.Body>
            <Field.Root orientation="horizontal">
              <Field.Label htmlFor="layer-width">Width</Field.Label>
              <Input id="layer-width" width="md" defaultValue="100%" />
            </Field.Root>
          </Popover.Body>
        </Popover.Content>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>
```

A confirmation with actions in the footer:

```tsx
<Popover.Content width="lg">
  <Popover.Header>
    <Popover.HeaderContent>
      <Popover.Title>Discard changes</Popover.Title>
      <Popover.Description>Unsaved changes to the layer are lost.</Popover.Description>
    </Popover.HeaderContent>
  </Popover.Header>
  <Popover.Footer>
    <Button variant="outline" size="sm" onClick={close}>Cancel</Button>
    <Button size="sm" onClick={discard}>Discard</Button>
  </Popover.Footer>
</Popover.Content>
```

The popover of a page in a right-to-left language. The popup renders in a portal, so give it `dir` itself:

```tsx
<Popover.Popup dir="rtl">
  <Popover.Content>Aligned to the start</Popover.Content>
</Popover.Popup>
```

## API reference

### Popover.Root

`Popover.Root.Props` is the Base UI popover root props: `open`, `defaultOpen`, `onOpenChange`, `modal`, and the rest.

### Popover.Positioner

`Popover.Positioner.Props` is the Base UI popover positioner props, including `anchor`. These defaults differ from
Base UI.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `side` | `top`, `bottom`, `left`, `right`, `inline-start`, `inline-end` | `bottom` | Where the popup opens |
| `align` | `start`, `center`, `end` | `center` | Alignment against the trigger |
| `sideOffset` | `number` or Base UI offset function | `4` | Gap to the trigger |
| `alignOffset` | `number` or Base UI offset function | `0` | Shift along the alignment axis |

### Popover.Content

`Popover.Content.Props` is [`Panel.Root.Props`](panel.md) without `width`, plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `width` | `sm`, `md`, `lg`, `xl`, `anchor` | unset | A step of the `--popup-w-*` scale, or the width of the anchor |

### Other parts

| Part | Props |
| --- | --- |
| `Popover.Trigger`, `Popover.Anchor` | Base UI popover trigger props |
| `Popover.Portal`, `Popover.Popup` | Base UI popover props of the part |
| `Popover.Header`, `Popover.HeaderMedia`, `Popover.HeaderContent`, `Popover.HeaderAction` | The [`Panel`](panel.md) props of the part |
| `Popover.Title`, `Popover.Description` | Base UI props of the part; `render` defaults to the [`Panel`](panel.md) title or description |
| `Popover.Body`, `Popover.Footer` | The [`Panel`](panel.md) props of the part; `Footer` sets `justify="flex-end"` |

Each part exports its props as `Popover.<Part>.Props`.
