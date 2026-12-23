# Spinner

`Spinner` is a drawn indicator that tells the user a wait is under way.

Source: `packages/ds/src/components/spinner/Spinner.tsx`.

## Role

- Use `Spinner` for a wait of unknown shape or length, such as a pending save or a button that submits.
- Use [`Skeleton`](skeleton.md) when the shape of the content that loads is known.
- Use a `loading` [`Toast`](toast.md) to report a background task that outlives the screen.

## Markup

`Spinner` is a single component that renders an `<svg>` with `data-spinner="root"`.

- `variant` becomes `data-variant`, and `size` becomes `data-size`.
- It draws in `currentColor`, so it takes the text color around it and needs no icon pack.
- It has `role="status"` and `aria-label="Loading"`. `role` is fixed. Pass `aria-label` to reword or translate the
  name.
- Pass `aria-hidden="true"` where the surrounding text already says the wait, such as a button labelled
  "Loading...", or where many spinners would announce at once.
- A parent recipe that sets `--icon-size`, such as an action, wins over `size`.
- Under `prefers-reduced-motion`, the motion slows down and does not stop.

| Variant | Drawing |
| --- | --- |
| `ring` | An arc that turns |
| `spokes` | A wheel of eight bars whose fade chases around it |
| `dots` | A row of three dots that pulse in turn |
| `pulse` | A disc that swells and fades |

## Examples

A spinner with its default ring:

```tsx
import { Spinner } from '@workspace/ds/spinner';

<Spinner />
```

A spinner beside text that already says what is happening:

```tsx
<Stack orientation="horizontal">
  <Spinner size="sm" aria-hidden="true" />
  <Text>Saving changes...</Text>
</Stack>
```

A spinner with a translated name:

```tsx
<Spinner variant="dots" aria-label="Chargement" />
```

## API reference

`Spinner.Props` is `svg` props without `name` and `children`, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `ring`, `spokes`, `dots`, `pulse` | `ring` | The shape |
| `size` | `Icon.Size` | `md` | The icon step it is drawn at. See [`Icon`](icon.md) |

The value types are exported as `Spinner.Size` and `Spinner.Variant`.
