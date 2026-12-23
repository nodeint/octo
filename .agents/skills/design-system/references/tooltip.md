# Tooltip

`Tooltip` is a short label that appears on hover or focus of its trigger, such as the name of an icon-only button.

Source: `packages/ds/src/components/tooltip/Tooltip.tsx`.

## Role

- Use `Tooltip` for a short, non-interactive label, such as the name of an icon button or its keyboard shortcut.
- Use [`Popover`](popover.md) for content the reader can interact with.
- Do not hide information the reader needs in a tooltip: touch devices have no hover.

## Markup

`Tooltip` is a compound component built on the Base UI tooltip. Assemble `Root`, a `Trigger`, and in a `Portal` a
`Positioner` that holds a `Popup` and, in it, a `Content` with an `Arrow` last.

| Part | Renders | Notes |
| --- | --- | --- |
| `Provider` | No element | Shares the open delay among tooltips |
| `Root` | No element | Holds the open state |
| `Trigger` | Base UI tooltip trigger (`button`) | Opens the tooltip on hover or focus; pass `render` to paint it |
| `Portal` | Base UI portal | Moves the popup to the end of the page |
| `Positioner` | Base UI positioner | Places the popup against the trigger |
| `Popup` | Base UI popup | The floating element |
| `Content` | [`Box`](box.md) | The label, inverted against the page |
| `Arrow` | Base UI arrow | The tip toward the trigger |

- Each part except `Provider` and `Root` has `data-tooltip` set to `trigger`, `portal`, `positioner`, `popup`,
  `content`, or `arrow`. `Positioner` and `Popup` also have `data-popup`.
- `Content` is a flex row, at most `--surface-w-lg` wide, with the `sm` body text. Put text in it, and a
  [`Kbd.Root`](kbd.md) for a key hint.
- The `Positioner` keeps the arrow off the rounded corners of the `Content`. It measures the corner radius and the
  arrow size, unless `arrowPadding` is set. A `ref` on the `Positioner` still works.
- Base UI sets `data-side` on the arrow, and `data-popup-open` on the trigger while the tooltip is open.
- A disabled button receives no hover. Make the `Trigger` a wrapper element, such as a [`Box`](box.md) through
  `render`, and put the button inside it.
- An icon-only trigger still needs its own `aria-label`; the tooltip does not name it.

## Examples

A tooltip on a button:

```tsx
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Tooltip } from '@workspace/ds/tooltip';

<Tooltip.Root>
  <Tooltip.Trigger render={<Button variant="outline" />}>Hover</Tooltip.Trigger>
  <Tooltip.Portal>
    <Tooltip.Positioner>
      <Tooltip.Popup>
        <Tooltip.Content>
          Add to library
          <Tooltip.Arrow />
        </Tooltip.Content>
      </Tooltip.Popup>
    </Tooltip.Positioner>
  </Tooltip.Portal>
</Tooltip.Root>
```

An icon-only button whose label names a shortcut, opening below:

```tsx
import { Icon } from '@workspace/ds/icon';
import { Kbd } from '@workspace/ds/kbd';

<Tooltip.Root>
  <Tooltip.Trigger render={<Button variant="outline" size="sm" shape="icon" aria-label="Info" />}>
    <Icon name="info" />
  </Tooltip.Trigger>
  <Tooltip.Portal>
    <Tooltip.Positioner side="bottom">
      <Tooltip.Popup>
        <Tooltip.Content>
          Show details
          <Kbd.Root>⌘I</Kbd.Root>
          <Tooltip.Arrow />
        </Tooltip.Content>
      </Tooltip.Popup>
    </Tooltip.Positioner>
  </Tooltip.Portal>
</Tooltip.Root>
```

A tooltip on a disabled button, through a wrapper that takes the hover:

```tsx
<Tooltip.Root>
  <Tooltip.Trigger render={<Box />}>
    <Button variant="outline" disabled>Disabled</Button>
  </Tooltip.Trigger>
  {/* Portal, Positioner, Popup, and Content as above */}
</Tooltip.Root>
```

Several tooltips that share one delay:

```tsx
<Tooltip.Provider delay={400}>
  {/* Tooltip.Root elements */}
</Tooltip.Provider>
```

## API reference

### Tooltip.Provider

`Tooltip.Provider.Props` is the Base UI tooltip provider props.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `delay` | `number` | `0` | Milliseconds before a tooltip opens |

### Tooltip.Positioner

`Tooltip.Positioner.Props` is the Base UI tooltip positioner props, including `anchor`. These defaults differ from
Base UI.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `side` | `top`, `bottom`, `left`, `right`, `inline-start`, `inline-end` | `top` | Where the popup opens |
| `align` | `start`, `center`, `end` | `center` | Alignment against the trigger |
| `sideOffset` | `number` or Base UI offset function | `4` | Gap to the trigger; the arrow's reach must not exceed it |
| `alignOffset` | `number` or Base UI offset function | `0` | Shift along the alignment axis |
| `arrowPadding` | `number` | Measured | The distance the arrow keeps from the ends of its edge |

A popup flips to the opposite side when the viewport has no room.

### Other parts

| Part | Props |
| --- | --- |
| `Tooltip.Root` | Base UI tooltip root props: `open`, `defaultOpen`, `onOpenChange`, and the rest |
| `Tooltip.Trigger` | Base UI tooltip trigger props |
| `Tooltip.Portal`, `Tooltip.Popup`, `Tooltip.Arrow` | Base UI tooltip props of the part |
| `Tooltip.Content` | The native `div` props |

Each part exports its props as `Tooltip.<Part>.Props`.
