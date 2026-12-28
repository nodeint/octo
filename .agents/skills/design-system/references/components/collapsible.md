# Collapsible

`Collapsible` is one region of secondary content that opens and closes with a height animation.

Source: `packages/ds/src/components/collapsible/Collapsible.tsx`.

## Role

- Use `Collapsible` for one region, such as the details under a summary.
- Use [`Accordion`](accordion.md) for several related sections.
- Use [`Tree`](tree.md) for nested rows, and [`Tabs`](tabs.md) to switch between peer views.

## Markup

`Collapsible` is a compound component with five parts, built on the Base UI collapsible.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`Stack`](stack.md) | No gap |
| `Trigger` | `<button>` | No skin; pass `render` to give it one |
| `Icon` | [`Icon`](icon.md) | A `chevron-down` that turns while the panel is open |
| `Panel` | [`Box`](box.md) | Animates its height |
| `Guide` | `Guide.Content` | The panel content with a guide line along its start edge |

- Each part has `data-collapsible` set to `root`, `trigger`, `icon`, `panel`, or `guide`.
- Base UI sets `data-panel-open` on the trigger while the panel is open, and `data-open` or `data-closed` on the
  root and the panel.
- Pass the trigger a [`Button`](button.md) or a [`TextButton`](text-button.md) through `render`.
- The panel animates its height to `0`, so put block padding and borders on an element inside it.
  A `gap` on the root would jump when the panel mounts.
- `--collapsible-icon-open-rotate` on the icon sets its turn, `180deg` by default. Use `90deg` with `chevron-right`.
- The guide runs through the center of a `Guide.Anchor` in the trigger, else along the start edge of the content.

## Examples

A button that opens details:

```tsx
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Collapsible } from '@workspace/ds/collapsible';
import { Text } from '@workspace/ds/text';

<Collapsible.Root>
  <Collapsible.Trigger render={<Button variant="outline" />}>
    Deployment details
    <Collapsible.Icon />
  </Collapsible.Trigger>
  <Collapsible.Panel>
    <Box pt="sm">
      <Text variant="description">Region Singapore.</Text>
    </Box>
  </Collapsible.Panel>
</Collapsible.Root>
```

Controlled state, with a guide line:

```tsx
import { TextButton } from '@workspace/ds/text-button';

<Collapsible.Root open={open} onOpenChange={setOpen}>
  <Collapsible.Trigger render={<TextButton variant="ghost" />}>
    <Collapsible.Icon />
    Release notes
  </Collapsible.Trigger>
  <Collapsible.Panel>
    <Collapsible.Guide>
      <Box py="sm">
        <Text>Reports open with the last date range.</Text>
      </Box>
    </Collapsible.Guide>
  </Collapsible.Panel>
</Collapsible.Root>
```

## API reference

### Collapsible.Root

`Collapsible.Root.Props` is the Base UI collapsible root props. `render` replaces the `Stack`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `open` | `boolean` | unset | Controls the panel |
| `defaultOpen` | `boolean` | `false` | The initial state |
| `onOpenChange` | `(open, eventDetails) => void` | unset | Receives the requested state |
| `disabled` | `boolean` | `false` | Disables the trigger and keeps the state |

### Other parts

| Part | Props |
| --- | --- |
| `Collapsible.Trigger` | Base UI trigger props |
| `Collapsible.Panel` | Base UI panel props; `keepMounted`, `hiddenUntilFound`, and `render` |
| `Collapsible.Icon` | `Icon.Props`; `name` defaults to `chevron-down` |
| `Collapsible.Guide` | `Guide.Content.Props`; `ps` sets the space beside the line, `md` by default |
