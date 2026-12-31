# Control

`Control` is the base of every pressable control: a `div` laid out like a [`Box`](box.md) but sized from the control
scales. Use it for a custom row or card that acts as a control.

Source: `packages/ds/src/components/control/Control.tsx`.

## Role

- Use `Control.Action` for a custom row or card that a person presses and that `Button` cannot lay out.
- Use `Control.Box` for a label, a chip, or a status that must match the controls beside it but does nothing.
- Use [`Button`](button.md) for a plain command, [`LinkButton`](link-button.md) for navigation, and
  [`Toggle`](toggle.md) for a two-state button. They are built on `Control`.
- Use [`Box`](box.md) for a surface that does not need the control scales.

## Markup

`Control` is a compound component with three parts. `Action` and `Box` render a `div`, and `Field` renders a `div` unless
`render` names another element. `render` swaps the element.

| Part | `data-control` | Notes |
| --- | --- | --- |
| `Action` | `action` | Pressable: pointer, and hover, pressed, focus, and disabled paint |
| `Box` | `box` | Not pressable; the default `variant` is `ghost` |
| `Field` | `field` | A text field: input, textarea, select trigger, combobox input. Paints the `field` variant by default; not pressable |

- Both parts add `data-box="root"` and `data-box-scale="action"`, so the box props read the action scales:
  padding from `--control-inset-*`, gap from `--control-gap-*`, height from `--control-h-*`, and radius from
  `--control-radius-*`.
- `Action` adds `data-action-interactive`.
- The paint, `size`, `shape`, `justify`, `underline`, `flush`, and the `adaptive` and `pill` radius become `data-*`
  attributes. They win over the same attributes in the props you pass.
- Without `variant`, `tone`, and `emphasis`, `Action` is `primary`.
- Without `size` the action takes no preset: set the padding, height, and gap props yourself.
- `Field` sets `data-control-size` from `size`, read from the same set as an action of that size. Without `size` it
  takes the size of its parent, as an OTP slot does inside a sized root.
- `Field` takes `width`, which becomes `data-field-width`.
- A `div` is neither focusable nor announced as pressable. Give `Action` a `role`, a `tabIndex`, and key handlers, or
  swap the element with `render`.
- Disable `Action` with `aria-disabled`.
- `flush` needs a `size` or a padding prop. It does nothing on the `icon` and `text` shapes and is not for an action
  in a group.

## Examples

A card row that acts like a button:

```tsx
import { Control } from '@workspace/ds/control';

<Control.Action
  variant="base"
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
</Control.Action>
```

A chip that matches the height of the buttons beside it:

```tsx
<Control.Box variant="base" size="sm">
  <Dot tone="success" />
  Active
</Control.Box>
```

A pressable row with its own padding and a pill radius. A `div` needs the role and key handling by hand:

```tsx
<Control.Action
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
</Control.Action>
```

## API reference

`Control.Action.Props<Element>` and `Control.Box.Props<Element>` are the same type: the props of `Element` (default
`div`), the `render` prop, the box props below, and the paint props. Every prop is optional.

| Prop | Values | Notes |
| --- | --- | --- |
| `variant` | `primary`, `contrast`, `outline`, `base`, `ghost`, `subtle`, `destructive` | A preset; see [`Button`](button.md) |
| `tone`, `emphasis` | Any surface tone with `contrast`, `control-solid`, `control-soft`, `surface`, `control-ghost`, or `control-subtle` | Replace `variant`; set both |
| `size` | `xs`, `sm`, `md`, `lg` | A preset of height, inset, gap, radius, and text step; a prop below wins over its part |
| `shape` | `default`, `icon`, `text` | A row with its inset, an icon-only square, or the label alone |
| `underline` | `none`, `hover`, `always` | When the label of a `text` shape is underlined; default `none` |
| `flush` | `x`, `start`, `end` | Pulls the action out by its own inline padding; `x` is both sides |
| `glass` | `boolean` | `Control.Action` only: paints the action as glass, from the `action` glass tokens |
| `justify` | `Flex.Justify` | Main-axis alignment of the contents; default center |
| `radius` | See [`Box`](box.md) `radius`, plus `adaptive` and `pill` | `adaptive` rounds concentrically with the box around it; `pill` rounds the ends fully |
| `width` | See [`Box`](box.md) `width` | A step of the `--surface-w-*` scale, or `full` |
| `height` | `xs`, `sm`, `md`, `lg`, `full`, `auto` | A step of `--control-h-*`, 100%, or the height of the content |
| `gap` | `0`, `xs`, `sm`, `md`, `lg` | A step of `--control-gap-*` |
| `p`, `px`, `py`, `pt`, `pb`, `ps`, `pe` | `xxs`, `xs`, `sm`, `md`, `lg` | A step of `--control-inset-*` |
| `m`, `mx`, `my`, `mt`, `mb`, `ms`, `me` | See [`Box`](box.md) margin | A step of `--space-*`, `0`, or `auto`; a margin prop on a side wins over `flush` on that side |

The remaining [`Box`](box.md) props apply, except `divided`.
`Control.Field.Props` takes the props of its `render` element, plus:

| Prop | Values | Notes |
| --- | --- | --- |
| `variant` | `field`, or any `Control.Action` variant | A preset; default `field` |
| `tone`, `emphasis` | As `Control.Action` `tone` and `emphasis` | Replace `variant`; set both |
| `bordered` | `boolean` | Overrides the border the paint draws. `false` keeps its space without the color, as on an action |
| `size` | `xs`, `sm`, `md`, `lg` | The size of the field; the same scale as `Control.Action` `size`. Omitted, it takes the parent's |
| `width` | `hug`, `xs` to `4xl`, `full` | `hug` fits the content; a step fixes the width; omitted, it fills the parent |
| `glass` | `boolean` | Paints the field as glass, from the `field` glass tokens |

The value types are exported as `Control.Size`, `Control.Shape`, `Control.Underline`, `Control.Flush`, `Control.Radius`,
`Control.Height`, `Control.Gap`, and `Control.Padding`.
