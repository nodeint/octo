# Banner

`Banner` is a page-level callout that states a status or raises an alert, with optional media, text, and actions.

Source: `packages/ds/src/components/banner/Banner.tsx`.

## Role

- Use `Banner` for a message about the page or a region that stays until the cause is resolved, such as a failed
  payment or a read-only mode.
- Use [`Toast`](toast.md) for a brief notification that dismisses itself.
- Use [`Empty`](empty.md) for a region with nothing to show.
- Use [`Header`](header.md) alone for a plain title row with no tone.

## Markup

`Banner` is a compound component with seven parts. Each is a [`Header`](header.md) part with a `data-banner`
attribute.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `Header.Root` | Paints and frames the banner; sets `role` from `variant` |
| `Media` | `Header.Media` | A leading tile painted in the banner's tone |
| `Icon` | `Header.Icon` | A bare glyph, centered on the first line of the title |
| `Content` | `Header.Content` | The text column |
| `Title` | `Header.Title` | The title |
| `Description` | `Header.Description` | The description |
| `Action` | `Header.Action` | A group of buttons that never shrinks |

- Each part has `data-banner` set to `root`, `media`, `icon`, `content`, `title`, `description`, or `action`.
- `Root` adds `data-variant`. It is full width, padded and rounded by `size`, and bordered unless `bordered` is
  `false`.
- The `role` follows the variant: `base`, `warning`, and `destructive` are `alert`, which interrupts a screen
  reader. `primary`, `info`, and `success` are `status`, which waits its turn.
- `tone` replaces the paint the variant implies, but not the `role`.
- `Media` reads the banner's tone, so it paints a solid chip in the same hue. Pass `emphasis` to change it.
- The banner sets no color, type, or layout of its own. See [`Header`](header.md) for the row layout.

## Examples

A warning with an icon, text, and an action:

```tsx
import { Banner } from '@workspace/ds/banner';

<Banner.Root variant="warning">
  <Banner.Icon><Icon name="triangle-alert" /></Banner.Icon>
  <Banner.Content>
    <Banner.Title>Your trial ends in 3 days</Banner.Title>
    <Banner.Description>Add a payment method to keep your projects.</Banner.Description>
  </Banner.Content>
  <Banner.Action><Button size="sm">Add payment</Button></Banner.Action>
</Banner.Root>
```

A compact success message with a media chip:

```tsx
<Banner.Root variant="success" size="sm">
  <Banner.Media size="sm"><Icon name="circle-check" /></Banner.Media>
  <Banner.Content>
    <Banner.Title>Changes published</Banner.Title>
  </Banner.Content>
</Banner.Root>
```

A custom callout in a swatch hue, without a border:

```tsx
<Banner.Root tone="purple" bordered={false}>
  <Banner.Content>
    <Banner.Title>New: scheduled exports</Banner.Title>
  </Banner.Content>
</Banner.Root>
```

## API reference

### Banner.Root

`Banner.Root.Props` is `div` props plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `base`, `primary`, `info`, `success`, `warning`, `destructive` | `base` | Picks the tone and the `role` |
| `tone` | `SwatchTone` | The variant's tone | A swatch hue for a custom callout |
| `size` | `sm`, `md` | `md` | The type set, the padding, and the radius |
| `emphasis` | `SurfaceEmphasis` | `control-soft` | How the banner paints in its tone |
| `bordered` | `boolean` | `true` | Draws the border |

### Banner.Media

`Banner.Media.Props` is `Header.Media.Props` without `variant`, `tone`, and `emphasis`, plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `emphasis` | `SurfaceEmphasis` | `control-solid` | How the media paints in the banner's tone |
| `radius` | `adaptive`, `none` | `adaptive` | See [`Media`](media.md) |

### Other parts

| Part | Props |
| --- | --- |
| `Banner.Icon` | `Header.Icon.Props` |
| `Banner.Content` | `Header.Content.Props` |
| `Banner.Title` | `Header.Title.Props` |
| `Banner.Description` | `Header.Description.Props` |
| `Banner.Action` | `Header.Action.Props` |

The value types are exported as `Banner.Size` and `Banner.Variant`.
