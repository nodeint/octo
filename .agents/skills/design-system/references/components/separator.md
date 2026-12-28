# Separator

`Separator` is a divider line between groups.

Source: `packages/ds/src/components/separator/Separator.tsx`.

## Role

- Use `Separator` to divide groups of related content, such as sections of a menu or panels of a layout.
- Use `divided` on [`DescriptionList.Root`](description-list.md) for a line between every pair.
- Use `Toolbar.Separator` (see [`Toolbar`](toolbar.md)) and `DropdownMenu.Separator` (see
  [`DropdownMenu`](dropdown-menu.md)) inside those components.

## Markup

`Separator` is a single component built on the Base UI separator.

- It renders a `div` with `role="separator"` and `data-separator="root"`.
- `thickness` becomes `data-thickness` and `lineStyle` becomes `data-line-style`.
- `orientation` is set on the element, so a vertical separator has `aria-orientation="vertical"`.
- `thin` is the surface border width (`--surface-border-width`). `thick` is twice that.
- A vertical separator needs a parent with a height, such as a horizontal [`Stack`](stack.md).

## Examples

A line between two sections:

```tsx
import { Separator } from '@workspace/ds/separator';

<Stack>
  <Text>Account</Text>
  <Separator />
  <Text>Billing</Text>
</Stack>
```

A vertical divider in a row:

```tsx
<Stack orientation="horizontal">
  <Text>Docs</Text>
  <Separator orientation="vertical" />
  <Text>Blog</Text>
</Stack>
```

A thick dashed line:

```tsx
<Separator thickness="thick" lineStyle="dashed" />
```

## API reference

`Separator.Props` is the Base UI `Separator` props plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `orientation` | `horizontal`, `vertical` | `horizontal` | The direction of the line |
| `thickness` | `thin`, `thick` | `thin` | How thick the line is |
| `lineStyle` | `solid`, `dashed`, `dotted` | `solid` | How the line is drawn |

The value types are exported as `Separator.Thickness` and `Separator.LineStyle`.
