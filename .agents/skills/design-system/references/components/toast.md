# Toast

`Toast` is a brief notification that stacks at the bottom right of the screen and dismisses itself.

Source: `packages/ds/src/components/toast/Toast.tsx`.

## Role

- Use `Toast` to confirm an action or report a background result, such as "Event created" or a failed upload.
- Use [`Banner`](banner.md) for a message that stays until the cause is resolved.
- Use [`Spinner`](spinner.md) for a wait inside the page. A `loading` toast draws one for a task that outlives it.
- Use [`AlertDialog`](alert-dialog.md) when the user must decide before going on.

## Markup

`Toast` is a compound component built on Base UI. It has eleven parts and two functions.

| Part | Renders | Notes |
| --- | --- | --- |
| `Provider` | No element | Holds the toasts; wrap the app, or the part of it that adds toasts |
| `Portal` | Base UI portal | Moves the stack to the end of the page |
| `Viewport` | Base UI viewport | The fixed region at the bottom right that holds the stack |
| `Root` | [`Box`](box.md) | One toast: an elevated, bordered surface that stacks and swipes away |
| `Content` | [`Header.Root`](header.md) | The row of a toast, hidden while the toast is behind the front one |
| `Icon` | `Header.Icon` | The glyph of the toast `type`; a spinner while `loading` |
| `Body` | `Header.Content` | The text column |
| `Title` | `Header.Title` | The toast `title` |
| `Description` | `Header.Description` | The toast `description` |
| `Close` | [`Button`](button.md) | A ghost icon button that dismisses the toast |
| `Toaster` | The default layout | The whole stack, built from the parts above |

| Function | Use |
| --- | --- |
| `useToastManager` | Returns `toasts` and the methods `add`, `close`, `update`, and `promise` |
| `createToastManager` | Returns a manager to add toasts from outside React; pass it to `Provider` as `toastManager` |

- Each part has `data-toast` set to `portal`, `viewport`, `root`, `content`, `icon`, `body`, `title`, `description`,
  or `close`.
- Put one `Toast.Toaster` inside the `Provider`. Assemble the parts instead to lay out a toast differently.
- `Toaster` maps each toast to a `Root` with an `Icon`, a `Body` with the `Title` and `Description`, and a `Close`.
  If the toast has `data.action`, it shows that node in a horizontal `Stack` under the text.
- The `Icon` follows the toast `type`:

| `type` | Icon |
| --- | --- |
| `info` | `info`, in the `info` tone |
| `success` | `circle-check`, in the `success` tone |
| `warning` | `triangle-alert`, in the `warning` tone |
| `error` | `octagon-x`, in the `destructive` tone |
| `loading` | A small `Spinner`, hidden from assistive technology |
| Any other value, or none | Nothing |

- `Title` and `Description` render the toast's `title` and `description` unless you pass children. They render
  nothing without either.
- The newest toast is in front. Older toasts peek out behind it and hide their content until the pointer or focus
  expands the stack. Toasts past the `limit` of the `Provider` fade out.
- The viewport is `fixed` and takes the width of a `lg` surface, or the screen minus its inset on a small screen.
- Under `prefers-reduced-motion`, the transitions shorten to 1 ms.

## Examples

Wrap the app once, and add toasts from a component:

```tsx
import { Toast } from '@workspace/ds/toast';

function SaveButton() {
  const manager = Toast.useToastManager();
  return (
    <Button
      onClick={() => {
        manager.add({ type: 'success', title: 'Event created', description: 'Monday at 10:00.' });
      }}
    >
      Save
    </Button>
  );
}

<Toast.Provider>
  <SaveButton />
  <Toast.Toaster />
</Toast.Provider>
```

A toast with an action. Put the node in `data.action`, and close the toast by its `id`:

```tsx
const manager = Toast.useToastManager();

manager.add({
  id: 'archive',
  title: 'Conversation archived',
  data: {
    action: <Button variant="outline" onClick={() => { manager.close('archive'); }}>Undo</Button>,
  },
});
```

A toast that follows a promise:

```tsx
manager.promise(save(), {
  loading: 'Saving...',
  success: 'Saved',
  error: 'Could not save',
});
```

A manager used outside React:

```tsx
const toastManager = Toast.createToastManager();

<Toast.Provider toastManager={toastManager}>
  <App />
  <Toast.Toaster />
</Toast.Provider>

toastManager.add({ type: 'error', title: 'Connection lost' });
```

A custom layout built from the parts:

```tsx
const { toasts } = Toast.useToastManager();

<Toast.Portal>
  <Toast.Viewport>
    {toasts.map((toast) => (
      <Toast.Root key={toast.id} toast={toast}>
        <Toast.Content>
          <Toast.Body>
            <Toast.Title />
          </Toast.Body>
          <Toast.Close />
        </Toast.Content>
      </Toast.Root>
    ))}
  </Toast.Viewport>
</Toast.Portal>
```

## API reference

### Toast.Provider

`Toast.Provider.Props` is the Base UI provider props.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `timeout` | `number` (ms) | `5000` | Time before a toast dismisses itself; `0` keeps it |
| `limit` | `number` | `3` | The most toasts shown; older ones get `data-limited` and hide |
| `toastManager` | `ToastManager` | None | A manager from `createToastManager` |

### Toast.Root

`Toast.Root.Props` is the Base UI root props. `toast` is required: pass an item of `toasts`.

### Toast.Toaster

`Toast.Toaster.Props` is `Toast.Viewport.Props` without `children`.

### Other parts

| Part | Props |
| --- | --- |
| `Toast.Portal` | `Toast.Portal.Props`, the Base UI portal props |
| `Toast.Viewport` | `Toast.Viewport.Props`, the Base UI viewport props |
| `Toast.Content` | The Base UI content props |
| `Toast.Icon` | `Header.Icon.Props` without `children` |
| `Toast.Body` | `Header.Content.Props` |
| `Toast.Title` | The Base UI title props |
| `Toast.Description` | The Base UI description props |
| `Toast.Close` | The Base UI close props; children default to an `x` icon, and `aria-label` to `Close` |

### Toast options

`add` takes the toast options of Base UI. The ones this system uses:

| Option | Values | Notes |
| --- | --- | --- |
| `id` | `string` | Adding a toast with an existing `id` updates it |
| `type` | `string` | `info`, `success`, `warning`, `error`, or `loading` pick an icon |
| `title`, `description` | `ReactNode` | The text |
| `timeout` | `number` (ms) | Overrides the `Provider` default; `0` keeps the toast |
| `priority` | `low`, `high` | `high` is announced urgently; default `low` |
| `data` | `Toast.Data` | `{ action?: ReactNode }`, shown under the text by `Toaster` |

The types are exported as `Toast.Type` and `Toast.Data`.
