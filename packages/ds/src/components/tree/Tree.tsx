'use client';

import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import { inlineCenterOffset, resolveTreeKey, type TreeKey, type TreeNavItem } from '../../lib/tree';
import { Collapsible } from '../collapsible';
import { Icon as IconBase } from '../icon';
import { List } from '../list';
import { Stack } from '../stack';

const TRIGGER_SELECTOR = '[data-tree="trigger"]';

/** The depth of the item that renders it, counted from 1 at the top of the tree. */
const TreeLevelContext = React.createContext(1);

/** Whether the item that renders it is selected, so its row can paint the selected state. */
const TreeItemContext = React.createContext({ selected: false });

/** The visible rows a person can focus, in document order. */
function readTriggers(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(TRIGGER_SELECTOR))
    .filter((trigger) => !trigger.matches(':disabled') && trigger.closest('[data-ending-style]') === null);
}

function toNavItem(trigger: HTMLElement): TreeNavItem {
  const item = trigger.closest('[role="treeitem"]');
  const expanded = item?.getAttribute('aria-expanded');
  return {
    level: Number(item?.getAttribute('aria-level') ?? 1),
    expanded: expanded === null || expanded === undefined ? undefined : expanded === 'true',
  };
}

/**
 * Keeps exactly one row in the tab order: the focused row, else the row last focused, else the selected row, else
 * the first. Arrow keys move focus among the others.
 */
function syncTabStops(root: HTMLElement): void {
  const triggers = Array.from(root.querySelectorAll<HTMLElement>(TRIGGER_SELECTOR));
  const focused = triggers.find((trigger) => trigger === document.activeElement);
  const stop = focused
    ?? triggers.find((trigger) => trigger.hasAttribute('data-tree-visited'))
    ?? root.querySelector('[aria-selected="true"]')?.querySelector<HTMLElement>(TRIGGER_SELECTOR)
    ?? triggers[0];
  for (const trigger of triggers) {
    trigger.setAttribute('tabindex', trigger === stop ? '0' : '-1');
    if (focused !== undefined) {
      // Only a row the person reached keeps the tab stop; before that the selected row wins as rows mount.
      trigger.toggleAttribute('data-tree-visited', trigger === focused);
    }
  }
}

const KEY_TO_TREE_KEY: Readonly<Record<string, TreeKey | undefined>> = {
  ArrowDown: 'next',
  ArrowUp: 'previous',
  Home: 'first',
  End: 'last',
};

function toTreeKey(key: string, direction: string): TreeKey | undefined {
  const isRtl = direction === 'rtl';
  if (key === 'ArrowRight') {
    return isRtl ? 'leave' : 'enter';
  }
  if (key === 'ArrowLeft') {
    return isRtl ? 'enter' : 'leave';
  }
  return KEY_TO_TREE_KEY[key];
}

/**
 * The root of a tree. It is a `ul role="tree"` with no gap, and it owns the keyboard: one row is in the tab order,
 * the arrow keys move among the visible rows, Right opens a branch or enters it, Left closes it or goes to its
 * parent, and Home and End jump to the ends. It knows no data: compose `Tree.Branch` and `Tree.Item` inside it.
 */
