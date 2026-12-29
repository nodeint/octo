# Action

`Action` is the base of every pressable control: a `div` laid out like a [`Box`](box.md) but sized from the control
scales. Use it for a custom row or card that acts as a control.

Source: `packages/ds/src/components/action/Action.tsx`.

## Role

- Use `Action.Root` for a custom row or card that a person presses and that `Button` cannot lay out.
- Use `Action.Box` for a label, a chip, or a status that must match the controls beside it but does nothing.
- Use [`Button`](button.md) for a plain command, [`LinkButton`](link-button.md) for navigation, and
  [`Toggle`](toggle.md) for a two-state button. They are built on `Action`.
- Use [`Box`](box.md) for a surface that does not need the control scales.

## Markup

`Action` is a compound component with two parts. Both render a `div`, and `render` swaps the element.

| Part | `data-action` | Notes |
| --- | --- | --- |
| `Root` | `root` | Pressable: pointer, touch target, and hover, pressed, focus, and disabled paint |
| `Box` | `box` | Not pressable; the default `variant` is `ghost` |

- Both parts add `data-box="root"` and `data-box-scale="action"`, so the box props read the action scales:
  padding from `--action-inset-*`, gap from `--control-gap-*`, height from `--control-h-*`, and radius from
  `--action-radius-*`.
- `Root` adds `data-action-interactive`.
- The paint, `size`, `shape`, `justify`, `underline`, `flush`, and the `adaptive` and `pill` radius become `data-*`
  attributes. They win over the same attributes in the props you pass.
- Without `variant`, `tone`, and `emphasis`, `Root` is `primary`.
- Without `size` the action takes no preset: set the padding, height, and gap props yourself.
- A `div` is neither focusable nor announced as pressable. Give `Root` a `role`, a `tabIndex`, and key handlers, or
  swap the element with `render`.
- Disable `Root` with `aria-disabled`.
- `flush` needs a `size` or a padding prop. It does nothing on the `icon` and `text` shapes and is not for an action
  in a group.

## Examples

A card row that acts like a button:

```tsx
import { Action } from '@workspace/ds/action';

<Action.Root
  variant="secondary"
  size="lg"
  role="button"
  tabIndex={0}
  onClick={open}
  onKeyDown={(event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      open();
    }
  }}
>
  <Media><Icon name="calendar" /></Media>
  <Text>Open calendar</Text>
</Action.Root>
```

A chip that matches the height of the buttons beside it:

```tsx
<Action.Box variant="secondary" size="sm">
  <Dot tone="success" />
  Active
</Action.Box>
```

A pressable row with its own padding and a pill radius. A `div` needs the role and key handling by hand:

```tsx
<Action.Root
  variant="outline"
  px="md"
  height="lg"
  radius="pill"
  justify="space-between"
  role="button"
  tabIndex={0}
  onClick={openFilter}
  onKeyDown={(event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openFilter();
    }
  }}
>
  <Text>Filter</Text>
  <Icon name="chevron-down" />
</Action.Root>
```

## API reference

`Action.Root.Props<Element>` and `Action.Box.Props<Element>` are the same type: the props of `Element` (default
`div`), the `render` prop, the box props below, and the paint props. Every prop is optional.

| Prop | Values | Notes |
| --- | --- | --- |
| `variant` | `primary`, `contrast`, `outline`, `secondary`, `ghost`, `subtle`, `destructive`, `glass` | A preset; see [`Button`](button.md) |
| `tone`, `emphasis` | Any surface tone with `contrast`, `solid`, `solid-subtle`, `surface`, `ghost`, or `ghost-subtle` | Replace `variant`; set both |
| `material` | `solid` (default), `frost`, `glass` | The translucent level of the fill; beside `variant` it overrides the preset's material |
| `size` | `xs`, `sm`, `md`, `lg` | A preset of height, inset, gap, radius, and text step; a prop below wins over its part |
| `shape` | `default`, `icon`, `text` | A row with its inset, an icon-only square, or the label alone |
| `underline` | `none`, `hover`, `always` | When the label of a `text` shape is underlined; default `none` |
| `flush` | `x`, `start`, `end` | Pulls the action out by its own inline padding; `x` is both sides |
| `justify` | `Flex.Justify` | Main-axis alignment of the contents; default center |
| `radius` | See [`Box`](box.md) `radius`, plus `adaptive` and `pill` | `adaptive` rounds concentrically with the box around it; `pill` rounds the ends fully |
| `width` | See [`Box`](box.md) `width` | A step of the `--surface-w-*` scale, or `full` |
| `height` | `xs`, `sm`, `md`, `lg`, `full`, `auto` | A step of `--control-h-*`, 100%, or the height of the content |
| `gap` | `0`, `xs`, `sm`, `md`, `lg` | A step of `--control-gap-*` |
| `p`, `px`, `py`, `pt`, `pb`, `ps`, `pe` | `xxs`, `xs`, `sm`, `md`, `lg` | A step of `--action-inset-*` |
| `m`, `mx`, `my`, `mt`, `mb`, `ms`, `me` | See [`Box`](box.md) margin | A step of `--space-*`, `0`, or `auto`; a margin prop on a side wins over `flush` on that side |

The remaining [`Box`](box.md) props apply, except `divided`.
The value types are exported as `Action.Size`, `Action.Shape`, `Action.Underline`, `Action.Flush`, `Action.Radius`,
`Action.Height`, `Action.Gap`, and `Action.Padding`.
