# AlertDialog

`AlertDialog` is a centered modal that asks for a decision, such as confirming a destructive action. Pressing outside
it does not close it.

Source: `packages/ds/src/components/alert-dialog/AlertDialog.tsx`.

## Role

- Use `AlertDialog` when the reader must confirm or cancel before going on.
- Use [`Dialog`](dialog.md) for content or a form the reader can leave by pressing outside.
- Use [`Popover`](popover.md) for a light confirmation anchored to a trigger, and [`Drawer`](drawer.md) for a panel
  from a screen edge.

## Markup

`AlertDialog` is a compound component built on the Base UI alert dialog. Assemble `Root`, a `Trigger`, and in a
`Portal` a `Backdrop` and a `Popup` that holds a `Content` with a header and a footer.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | No element | Holds the open state |
| `Trigger` | Base UI alert dialog trigger (`button`) | Opens the dialog; pass `render` to paint it |
| `Portal` | Base UI portal | Moves the dialog to the end of the page |
| `Backdrop` | Base UI backdrop | The scrim behind the popup |
| `Popup` | Base UI popup | Places and animates the dialog |
| `Content` | [`Panel.Root`](panel.md) | An elevated base surface; its parts are the [`Panel`](panel.md) parts |
| `Header` | [`Panel.Header`](panel.md) | The band at the top |
| `HeaderMedia` | [`Panel.HeaderMedia`](panel.md) | An icon or avatar before the text |
| `HeaderContent` | [`Panel.HeaderContent`](panel.md) | Holds the title and description |
| `Title` | Base UI alert dialog title as [`Panel.HeaderTitle`](panel.md) | Names the dialog for assistive technology |
| `Description` | Base UI alert dialog description as [`Panel.HeaderDescription`](panel.md) | Describes it |
| `Footer` | [`Panel.Footer`](panel.md) | A band of actions, right-aligned |
| `Action` | [`Button`](button.md) | The confirming action; it does not close the dialog |
| `Cancel` | Base UI alert dialog close as an `outline` `Button` | Closes the dialog |

- Each part except `Root` has `data-alert-dialog` set to its name in kebab case: `trigger`, `portal`, `backdrop`,
  `popup`, `content`, `header`, `header-media`, `header-content`, `title`, `description`, `footer`, `action`, or
  `cancel`.
- `Backdrop`, `Popup`, and `Content` also have `data-modal` (`overlay`, `popup`, `content`) and
  `data-modal-placement="centered"`. `Content` has `data-modal-width` with its `width`.
- `Content` is `tone="base"` and `emphasis="surface-elevate"`. Its `width` sizes the whole dialog.
- `Footer` puts its children at the end; pass `justify` to change that.
- `Action` does not close the dialog. Close it yourself in the handler, for example by controlling `open` on `Root`.
- `Cancel` takes `render` to wear another button; its default is `<Button variant="outline" />`.
- There is no close button, `Viewport`, or `scroll` option. Use [`Dialog`](dialog.md) for tall content.

## Examples

A destructive confirmation:

```tsx
import { AlertDialog } from '@workspace/ds/alert-dialog';
import { Button } from '@workspace/ds/button';

<AlertDialog.Root>
  <AlertDialog.Trigger render={<Button variant="outline" />}>Delete project</AlertDialog.Trigger>
  <AlertDialog.Portal>
    <AlertDialog.Backdrop />
    <AlertDialog.Popup>
      <AlertDialog.Content width="sm">
        <AlertDialog.Header>
          <AlertDialog.HeaderContent>
            <AlertDialog.Title>Delete this project?</AlertDialog.Title>
            <AlertDialog.Description>The project and its files are removed for good.</AlertDialog.Description>
          </AlertDialog.HeaderContent>
        </AlertDialog.Header>
        <AlertDialog.Footer>
          <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
          <AlertDialog.Action variant="destructive" onClick={remove}>Delete</AlertDialog.Action>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog.Popup>
  </AlertDialog.Portal>
</AlertDialog.Root>
```

A controlled dialog that closes after the action:

```tsx
const [open, setOpen] = React.useState(false);

<AlertDialog.Root open={open} onOpenChange={setOpen}>
  ...
  <AlertDialog.Action onClick={() => { discard(); setOpen(false); }}>Discard</AlertDialog.Action>
  ...
</AlertDialog.Root>
```

## API reference

### AlertDialog.Root

`AlertDialog.Root.Props` is the Base UI alert dialog root props: `open`, `defaultOpen`, `onOpenChange`, and the rest.

### AlertDialog.Content

`AlertDialog.Content.Props` is [`Panel.Root.Props`](panel.md) without `width`, plus the prop below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `width` | `sm`, `md` | `md` | A step of the `--modal-w-*` scale; exported as the `Width` type |

### Other parts

| Part | Props |
| --- | --- |
| `AlertDialog.Trigger`, `AlertDialog.Portal`, `AlertDialog.Backdrop`, `AlertDialog.Popup` | Base UI alert dialog props of the part |
| `AlertDialog.Header`, `AlertDialog.HeaderMedia`, `AlertDialog.HeaderContent` | The [`Panel`](panel.md) props of the part |
| `AlertDialog.Title`, `AlertDialog.Description` | Base UI props of the part; `render` defaults to the [`Panel`](panel.md) title or description |
| `AlertDialog.Footer` | The [`Panel.Footer`](panel.md) props; sets `justify="flex-end"` |
| `AlertDialog.Action` | [`Button`](button.md) props |
| `AlertDialog.Cancel` | Base UI alert dialog close props; `render` defaults to an `outline` `Button` |

Each part exports its props as `AlertDialog.<Part>.Props`.
