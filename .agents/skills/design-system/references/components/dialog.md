# Dialog

`Dialog` is a centered modal for content or a form. It can scroll its body or the page, and it can fill the screen.

Source: `packages/ds/src/components/dialog/Dialog.tsx`.

## Role

- Use `Dialog` for a task or content that blocks the page until the reader closes it.
- Use [`AlertDialog`](alert-dialog.md) for a decision that pressing outside must not dismiss.
- Use [`Drawer`](drawer.md) for a panel from a screen edge, and [`Popover`](popover.md) for light content anchored to a
  trigger.

## Markup

`Dialog` is a compound component built on the Base UI dialog. Assemble `Root`, a `Trigger`, and in a `Portal` a
`Backdrop` and a `Popup` that holds a `Content` with a header, body, and footer. For `scroll="outside"`, wrap the
`Popup` in a `Viewport`.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | No element | Holds the open state |
| `Trigger` | Base UI dialog trigger (`button`) | Opens the dialog; pass `render` to paint it |
| `Portal` | Base UI portal | Moves the dialog to the end of the page |
| `Backdrop` | Base UI backdrop | The scrim behind the popup |
| `Viewport` | Base UI viewport | Scrolls a tall dialog on the page edge |
| `Popup` | Base UI popup | Places and animates the dialog |
| `Content` | [`Panel.Root`](panel.md) | An elevated base surface; its parts are the [`Panel`](panel.md) parts |
| `Header` | [`Panel.Header`](panel.md) | The band at the top |
| `HeaderMedia` | [`Panel.HeaderMedia`](panel.md) | An icon or avatar before the text |
| `HeaderContent` | [`Panel.HeaderContent`](panel.md) | Holds the title and description |
| `HeaderAction` | [`Panel.HeaderAction`](panel.md) | The container of the actions at the end of the header |
| `Title` | Base UI dialog title as [`Panel.HeaderTitle`](panel.md) | Names the dialog for assistive technology |
| `Description` | Base UI dialog description as [`Panel.HeaderDescription`](panel.md) | Describes it |
| `Body` | [`Panel.Body`](panel.md) | The content between header and footer |
| `Footer` | [`Panel.Footer`](panel.md) | A band of actions, right-aligned |
| `Close` | Base UI dialog close as an `outline` `Button` | Closes the dialog |
| `CloseButton` | Base UI dialog close as a ghost icon `Button` | An icon button that closes the dialog |

- Each part except `Root` has `data-dialog` set to its name in kebab case: `trigger`, `portal`, `backdrop`, `viewport`,
  `popup`, `content`, `header`, `header-media`, `header-content`, `header-action`, `title`, `description`, `body`,
  `footer`, `close`, or `close-button`.
- `Backdrop`, `Viewport`, `Popup`, and `Content` also have `data-modal` (`overlay`, `viewport`, `popup`, `content`) and
  `data-modal-placement="centered"`. `Content` has `data-modal-width` with its `width`.
- `Content` is `tone="base"` and `emphasis="surface-elevate"`. Its `width` sizes the whole dialog; `full` covers the
  screen.
- `Popup` has `data-modal-scroll` set to `inside` or `outside` when its `scroll` is not `none`.
- `scroll` on `Popup` picks where a tall dialog scrolls:
  - `none` grows with the content. A `full` dialog reads it as `inside`.
  - `inside` fixes the height to the viewport. Put a [`Panel.ScrollArea`](panel.md) in `Content` instead of `Body`.
  - `outside` lets the dialog grow and scrolls the `Viewport` around it. Wrap `Popup` in `Viewport`. The popup takes
    the initial focus, so the page does not jump to a footer action.
- `Footer` puts its children at the end; pass `justify` to change that.
- `CloseButton` holds the glyph you pass, such as `<Icon name="x" />`, and has `aria-label="Close"`. It sets no
  position: place it in a [`Float`](float.md) with `inside` and `placement="top-end"` in `Content`.

## Examples

A dialog with a form and a close button:

```tsx
import { Button } from '@workspace/ds/button';
import { Dialog } from '@workspace/ds/dialog';
import { Field } from '@workspace/ds/field';
import { Float } from '@workspace/ds/float';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';

<Dialog.Root>
  <Dialog.Trigger render={<Button variant="outline" />}>Edit profile</Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Backdrop />
    <Dialog.Popup>
      <Dialog.Content>
        <Float placement="top-end" inside offset="sm">
          <Dialog.CloseButton><Icon name="x" /></Dialog.CloseButton>
        </Float>
        <Dialog.Header>
          <Dialog.HeaderContent>
            <Dialog.Title>Edit profile</Dialog.Title>
            <Dialog.Description>Change how your name shows to others.</Dialog.Description>
          </Dialog.HeaderContent>
        </Dialog.Header>
        <Dialog.Body>
          <Field.Root>
            <Field.Label htmlFor="profile-name">Name</Field.Label>
            <Input id="profile-name" defaultValue="Ada" />
          </Field.Root>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close>Cancel</Dialog.Close>
          <Button onClick={save}>Save</Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog.Popup>
  </Dialog.Portal>
</Dialog.Root>
```

A tall dialog that scrolls its body, with [`Panel.ScrollArea`](panel.md) in place of `Body`:

```tsx
<Dialog.Popup scroll="inside">
  <Dialog.Content width="lg">
    <Dialog.Header>...</Dialog.Header>
    <Panel.ScrollArea>{longContent}</Panel.ScrollArea>
    <Dialog.Footer>...</Dialog.Footer>
  </Dialog.Content>
</Dialog.Popup>
```

A dialog that scrolls the page:

```tsx
<Dialog.Portal>
  <Dialog.Backdrop />
  <Dialog.Viewport>
    <Dialog.Popup scroll="outside">
      <Dialog.Content>...</Dialog.Content>
    </Dialog.Popup>
  </Dialog.Viewport>
</Dialog.Portal>
```

## API reference

### Dialog.Root

`Dialog.Root.Props` is the Base UI dialog root props: `open`, `defaultOpen`, `onOpenChange`, `modal`, and the rest.

### Dialog.Popup

`Dialog.Popup.Props` is the Base UI dialog popup props, plus the prop below. A `ref` you pass is merged with the
popup's own.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `scroll` | `none`, `inside`, `outside` | `none` | Where a tall dialog scrolls; exported as the `Scroll` type |

### Dialog.Content

`Dialog.Content.Props` is [`Panel.Root.Props`](panel.md) without `width`, plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `width` | `sm`, `md`, `lg`, `xl`, `full` | `md` | A step of the `--modal-w-*` scale; exported as the `Width` type |

### Dialog.Body

`Dialog.Body.Props` is `Box.Props` without `maxHeight`.

### Other parts

| Part | Props |
| --- | --- |
| `Dialog.Trigger`, `Dialog.Portal`, `Dialog.Backdrop`, `Dialog.Viewport` | Base UI dialog props of the part |
| `Dialog.Header`, `Dialog.HeaderMedia`, `Dialog.HeaderContent`, `Dialog.HeaderAction` | The [`Panel`](panel.md) props of the part |
| `Dialog.Title`, `Dialog.Description` | Base UI props of the part; `render` defaults to the [`Panel`](panel.md) title or description |
| `Dialog.Footer` | The [`Panel.Footer`](panel.md) props; sets `justify="flex-end"` |
| `Dialog.Close`, `Dialog.CloseButton` | Base UI dialog close props; `render` defaults to an `outline` `Button`, or a ghost small icon `Button` |

Each part exports its props as `Dialog.<Part>.Props`.
