# Trace

`Trace` is a list of steps, one line each, with their status, such as the actions an agent ran.

Source: `packages/ds/src/components/trace/Trace.tsx`.

## Role

- Use `Trace` for a log of steps that ran, run, or wait.
- Use [`Tree`](tree.md) for nested rows with keyboard navigation.
- Use [`Collapsible`](collapsible.md) for one region that opens and is not a step.

## Markup

`Trace` is a compound component with eight parts. It has no stylesheet.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | [`Stack`](stack.md) | The list of lines |
| `Line` | [`Stack`](stack.md) as [`Text`](text.md) | One step, horizontal |
| `Icon` | [`Stack`](stack.md) as [`Text`](text.md) | The mark of the line, with `aria-hidden` |
| `Title` | [`Text`](text.md) | The name of the step; truncates |
| `Description` | [`Text`](text.md) | A quiet figure, such as a duration |
| `Collapsible` | `Collapsible.Root` | A line that opens to show details |
| `CollapsibleTrigger` | `Collapsible.Trigger` | A ghost [`TextButton`](text-button.md) |
| `CollapsibleContent` | `Collapsible.Panel` | A [`Box`](box.md) with `pt="xs"` |

- Each part has `data-trace` set to `root`, `line`, `icon`, `title`, `description`, `collapsible`,
  `collapsible-trigger`, or `collapsible-content`.
- `Line` adds `data-status` and `data-emphasis` when those props are set.
- `Icon` holds an [`Icon`](icon.md) or a [`Spinner`](spinner.md).

| Line | Effect |
| --- | --- |
| `status="running"` | `Title` shimmers (`data-shimmer`) |
| `status="error"` | The line takes the destructive tone |
| `status="pending"` | Sets `data-status` only; the text looks like a finished line |
| `emphasis="quiet"` | The icon is muted, for a step that only reads |
| `emphasis="strong"` | The icon takes the warning tone and the title a heavier role, for a step that cannot be undone |

- An `error` line keeps its own tone and title role, whatever the `emphasis`.
- `Line` asks its `Text` for the `muted` level when pending and `subtle` otherwise, but neither shows: the line's
  `data-emphasis` attribute replaces the one of the `Text`.
- `emphasis` on `Line` is not a text level. It changes the icon and the title as the table shows.
- Mark a pending step with its icon or the `Title` text.
- The icon is hidden from assistive technology, so say a failure or a pending step in the `Title`.
- `render` on `Line` replaces the `Text`, and with it the tone of the line.
- To make a line act, wrap it in a [`LinkButton`](link-button.md), a `Dialog.Trigger` from [`Dialog`](dialog.md), or a
  `Drawer.Trigger` from [`Drawer`](drawer.md).
- For details under a line, put the `Line` and a `Collapsible.Icon` in `CollapsibleTrigger`, and put a
  `Collapsible.Guide` in `CollapsibleContent`. The guide runs through the center of the `Trace.Icon`.

## Examples

Steps with each status:

```tsx
import { Icon } from '@workspace/ds/icon';
import { Spinner } from '@workspace/ds/spinner';
import { Trace } from '@workspace/ds/trace';

<Trace.Root>
  <Trace.Line>
    <Trace.Icon>
      <Icon name="circle-check" />
    </Trace.Icon>
    <Trace.Title>Ran pnpm install</Trace.Title>
    <Trace.Description>14s</Trace.Description>
  </Trace.Line>
  <Trace.Line status="error">
    <Trace.Icon>
      <Icon name="triangle-alert" />
    </Trace.Icon>
    <Trace.Title>Failed to run pnpm lint</Trace.Title>
  </Trace.Line>
  <Trace.Line status="running">
    <Trace.Icon>
      <Spinner />
    </Trace.Icon>
    <Trace.Title>Running pnpm build</Trace.Title>
  </Trace.Line>
  <Trace.Line status="pending">
    <Trace.Icon>
      <Icon name="square" />
    </Trace.Icon>
    <Trace.Title>Run pnpm test</Trace.Title>
  </Trace.Line>
</Trace.Root>
```

A step that opens its output:

```tsx
import { Collapsible } from '@workspace/ds/collapsible';
import { Text } from '@workspace/ds/text';

<Trace.Collapsible>
  <Trace.CollapsibleTrigger>
    <Trace.Line>
      <Trace.Icon>
        <Icon name="terminal" />
      </Trace.Icon>
      <Trace.Title>Ran node --version</Trace.Title>
    </Trace.Line>
    <Collapsible.Icon />
  </Trace.CollapsibleTrigger>
  <Trace.CollapsibleContent>
    <Collapsible.Guide>
      <Text variant="caption">v24.18.0</Text>
    </Collapsible.Guide>
  </Trace.CollapsibleContent>
</Trace.Collapsible>
```

A step that is a link:

```tsx
import { LinkButton } from '@workspace/ds/link-button';

<LinkButton href="/files/docs">
  <Trace.Line>
    <Trace.Icon>
      <Icon name="file-text" />
    </Trace.Icon>
    <Trace.Title>Read docs.ts</Trace.Title>
  </Trace.Line>
</LinkButton>
```

## API reference

### Trace.Line

`Trace.Line.Props` is [`Stack.Props`](stack.md) plus the props below. Every prop is optional.

| Prop | Values | Notes |
| --- | --- | --- |
| `status` | `running`, `error`, `pending` | Unset is a finished step |
| `emphasis` | `quiet`, `strong` | See the table above |

The value types are exported as `Trace.Status` and `Trace.Emphasis`.

### Other parts

| Part | Props |
| --- | --- |
| `Trace.Root`, `Trace.Icon` | `Stack.Props` |
| `Trace.Title`, `Trace.Description` | `Text.Props` |
| `Trace.Collapsible` | [`Collapsible.Root.Props`](collapsible.md) |
| `Trace.CollapsibleTrigger` | [`Collapsible.Trigger.Props`](collapsible.md); `render` replaces the `TextButton` |
| `Trace.CollapsibleContent` | [`Collapsible.Panel.Props`](collapsible.md); `render` replaces the `Box` |
