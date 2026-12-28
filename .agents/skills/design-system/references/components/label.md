# Label

`Label` is a native `<label>` for a control that is not part of a form.

Source: `packages/ds/src/components/label/Label.tsx`. There is no story file.

## Role

- Use `Label` to name a standalone control, such as a [`Switch`](switch.md) or [`Checkbox`](checkbox.md) outside a form.
- Inside a form, use [`Field`](field.md), which carries the label, description, and error.

## Markup

- Connect it to its control with `htmlFor` and the control's `id`, or wrap the control in it.
- It is `display: flex`, aligns its children on the center, and is not selectable.
- It has no size, tone, or variant props. Put text styling on a [`Text`](text.md) child.

## Examples

```tsx
import { Label } from '@workspace/ds/label';
import { Switch } from '@workspace/ds/switch';

<Label htmlFor="notify">Notifications</Label>
<Switch.Root id="notify" />
```

## API reference

`Label.Props` is the native `label` props. There are no others.