function Root({ onKeyDown, render, ...props }: Root.Props): React.JSX.Element {
  const rootRef = React.useRef<HTMLUListElement>(null);

  React.useLayoutEffect(() => {
    const root = rootRef.current;
    if (root === null) {
      return undefined;
    }
    syncTabStops(root);
    // A branch that closes can take the row in the tab order with it, and one that opens adds rows.
    const observer = new MutationObserver(() => syncTabStops(root));
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLUListElement>): void => {
    onKeyDown?.(event);
    const root = rootRef.current;
    const current = event.target;
    if (event.defaultPrevented || root === null || !(current instanceof HTMLElement)
      || !current.matches(TRIGGER_SELECTOR) || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    const key = toTreeKey(event.key, getComputedStyle(root).direction);
    const triggers = readTriggers(root);
    const index = triggers.indexOf(current);
    if (key === undefined || index === -1) {
      return;
    }
    const action = resolveTreeKey(triggers.map(toNavItem), index, key);
    if (action === undefined) {
      return;
    }
    event.preventDefault();
    if (action.type === 'focus') {
      triggers[action.index].focus();
      return;
    }
    // The branch opens through its own trigger, so a controlled `open` still decides.
    current.closest('[role="treeitem"]')?.querySelector<HTMLElement>('button[aria-expanded]')?.click();
  };

  const handleFocus = (event: React.FocusEvent<HTMLUListElement>): void => {
    if (rootRef.current !== null && event.target.matches(TRIGGER_SELECTOR)) {
      syncTabStops(rootRef.current);
    }
  };

  return (
    <Stack<'ul'>
      render={render ?? <ul />}
      role="tree"
      gap="0"
      data-tree="root"
      ref={rootRef}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tree.Root.Props`
namespace Root {
  export type Props = Stack.Props<'ul'> & {
    /** Names the tree for assistive technology. A tree needs this or `aria-labelledby`. */
    'aria-label'?: string;
    'aria-labelledby'?: string;
  };
}

/** A leaf: a `li role="treeitem"` that holds a `Tree.Button`. */
function Item({ selected = false, ...props }: Item.Props): React.JSX.Element {
  const level = React.useContext(TreeLevelContext);
  const context = React.useMemo(() => ({ selected }), [selected]);
  return (
    <TreeItemContext value={context}>
      <li role="treeitem" aria-level={level} aria-selected={selected} data-tree="item" {...props} />
    </TreeItemContext>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tree.Item.Props`
namespace Item {
  export type Props = Omit<React.ComponentProps<'li'>, 'role'> & {
    /** Marks the item as the chosen one: it sets `aria-selected` and the selected paint of its row. */
    selected?: boolean;
  };
}

type BranchElementProps = Omit<React.ComponentProps<'li'>, 'children'> & {
  children?: React.ReactNode;
  render: CollapsiblePrimitive.Root.Props['render'];
  state: CollapsiblePrimitive.Root.State;
};

/** The element of a branch: a `li`, or the caller's `render`, which also gets the Collapsible's state. */
function BranchElement({ render, state, ...props }: BranchElementProps): React.ReactElement {
  return useRender({
    defaultTagName: 'li',
    render: typeof render === 'function' ? (elementProps) => render(elementProps, state) : render,
    props,
  });
}

/**
 * An item that opens onto a `Tree.Group`: a Base UI `Collapsible` rendered as a `li role="treeitem"`. `open`,
 * `defaultOpen` and `onOpenChange` are the Collapsible's, so each branch owns its state or the caller controls it.
 * It also holds `--tree-guide-x`, the place the guide of its group runs, which a `Tree.ItemIcon` in its row sets.
 */
function Branch({ selected = false, render, ...props }: Branch.Props): React.JSX.Element {
  const level = React.useContext(TreeLevelContext);
  const context = React.useMemo(() => ({ selected }), [selected]);
  return (
    <TreeItemContext value={context}>
      <CollapsiblePrimitive.Root
        data-tree="branch"
        render={(rootProps, state) => (
          <BranchElement
            {...rootProps}
            render={render}
            state={state}
            role="treeitem"
            aria-level={level}
            aria-selected={selected}
            aria-expanded={state.open}
          />
        )}
        {...props}
      />
    </TreeItemContext>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tree.Branch.Props`
namespace Branch {
  export type Props = CollapsiblePrimitive.Root.Props & {
    /** Marks the item as the chosen one: it sets `aria-selected` and the selected paint of its row. */
    selected?: boolean;
  };
}

/**
 * The row of an item: a `List.Item` that takes the selected paint from its `Tree.Item` or `Tree.Branch`. Put a
 * `Tree.ItemIcon`, a `Tree.Trigger` inside `List.ItemContent` and `List.ItemTitle`, a `Tree.Chevron` and trailing
 * `Tree.ButtonAddon`s in it.
 */
function Button(props: Button.Props): React.JSX.Element {
  const { selected } = React.useContext(TreeItemContext);
  return <List.Item active={selected} aria-current={undefined} data-tree="button" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tree.Button.Props`
namespace Button {
  export type Props = Omit<List.Item.Props, 'active' | 'variant' | 'render'>;
}

/**
 * The primary action of a row: a `List.ItemTrigger`, stretched over the whole row. It is the stop of the keyboard.
 * Put it in a `List.ItemTitle` inside a `List.ItemContent`. To fold a branch with it, render it from a trigger:
 * `<Collapsible.Trigger render={<Tree.Trigger>Name</Tree.Trigger>} />`. To open a page, pass `render` a link.
 */
function Trigger(props: Trigger.Props): React.JSX.Element {
  return <List.ItemTrigger tabIndex={-1} data-tree="trigger" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tree.Trigger.Props`
namespace Trigger {
  export type Props = List.ItemTrigger.Props;
}

/**
 * The leading icon of a row: an `Icon` with no wrapper, which reports where its center is, so the guide of the group
 * below runs through it whatever the icon size. A row without one gives its group a guide at the middle of the indent.
 */
function ItemIcon(props: ItemIcon.Props): React.JSX.Element {
  const ref = React.useRef<SVGSVGElement>(null);

  React.useLayoutEffect(() => {
    const icon = ref.current;
    const owner = icon?.closest('[data-tree="item"], [data-tree="branch"]');
    // An icon of a leaf has no group to guide, and must not move the guide of the branch around it.
    if (icon === null || !(owner instanceof HTMLElement) || owner.dataset.tree !== 'branch') {
      return undefined;
    }
    const publish = (): void => {
      const direction = getComputedStyle(owner).direction === 'rtl' ? 'rtl' : 'ltr';
      const offset = inlineCenterOffset(owner.getBoundingClientRect(), icon.getBoundingClientRect(), direction);
      owner.style.setProperty('--tree-guide-x', `${offset}px`);
    };
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(icon);
    observer.observe(owner);
    return () => {
      observer.disconnect();
      owner.style.removeProperty('--tree-guide-x');
    };
  }, []);

  return <IconBase ref={ref} aria-hidden data-tree="item-icon" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tree.ItemIcon.Props`
namespace ItemIcon {
  export type Props = IconBase.Props;
}

/**
 * A trailing element of a row, such as a badge or a button: a `List.ItemAddon`. Put it after the `Tree.Trigger`'s
 * column, so it stays pressable above the trigger's cover.
 */
function ButtonAddon(props: ButtonAddon.Props): React.JSX.Element {
  return <List.ItemAddon data-tree="button-addon" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tree.ButtonAddon.Props`
namespace ButtonAddon {
  export type Props = List.ItemAddon.Props;
}

/**
 * The chevron at the end of a branch row: a `Collapsible.Icon` (`chevron-right`), which points down while the branch
 * is open. It sits under the row's trigger, so a press on it reaches the trigger.
 */
function Chevron(props: Chevron.Props): React.ReactNode {
  return <Collapsible.Icon name="chevron-right" data-tree="chevron" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tree.Chevron.Props`
namespace Chevron {
  export type Props = Collapsible.Icon.Props;
}

/**
 * The children of a `Tree.Branch`: a panel that animates its height, indented by `--tree-indent`. Put a `Tree.Guide`
 * and a `Tree.GroupList` in it. It adds no block padding, since the panel animates to zero height.
 */
function Group({ children, ...props }: Group.Props): React.JSX.Element {
  const level = React.useContext(TreeLevelContext);
  return (
    <CollapsiblePrimitive.Panel data-tree="group" data-disclosure="panel" data-collapsible="panel" {...props}>
      <TreeLevelContext value={level + 1}>{children}</TreeLevelContext>
    </CollapsiblePrimitive.Panel>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tree.Group.Props`
namespace Group {
  export type Props = CollapsiblePrimitive.Panel.Props;
}

/** The guide line of a `Tree.Group`, at `--tree-guide-x`. */
function Guide(props: Guide.Props): React.JSX.Element {
  return <span aria-hidden data-tree="guide" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tree.Guide.Props`
namespace Guide {
  export type Props = React.ComponentProps<'span'>;
}

/** The list of a `Tree.Group`: a `ul role="group"`. Put `Tree.Item` and `Tree.Branch` in it. */
function GroupList({ render, ...props }: GroupList.Props): React.JSX.Element {
  return <Stack<'ul'> render={render ?? <ul />} role="group" gap="0" data-tree="group-list" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tree.GroupList.Props`
namespace GroupList {
  export type Props = Stack.Props<'ul'>;
}

export { Branch, Button, ButtonAddon, Chevron, Group, GroupList, Guide, Item, ItemIcon, Root, Trigger };
