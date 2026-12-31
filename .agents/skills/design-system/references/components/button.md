# Button

`Button` is a filled or bordered command: submit, save, delete.

Source: `packages/ds/src/components/button/Button.tsx`.

## Role

- Use `Button` for a command. For a quiet command with no fill and no border use [`TextButton`](text-button.md);
  for navigation use [`LinkButton`](link-button.md).
- Related actions joined edge to edge are [`ButtonGroup`](button-group.md); a two-state button is [`Toggle`](toggle.md).

## Markup

`Button` renders a native `<button type="button">` through [`Control`](control.md),
so it never submits a form unless `type="submit"`.

- Content is phrasing content with no interactive descendants.
- An icon-only button (`shape="icon"`) needs `aria-label`.
- Disable it with native `disabled`, not `aria-disabled`: `aria-disabled` only paints the state and does not stop
  Enter or Space from running `onClick`.
- A toggle-style button sets `aria-pressed`.

## Variants

`variant` picks a preset; default `primary`. Alternatively pass an approved `tone` and `emphasis` pair, never both.

| `variant` | Tone | Emphasis | Use for |
| --- | --- | --- | --- |
| `primary` | `primary` | `control-solid` | The main action of a view |
| `contrast` | `base` | `contrast` | A high-contrast alternative to primary |
| `base` | `base` | `control-soft` | A supporting action |
| `outline` | `base` | `control-ghost`, bordered | A bordered supporting action |
| `ghost` | `base` | `control-ghost` | A low-emphasis action with no border |
| `subtle` | `base` | `control-subtle` | The quietest action |
| `destructive` | `destructive` | `control-soft` | A destructive action |

Approved `tone` and `emphasis` pairs:

- `primary` with `control-solid`.
- `base` with `control-soft`, `control-ghost`, `control-subtle`, or `contrast`.
- `destructive` with `control-soft` or `control-ghost`.

## Examples

```tsx
import { Button } from '@workspace/ds/button';

<Button>Save</Button>
<Button variant="outline" size="sm">Cancel</Button>
<Button variant="destructive" disabled>Delete</Button>
<Button shape="icon" variant="ghost" aria-label="Close"><Icon name="x" /></Button>
```

## API reference

`Button.Props` is the Base UI button props plus the props below. Every prop is optional.

| Prop | Values | Notes |
| --- | --- | --- |
| `variant` | See Variants | Default `primary` |
| `tone`, `emphasis` | Approved pairs | Replace `variant` |
| `size` | `xs`, `sm`, `md`, `lg` | Height, padding, gap, radius, icon size, text step; default `md` |
| `shape` | `default`, `icon` | `icon` is a square of the control height; default `default` |
| `radius` | `adaptive` | `adaptive` rounds concentrically with the surrounding `Box`; `pill` rounds the ends fully (an icon button is a circle) |
| `bordered` | `boolean` | Draws the border in the paint color; `false` removes a preset's border |
| `flush` | [`Control.Flush`](control.md) | Pulls the button out by its own inline padding |
| `flex` | `FlexItem` | Flex item sizing inside a flex container |
| `justify` | `Flex.Justify` | Main-axis alignment of the contents; default center |
| `render` and native props | | Passed to the element |

The value types are exported as `Button.Size`, `Button.Shape`, `Button.Radius`, and `Button.Flush`.
