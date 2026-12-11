'use client';

import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible';
import * as React from 'react';

import { inlineCenterOffset, resolveTreeKey, type TreeKey, type TreeNavItem } from '../../lib/tree';
import { cn } from '../../lib/utils';
import { CollapsibleIcon, type CollapsibleIconProps } from '../collapsible/Collapsible';
import { Icon, type IconProps } from '../icon/Icon';
import {
  ListItem,
  ListItemAddon,
  ListItemContent,
  type ListItemProps,
  ListItemTitle,
  ListItemTrigger,
  type ListItemTriggerProps,
} from '../list/List';
import { Stack, type StackProps } from '../stack/Stack';

const TRIGGER_SELECTOR = '[data-tree-trigger]';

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

type TreeProps = StackProps<'ul'> & {
  /** Names the tree for assistive technology. A tree needs this or `aria-labelledby`. */
  'aria-label'?: string
  'aria-labelledby'?: string
};

/**
 * The root of a tree. It is a `ul role="tree"` with no gap, and it owns the keyboard: one row is in the tab order,
 * the arrow keys move among the visible rows, Right opens a branch or enters it, Left closes it or goes to its
 * parent, and Home and End jump to the ends. It knows no data: compose `TreeBranch` and `TreeItem` inside it.
 */
function Tree({ onKeyDown, className, ...props }: TreeProps): React.JSX.Element {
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
      render={<ul />}
      role="tree"
      gap="0"
      data-slot="tree"
      data-tree="root"
      className={className}
      ref={rootRef}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      {...props}
    />
  );
}

type TreeItemOwnProps = {
  /** Marks the item as the chosen one: it sets `aria-selected` and the selected paint of its row. */
  selected?: boolean
};

type TreeItemProps = Omit<React.ComponentProps<'li'>, 'role'> & TreeItemOwnProps;

/** A leaf: a `li role="treeitem"` that holds a `TreeButton`. */
function TreeItem({ selected = false, className, ...props }: TreeItemProps): React.JSX.Element {
  const level = React.useContext(TreeLevelContext);
  const context = React.useMemo(() => ({ selected }), [selected]);
  return (
    <TreeItemContext value={context}>
      <li
        role="treeitem"
        aria-level={level}
        aria-selected={selected}
        data-slot="tree-item"
        data-tree="item"
        className={className}
        {...props}
      />
    </TreeItemContext>
  );
}

type TreeBranchProps = Omit<CollapsiblePrimitive.Root.Props, 'render'> & TreeItemOwnProps;

/**
 * An item that opens onto a `TreeGroup`: a Base UI `Collapsible` rendered as a `li role="treeitem"`. `open`,
 * `defaultOpen` and `onOpenChange` are the Collapsible's, so each branch owns its state or the caller controls it.
 * It also holds `--tree-guide-x`, the place the guide of its group runs, which a `TreeItemIcon` in its row sets.
 */
