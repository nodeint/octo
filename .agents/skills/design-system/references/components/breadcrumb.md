# Breadcrumb

`Breadcrumb` is the path to the current page, as a list of links that ends in the page itself.

Source: `packages/ds/src/components/breadcrumb/Breadcrumb.tsx`.

## Role

- Use `Breadcrumb` to show where the current page sits in a hierarchy and to link back to its ancestors.
- Use [`Tabs`](tabs.md) to switch between views of one page.
- Use [`LinkButton`](link-button.md) alone for a single link back.

## Markup

`Breadcrumb` is a compound component with eight parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `<nav>` | Has `aria-label="breadcrumb"`; pass your own to replace it |
| `List` | `<ol>` | A horizontal [`Stack`](stack.md) with `gap="sm"` |
| `Item` | `<li>` | A horizontal [`Stack`](stack.md) with `gap="sm"` |
| `Link` | `<a>` | A [`LinkButton`](link-button.md) with `tone="base"` and `emphasis="control-subtle"` |
| `Button` | `<button>` | A [`TextButton`](text-button.md) with `variant="subtle"` |
| `Page` | `<span>` | The current page: `role="link"`, `aria-disabled="true"`, and `aria-current="page"` |
| `Separator` | `<li>` | Hidden from assistive technology; shows a `chevron-right` [`Icon`](icon.md) by default |
| `Ellipsis` | `<span>` | A placeholder for hidden levels, hidden from assistive technology |

- Each part has `data-breadcrumb` set to `root`, `list`, `item`, `link`, `button`, `page`, `separator`, or `ellipsis`.
- `Separator` is an `<li>`, so it goes in the `List` between `Item` parts, not inside an `Item`.
- `Link` swaps to a router link through `render`, like `LinkButton`.
- Use `Button` for a level that runs an action instead of navigating, such as the trigger of a menu of its siblings.
- `Ellipsis` is not announced. Name the control that opens the hidden levels with `aria-label`.
- Put `Ellipsis` in an `Item`, and give it an `Icon` such as `more-horizontal` as its child.

## Examples

Two links and the current page:

```tsx
import { Breadcrumb } from '@workspace/ds/breadcrumb';

<Breadcrumb.Root>
  <Breadcrumb.List>
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Separator />
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/components">Components</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Separator />
    <Breadcrumb.Item>
      <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
    </Breadcrumb.Item>
  </Breadcrumb.List>
</Breadcrumb.Root>
```

A text separator in place of the chevron:

```tsx
<Breadcrumb.Separator>/</Breadcrumb.Separator>
```

Hidden levels listed in a menu:

```tsx
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';

<Breadcrumb.Item>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger render={<Breadcrumb.Button aria-label="Show hidden levels" />}>
      <Breadcrumb.Ellipsis><Icon name="more-horizontal" /></Breadcrumb.Ellipsis>
    </DropdownMenu.Trigger>
    {/* Portal, Positioner, Popup, and Content with one DropdownMenu.Item for each hidden level */}
  </DropdownMenu.Root>
</Breadcrumb.Item>
```

## API reference

### Props by part

| Part | Props |
| --- | --- |
| `Breadcrumb.Root` | `React.ComponentProps<'nav'>` |
| `Breadcrumb.List`, `Breadcrumb.Item` | `Stack.Props`; `render` defaults to `<ol />` and `<li />` |
| `Breadcrumb.Link` | `LinkButton.Props` without `tone` and `emphasis` |
| `Breadcrumb.Button` | `TextButton.Props` without `tone`, `emphasis`, and `variant`, plus `variant` |
| `Breadcrumb.Page`, `Breadcrumb.Ellipsis` | `React.ComponentProps<'span'>` |
| `Breadcrumb.Separator` | `React.ComponentProps<'li'>`; `children` defaults to the `chevron-right` icon |

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `Button` `variant` | `TextButton.Variant` | `subtle` | The paint preset of the button |

Each part exports its props type, such as `Breadcrumb.Link.Props`.
