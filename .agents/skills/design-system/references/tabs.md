# Tabs

`Tabs` switches between peer views of one page, with a row or column of tabs and a panel for each.

Source: `packages/ds/src/components/tabs/Tabs.tsx`.

## Role

- Use `Tabs` for views that share one place on the page and that a person switches between.
- Use [`Breadcrumb`](breadcrumb.md) for the path to the current page.
- Use [`ToggleGroup`](toggle-group.md) to choose a value or a mode, with no panels.

## Markup

`Tabs` is a compound component built on the Base UI tabs, with six parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `<div>` | Owns the active value and the `orientation` |
| `List` | `<div>` | The row or column of tabs |
| `ListFrame` | `<div>` | A [`Scrollable.Root`](scrollable.md) for a list that scrolls |
| `Indicator` | `<span>` | The mark behind the active tab |
| `Tab` | `<button>` | An [`Action.Root`](action.md) with `variant="ghost"` |
| `Panel` | `<div>` | The content of one tab |

- Each part has `data-tabs` set to `root`, `list`, `list-frame`, `indicator`, `tab`, or `panel`.
- `Root` and `Tab` follow the Base UI state attributes, such as `data-orientation` and `data-active`.
- `List` adds `data-variant`, `data-track`, `data-line-side`, and `data-full-width`. The list is as tall as its tabs.
- `List` and `ListFrame` are `segmented` [`ControlGroup`](control-group.md) roots and carry its `data-control-group`
  attributes. `ListFrame` has no `role`.
- `Tab` takes the action size of its list, so `size` is set on the `List`, not on a tab.
- Put a `Tabs.Indicator` first in a `List`, so it sits behind the tabs.
- A `Tab` and a `Panel` match by `value`. A `Tab` takes `disabled`; a disabled first tab is not selected at first.
- Without `defaultValue`, the implicit value is `0`. If no tab has that value or it is disabled, an uncontrolled root
  falls back to the first enabled tab, or `null` when none is enabled. Give a `value` to every tab and set
  `defaultValue` to an enabled one.
- An explicit `defaultValue` or `value` that names a disabled tab selects it on mount. A controlled `value` is the
  caller's to keep valid. Server rendering cannot know which tabs are disabled, so set `defaultValue` or `value` to an
  enabled tab there.
- `Root` sets the `orientation` that the list and `ListFrame` follow. On a vertical `line` list, `lineSide` puts the
  line at the `start` or `end` side.
- `Tab` is a native button. Arrow keys move among tabs, and `activateOnFocus` on the `List` selects a tab as focus
  reaches it. Focus loops by default.
- To scroll a list that overflows, render the `List` as the viewport of a `ListFrame`. See Examples.
- A vertical list scrolls only inside a parent with a definite height.

## Examples

A list with a panel for each tab:

```tsx
import { Tabs } from '@workspace/ds/tabs';
import { Text } from '@workspace/ds/text';

<Tabs.Root defaultValue="overview">
  <Tabs.List>
    <Tabs.Indicator />
    <Tabs.Tab value="overview">Overview</Tabs.Tab>
    <Tabs.Tab value="analytics">Analytics</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="overview"><Text>Overview content</Text></Tabs.Panel>
  <Tabs.Panel value="analytics"><Text>Analytics content</Text></Tabs.Panel>
</Tabs.Root>
```

A small list with an underline, as a vertical column:

```tsx
<Tabs.Root defaultValue="account" orientation="vertical">
  <Tabs.List variant="line" size="sm" lineSide="start">
    <Tabs.Indicator />
    <Tabs.Tab value="account">Account</Tabs.Tab>
    <Tabs.Tab value="password">Password</Tabs.Tab>
  </Tabs.List>
</Tabs.Root>
```

A list that scrolls, with arrows at its ends. The frame and the list share `variant`, `size`, `track`, and `lineSide`:

```tsx
import { Icon } from '@workspace/ds/icon';
import { Scrollable } from '@workspace/ds/scrollable';

<Tabs.Root defaultValue="t1">
  <Tabs.ListFrame variant="line">
    <Scrollable.Arrow edge="start"><Icon name="chevron-left" size="sm" /></Scrollable.Arrow>
    <Scrollable.Viewport
      render={(
        <Tabs.List variant="line">
          <Tabs.Indicator />
          {sections.map((section) => (
            <Tabs.Tab key={section.id} value={section.id}>{section.name}</Tabs.Tab>
          ))}
        </Tabs.List>
      )}
    />
    <Scrollable.Arrow edge="end"><Icon name="chevron-right" size="sm" /></Scrollable.Arrow>
  </Tabs.ListFrame>
</Tabs.Root>
```

## API reference

### Tabs.Root

`Tabs.Root.Props` is the Base UI `Tabs.Root` props. `render` defaults to `<div />`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `value` | Any value, or `null` | unset | The active tab when controlled; `null` activates none |
| `defaultValue` | Any value, or `null` | `0` | The active tab when not controlled; falls back to the first enabled tab if missing or disabled |
| `onValueChange` | `(value, eventDetails) => void` | unset | Called as the value changes |
| `orientation` | `horizontal`, `vertical` | `horizontal` | The axis of the list |

### Tabs.List

`Tabs.List.Props` is the Base UI `Tabs.List` props plus the props below. `render` defaults to `<div />`.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `default`, `line`, `filled` | `default` | The paint of the list and its indicator |
| `size` | `sm`, `md` | `md` | The size of the tabs; the list is as tall as they are |
| `track` | `boolean` | `true` | Whether the `line` variant draws the line under the indicator; ignored by others |
| `lineSide` | `start`, `end` | `end` | The side of a vertical `line` list that holds the line |
| `fullWidth` | `boolean` | `false` | Stretches the list and shares the width evenly among the tabs |
| `activateOnFocus` | `boolean` | `false` | Selects a tab as arrow keys focus it |
| `loopFocus` | `boolean` | `true` | Loops focus past the last tab |

### Tabs.ListFrame

`Tabs.ListFrame.Props` is `Scrollable.Root.Props` plus the props below.

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `variant`, `size`, `track`, `lineSide` | As `Tabs.List` | As `Tabs.List` | Match the list inside |
| `orientation` | `horizontal`, `vertical` | The `Root` one | The axis that scrolls |

`ListFrame` sets `revealAttribute="aria-selected"`, so the selected tab scrolls into view.

### Other parts

| Part | Props |
| --- | --- |
| `Tabs.Indicator` | Base UI `Tabs.Indicator.Props`; `renderBeforeHydration` shows it before hydration |
| `Tabs.Tab` | Base UI `Tabs.Tab.Props`; `value` is required, `disabled` is optional |
| `Tabs.Panel` | Base UI `Tabs.Panel.Props`; `value` is required, `keepMounted` keeps a hidden panel in the DOM |

The value types are exported as `ListVariant`, `ListSize`, and `LineSide`.