function TreeBranch({ selected = false, className, ...props }: TreeBranchProps): React.JSX.Element {
  const level = React.useContext(TreeLevelContext);
  const context = React.useMemo(() => ({ selected }), [selected]);
  return (
    <TreeItemContext value={context}>
      <CollapsiblePrimitive.Root
        data-slot="tree-branch"
        data-tree="branch"
        className={className}
        render={(rootProps, state) => (
          <li
            {...rootProps}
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

type TreeButtonProps = Omit<ListItemProps, 'active' | 'variant' | 'render'>;

/**
 * The row of an item: a `ListItem` that takes the selected paint from its `TreeItem` or `TreeBranch`. Put a
 * `TreeItemIcon`, a `TreeTrigger`, a `TreeChevron` and trailing `TreeButtonAddon`s in it.
 */
function TreeButton({ className, ...props }: TreeButtonProps): React.JSX.Element {
  const { selected } = React.useContext(TreeItemContext);
  return <ListItem active={selected} aria-current={undefined} data-tree="row" className={className} {...props} />;
}

type TreeTriggerProps = Omit<ListItemTriggerProps, 'children'> & {
  /** The label of the row. */
  children: React.ReactNode
};

/**
 * The primary action of a row, stretched over the whole row, with its label. It is the stop of the keyboard.
 * To fold a branch with it, render it from a trigger:
 * `<CollapsibleTrigger render={<TreeTrigger>Name</TreeTrigger>} />`.
 * To open a page, pass `render` a link.
 */
function TreeTrigger({ children, ...props }: TreeTriggerProps): React.JSX.Element {
  return (
    <ListItemContent data-tree="trigger">
      <ListItemTitle>
        <ListItemTrigger tabIndex={-1} {...props} data-tree-trigger="">
          {children}
        </ListItemTrigger>
      </ListItemTitle>
    </ListItemContent>
  );
}

/**
 * The leading icon of a row: an `Icon` with no wrapper, which reports where its center is, so the guide of the group
 * below runs through it whatever the icon size. A row without one gives its group a guide at the middle of the indent.
 */
function TreeItemIcon({ className, ...props }: IconProps): React.JSX.Element {
  const ref = React.useRef<SVGSVGElement>(null);

  React.useLayoutEffect(() => {
    const icon = ref.current;
    const owner = icon?.closest('[data-slot="tree-item"], [data-slot="tree-branch"]');
    // An icon of a leaf has no group to guide, and must not move the guide of the branch around it.
    if (icon === null || !(owner instanceof HTMLElement) || owner.dataset.slot !== 'tree-branch') {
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

  return <Icon ref={ref} aria-hidden data-slot="tree-item-icon" data-tree="item-icon" className={className} {...props} />;
}

type TreeButtonAddonProps = React.ComponentProps<typeof ListItemAddon>;

/**
 * A trailing element of a row, such as a badge or a button: a `ListItemAddon`. Put it after the `TreeTrigger`, so it
 * stays pressable above the trigger's cover.
 */
function TreeButtonAddon(props: TreeButtonAddonProps): React.JSX.Element {
  return <ListItemAddon {...props} />;
}

/**
 * The chevron at the end of a branch row: a `CollapsibleIcon` (`chevron-right`) with no wrapper, which points down
 * while the branch is open. It sits under the row's trigger, so a press on it reaches the trigger.
 */
function TreeChevron({ className, ...props }: CollapsibleIconProps): React.ReactNode {
  return <CollapsibleIcon name="chevron-right" className={className} data-slot="tree-chevron" data-tree="chevron" {...props} />;
}

type TreeGroupProps = Omit<CollapsiblePrimitive.Panel.Props, 'render'>;

/**
 * The children of a `TreeBranch`: a panel that animates its height, holding a `ul role="group"` indented by
 * `--tree-indent`, and a guide line at `--tree-guide-x`. Put `TreeItem` and `TreeBranch` in it.
 * It adds no block padding, since the panel animates to zero height.
 */
function TreeGroup({ className, children, ...props }: TreeGroupProps): React.JSX.Element {
  const level = React.useContext(TreeLevelContext);
  return (
    <CollapsiblePrimitive.Panel
      data-slot="tree-group"
      data-tree="group"
      data-disclosure="panel"
      className={cn('collapsible-content', className)}
      {...props}
    >
      <span aria-hidden data-slot="tree-guide" data-tree="guide" />
      <TreeLevelContext value={level + 1}>
        <Stack<'ul'> render={<ul />} role="group" gap="0">
          {children}
        </Stack>
      </TreeLevelContext>
    </CollapsiblePrimitive.Panel>
  );
}

export { Tree, TreeBranch, TreeButton, TreeButtonAddon, TreeChevron, TreeGroup, TreeItem, TreeItemIcon, TreeTrigger };
export type {
  TreeBranchProps,
  TreeButtonAddonProps,
  TreeButtonProps,
  TreeGroupProps,
  TreeItemProps,
  TreeProps,
  TreeTriggerProps,
};
