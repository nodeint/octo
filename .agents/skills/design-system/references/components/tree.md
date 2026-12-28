# Tree

`Tree` is a set of primitives for a tree of folders and files, or any nested navigation.

Source: `packages/ds/src/components/tree/Tree.tsx`.

## Role

- Use `Tree` for nested rows that open and close, with keyboard navigation among them.
- It holds no data. The caller maps its own nodes onto the parts.
- Use [`Sidebar`](sidebar.md) for the navigation of an app shell, which builds on `Tree`.
- Use [`Collapsible`](collapsible.md) for one region that opens, with no tree behavior.

## Markup

`Tree` is a compound component with eleven parts.

| Part | Renders | Notes |
| --- | --- | --- |
| `Root` | `<ul role="tree">` | A [`Stack`](stack.md) with no gap; owns the keyboard |
| `Item` | `<li role="treeitem">` | A leaf |
| `Branch` | `<li role="treeitem">` | A [`Collapsible`](collapsible.md) that opens onto a `Group` |
| `Button` | [`List.Item`](list.md) | The row of an item |
| `Trigger` | [`List.ItemTrigger`](list.md) | The primary action of a row, stretched over it |
| `ItemIcon` | [`Icon`](icon.md) | The leading icon of a row |
| `ButtonAddon` | [`List.ItemAddon`](list.md) | A trailing element, such as a badge or a button |
| `Chevron` | [`Collapsible.Icon`](collapsible.md) | A `chevron-right` that points down while its branch is open |
| `Group` | [`Collapsible`](collapsible.md) panel | The children of a branch; animates its height |
| `Guide` | `Guide.Content` | The content of a group with a guide line along its start edge |
| `GroupList` | `<ul role="group">` | A [`Stack`](stack.md) with no gap; holds `Item` and `Branch` parts |

- Each part has `data-tree` set to `root`, `item`, `branch`, `button`, `trigger`, `item-icon`, `button-addon`,
  `chevron`, `group`, `guide`, or `group-list`.
- A row is `Tree.Button` holding an optional `ItemIcon`, a `Trigger` inside `List.ItemContent` and `List.ItemTitle`,
  a `Chevron` on a branch, and any `ButtonAddon`.
- A branch is `Branch` holding a row and a `Group`. The `Group` holds a `Guide` that holds a `GroupList`.
- `Item` and `Branch` set `aria-level` from their depth, which each `Group` adds one to, and `aria-selected` from
  `selected`. A `Branch` also sets `aria-expanded`.
- `selected` also paints the row as active.
- `Root` needs `aria-label` or `aria-labelledby`.
- One row is in the tab order: the focused one, else the last focused, else the selected one, else the first.
  Arrow Down and Up move among the visible rows, and Home and End jump to the ends.
- Right opens a branch, or enters it when it is open. Left closes it, or goes to its parent. Both follow the
  writing direction.
- A key opens a branch by pressing its button, so a controlled `open` still decides.
- To fold a branch with its row, render the `Tree.Trigger` from a [`Collapsible.Trigger`](collapsible.md) inside the
  title, so the row
  button gets the open state and `aria-expanded`:
  `<Collapsible.Trigger render={<Tree.Trigger>Name</Tree.Trigger>} />`. To open a page, pass `render` a link.
- The guide of a group runs through the center of the `Tree.ItemIcon` in the row, else along the start edge of the
  branch. The group sits in to where the title of the row starts.

## Examples

A tree with a folder, a leaf, and a selected file:

```tsx
import { Collapsible } from '@workspace/ds/collapsible';
import { List } from '@workspace/ds/list';
import { Tree } from '@workspace/ds/tree';

<Tree.Root aria-label="Files">
  <Tree.Branch defaultOpen>
    <Tree.Button>
      <Tree.ItemIcon name="folder" />
      <List.ItemContent>
        <List.ItemTitle>
          <Collapsible.Trigger render={<Tree.Trigger>src</Tree.Trigger>} />
        </List.ItemTitle>
      </List.ItemContent>
      <Tree.Chevron />
    </Tree.Button>
    <Tree.Group>
      <Tree.Guide>
        <Tree.GroupList>
          <Tree.Item selected>
            <Tree.Button>
              <Tree.ItemIcon name="file" />
              <List.ItemContent>
                <List.ItemTitle>
                  <Tree.Trigger>Tree.tsx</Tree.Trigger>
                </List.ItemTitle>
              </List.ItemContent>
            </Tree.Button>
          </Tree.Item>
        </Tree.GroupList>
      </Tree.Guide>
    </Tree.Group>
  </Tree.Branch>
</Tree.Root>
```

A trailing badge on a row:

```tsx
<Tree.ButtonAddon><Badge>M</Badge></Tree.ButtonAddon>
```

A row with no icon uses a leading `Tree.Chevron` in a `Guide.Anchor`, so the guide runs through the chevron.

## API reference

### Props by part

| Part | Props |
| --- | --- |
| `Tree.Root` | `Stack.Props<'ul'>`; `aria-label` and `aria-labelledby` name the tree |
| `Tree.Item` | `React.ComponentProps<'li'>` without `role`, plus `selected` |
| `Tree.Branch` | Base UI [`Collapsible.Root.Props`](collapsible.md) plus `selected` |
| `Tree.Button` | `List.Item.Props` without `active`, `variant`, `tone`, and `emphasis` |
| `Tree.Trigger` | `List.ItemTrigger.Props` |
| `Tree.ItemIcon` | `Icon.Props` |
| `Tree.ButtonAddon` | `List.ItemAddon.Props` |
| `Tree.Chevron` | [`Collapsible.Icon.Props`](collapsible.md) |
| `Tree.Group` | Base UI [`Collapsible.Panel.Props`](collapsible.md) |
| `Tree.Guide` | `Guide.Content.Props` |
| `Tree.GroupList` | `Stack.Props<'ul'>` |

| Prop | Values | Default | Notes |
| --- | --- | --- | --- |
| `Item` `selected` | `boolean` | `false` | Sets `aria-selected` and the active paint of the row |
| `Branch` `selected` | `boolean` | `false` | The same, for a branch |
| `Branch` `open` | `boolean` | unset | Controls the branch; with `defaultOpen` and `onOpenChange` |

`Tree.Root`, `Tree.GroupList`, and `Tree.Branch` accept `render` to replace the element.
