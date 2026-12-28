# Text

`Text` is one run of text that follows the type roles of the design system.

Source: `packages/ds/src/components/text/Text.tsx`.

## Role

- Use `Text` for any text that should follow the type roles: size, weight, leading, family, and color.
- Pick the role with `variant`. Without it the text inherits its font and color from the parent.
- Pick the element with `render` so the markup carries the meaning: a heading, a paragraph, a label.
- Use `Label` for a control label outside a form, and [`Field`](field.md) for a label inside one.

## Markup

`Text` is a single component that renders a `span` with `data-text="root"`.

- `variant`, `align`, `overflow`, `italic`, and `numeric` become `data-*` state read by `Text.css`.
- `emphasis` becomes `data-emphasis`, `lineHeight` becomes `data-line-height`, and `tone` becomes `data-paint`.
- A role sets a default `emphasis`: `label-sm` is muted, `description` and `caption` are subtle. An explicit `emphasis` overrides it. The other roles set no emphasis and keep the inherited color.
- `render` swaps the element: `<p />`, `<h1 />` to `<h6 />`, `<label />`, or `<code />`.
  The native props of that element are typed through `Text<'label'>`.
- The `overflow` modes `truncate`, `clamp-*`, and `no-wrap` need a bounded width.
  In a box that grows with its text there is nothing to cut.
- The default `span` is inline, so `truncate` and `align` have no effect on it.
  Render a block element such as `<p />` or `<div />` for them. `clamp-*` sets its own display.

## Examples

A page title and its description:

```tsx
import { Text } from '@workspace/ds/text';

<Stack>
  <Text variant="title-lg" render={<h1 />}>Organizations</Text>
  <Text variant="description" render={<p />}>Manage the organizations you belong to.</Text>
</Stack>
```

A label bound to a control:

```tsx
<Text<'label'> variant="label" render={<label />} htmlFor="name">Name</Text>
```

A tone and a truncated line:

```tsx
<Box maxWidth="md">
  <Text tone="destructive" overflow="truncate" render={<p />}>A long error message that does not fit</Text>
</Box>
```

A column of figures:

```tsx
<Text numeric align="end" render={<p />}>1,234.50</Text>
```

## API reference

`Text.Props<Element>` is the native props of `Element` (default `'span'`) plus the props below.
Every prop is optional.

| Prop | Values | Notes |
| --- | --- | --- |
| `variant` | `display`, `title-lg`, `title-md`, `title-sm`, `subtitle`, `body-lg`, `body`, `body-sm`, `label`, `action`, `action-sm`, `label-sm`, `description`, `caption`, `code`, `field` | The type role; unset inherits |
| `align` | `start`, `center`, `end` | Follows the writing direction |
| `tone` | `base`, `primary`, `destructive`, `success`, `warning`, `info`, or a swatch color such as `blue` | The color family; defaults to `base` |
| `emphasis` | `strong`, `subtle`, `muted` | The color level; `strong` is the main text color |
| `lineHeight` | `none`, `tight`, `snug`, `normal`, `relaxed` | Leading steps 1, 1.25, 1.375, 1.5, 1.625; unset keeps the role's leading |
| `overflow` | `truncate`, `clamp-1`, `clamp-2`, `clamp-3`, `break`, `pre`, `no-wrap` | How long text behaves when it does not fit |
| `italic` | `boolean` | Default `false` |
| `numeric` | `boolean` | Tabular figures; default `false` |
| `render` | An element, or a render callback | Replaces the `span`; an element's props merge with the text's, and a callback receives the merged props and the state |
| `className` and native props | | Passed to the element |

The value types are exported as `Text.Role`, `Text.Align`, `Text.Emphasis`, `Text.LineHeight`, and `Text.Overflow`.
