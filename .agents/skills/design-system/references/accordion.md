# Accordion

`Accordion` is a stack of related sections, each with a trigger that opens one panel.

Source: `packages/ds/src/components/accordion/Accordion.tsx`.

## Role

- Use `Accordion` for several related sections, such as groups of settings.
- Use [`Collapsible`](collapsible.md) for one standalone region.
- Use [`Tabs`](tabs.md) to switch between peer views.

## Markup

`Accordion` is a compound component with eight parts, built on the Base UI accordion.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`Stack`](stack.md) | A `gap` of `sm` |
| `Item` | [`Stack`](stack.md) | One section, with no gap |
| `Header` | `<h3>` | The heading of an item; holds the `Trigger` |
| `Trigger` | [`TextButton`](text-button.md) | `ghost`, full width, its content spread apart |
| `Icon` | [`Icon`](icon.md) | A `chevron-down` that turns while the panel is open |
| `Panel` | `<div>` | Animates its height |
| `Guide` | `Guide.Content` | The panel content with a guide line along its start edge |
| `Separator` | [`Separator`](separator.md) | A line between two items |

- Each part has `data-accordion` set to `root`, `item`, `header`, `trigger`, `icon`, `guide`, or `separator`.
  `Panel` has `content`.
- Base UI sets `data-open` on an open item, its header, and its panel, and `data-panel-open` on its trigger.
  A disabled item gets `data-disabled`.
- Items have no border. Place a `Separator` between them, or a `Guide` in each panel.
- The panel animates its height to `0`, so put block spacing on an element inside it.
- `--accordion-icon-open-rotate` on the icon sets its turn, `180deg` by default.
- The guide runs through the center of a `Guide.Anchor` in the trigger, else along the start edge of the content.

## Examples

Two sections with a separator:

```tsx
import { Accordion } from '@workspace/ds/accordion';
import { Text } from '@workspace/ds/text';

<Accordion.Root defaultValue={['build']}>
  <Accordion.Item value="build">
    <Accordion.Header>
      <Accordion.Trigger>
        Build settings
        <Accordion.Icon />
      </Accordion.Trigger>
    </Accordion.Header>
    <Accordion.Panel>
      <Text variant="description">Output directory dist.</Text>
    </Accordion.Panel>
  </Accordion.Item>
  <Accordion.Separator />
  <Accordion.Item value="domains">
    <Accordion.Header>
      <Accordion.Trigger>
        Domains
        <Accordion.Icon />
      </Accordion.Trigger>
    </Accordion.Header>
    <Accordion.Panel>
      <Accordion.Guide>
        <Text variant="description">Attach a custom domain.</Text>
      </Accordion.Guide>
    </Accordion.Panel>
  </Accordion.Item>
</Accordion.Root>
```

Several items open at once, with controlled state:

```tsx
<Accordion.Root multiple value={open} onValueChange={setOpen}>
  {items}
</Accordion.Root>
```

## API reference

### Accordion.Root

`Accordion.Root.Props` is the Base UI accordion root props.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `value` | array of item values | unset | The open items, controlled |
| `defaultValue` | array of item values | unset | The items open at first |
| `onValueChange` | `(value, eventDetails) => void` | unset | Receives the open items |
| `multiple` | `boolean` | `false` | Lets several items stay open |
| `disabled` | `boolean` | `false` | Disables every item |
| `keepMounted` | `boolean` | `false` | Keeps closed panels in the DOM |
| `hiddenUntilFound` | `boolean` | `false` | Lets the page search of the browser open a panel |

`value` and `defaultValue` are arrays, also without `multiple`.

### Other parts

| Part | Props |
| --- | --- |
| `Accordion.Item` | Base UI item props: `value`, `disabled`, `onOpenChange` |
| `Accordion.Header` | Base UI header props |
| `Accordion.Trigger` | Base UI trigger props; `render` replaces the `TextButton` |
| `Accordion.Panel` | Base UI panel props, with `keepMounted` and `hiddenUntilFound` |
| `Accordion.Icon` | `Icon.Props`; `name` defaults to `chevron-down` |
| `Accordion.Guide` | `Guide.Content.Props`; `ps` sets the space beside the line, `md` by default |
| `Accordion.Separator` | [`Separator`](separator.md) props |
