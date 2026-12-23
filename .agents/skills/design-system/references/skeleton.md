# Skeleton

`Skeleton` is a pulsing placeholder for content that is still loading and has a known shape.

Source: `packages/ds/src/components/skeleton/Skeleton.tsx`.

## Role

- Use `Skeleton` to hold the layout of content that loads, such as a card, a row, or an avatar.
- Use [`Spinner`](spinner.md) when the shape or the length of the wait is unknown.
- Use [`Empty`](empty.md) when the load finished and there is nothing to show.

## Markup

`Skeleton` is a single component that renders a [`Box`](box.md) with `data-skeleton="root"` and `aria-hidden="true"`.

- `shape` becomes `data-shape`, and `size` becomes `data-size`.
- With `chars`, it renders a `span` that is `chars` characters wide and sets `data-inline`.
- Without `tone` and `variant`, it paints with `variant="secondary"`.
- A `rect` has the `sm` radius and a `text` has the `xs` radius. A `circle` is round.
- The pulse stops under `prefers-reduced-motion`.
- It is hidden from assistive technology. Put `aria-busy="true"` on the region that loads, so the wait is announced
  once.
- It takes no `children`.

| Shape | Height | Width |
| --- | --- | --- |
| `rect` | The `size` step, else what the parent or `style` gives | The row, else what `style` gives |
| `text` | The font size of the text around it, or the `size` step | The row, else what `style` gives |
| `circle` | The `size` step | Equal to its height |

## Examples

A loading card with an avatar and two lines of text:

```tsx
import { Skeleton } from '@workspace/ds/skeleton';

<Stack aria-busy="true">
  <Stack orientation="horizontal">
    <Skeleton shape="circle" size="lg" />
    <Skeleton shape="text" />
  </Stack>
  <Skeleton shape="text" />
  <Skeleton shape="text" style={{ width: '60%' }} />
</Stack>
```

A value that loads inside a line of text:

```tsx
<Text>
  Balance: <Skeleton shape="text" chars={8} />
</Text>
```

A block that fills a fixed-height area:

```tsx
<Skeleton style={{ height: 160 }} />
```

## API reference

`Skeleton.Props` is `Box.Props` without `children`, plus the props below. It is a union of a block and an inline
form.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `shape` | `rect`, `text`, `circle` | `rect` | The silhouette. With `chars`, it must be `text` |
| `size` | `xs`, `sm`, `md`, `lg` | None | The control height of that step. It sets no width. Not allowed with `chars` |
| `chars` | `number` | None | An inline run about this many characters wide. Requires `shape="text"` |

The value types are exported as `Skeleton.Shape` and `Skeleton.Size`.
