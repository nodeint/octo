import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import type { PaintName } from '@workspace/ds';
import * as React from 'react';

import { cn } from '../../../lib/utils';
import { Separator } from '../../layout/separator/Separator';

type ItemVariant = 'default' | 'outline' | 'secondary'
type ItemSize = 'md' | 'sm' | 'xs'

/** The media step an item hands to its media: the row size picks one step of the media scale. */
/** The paint each variant picks. */
const ITEM_PAINT = {
  default: 'base-ghost',
  outline: 'base-ghost',
  secondary: 'base-solid-subtle',
} as const satisfies Record<ItemVariant, PaintName>;

const ITEM_MEDIA_SIZE = { md: 'lg', sm: 'md', xs: 'xs' } as const satisfies Record<ItemSize, string>;

/**
 * The size of the enclosing `ItemGroup`, or null outside one.
 * Inside a group a plain row is a `listitem` of the group's `list`, and the group's size replaces the row's own.
 */
const ItemGroupContext = React.createContext<ItemSize | null>(null);

/** `size` sizes every row in the group; a row's own `size` is ignored there. */
function ItemGroup({
  className,
  size = 'md',
  ...props
}: React.ComponentProps<'div'> & { size?: ItemSize }): React.JSX.Element {
  return (
    <ItemGroupContext.Provider value={size}>
      <div
        role="list"
        data-slot="item-group"
        data-orientation="vertical"
        data-row-group-size={size}
        className={cn('row-group item-group', className)}
        {...props}
      />
    </ItemGroupContext.Provider>
  );
}

/**
 * A quiet label for one `ItemGroup`, such as a day in a history list.
 * Give it an `id` and point the group at it with `aria-labelledby`.
 * Give it the `size` of the rows it names, so its text starts on their text edge.
 */
function ItemGroupLabel({
  className,
  size = 'md',
  ...props
}: React.ComponentProps<'div'> & { size?: ItemSize }): React.JSX.Element {
  return (
    <div
      data-slot="item-group-label"
      data-size={size}
      className={cn('item-group-label', className)}
      {...props}
    />
  );
}

function ItemSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>): React.JSX.Element {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn('item-separator', className)}
      {...props}
    />
  );
}

type ItemProps = useRender.ComponentProps<'div'> & {
  variant?: ItemVariant
  size?: ItemSize
  /**
   * Drops the padding and the border of the row, for an `Item` inside a container that already pads it,
   * such as a menu row.
   */
  bare?: boolean
}

function Item({
  className,
  variant = 'default',
  size: ownSize = 'md',
  bare = false,
  render,
  ...props
}: ItemProps): React.JSX.Element {
  const groupSize = React.useContext(ItemGroupContext);
  const isInGroup = groupSize !== null;
  const size = groupSize ?? ownSize;
  // A rendered element (a button, a link) keeps its own role.
  const role = isInGroup && render === undefined ? 'listitem' : undefined;
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        role,
        className: cn('row item', className),
      },
      props
    ),
    render,
    // Base UI maps state keys → data-* (data-slot, data-variant, data-size, data-bare)
    state: {
      slot: 'item',
      variant,
      size,
      bare,
      paint: ITEM_PAINT[variant],
      bordered: variant === 'outline' ? true : undefined,
      'media-size': ITEM_MEDIA_SIZE[size],
      'row-size': size,
    },
    });
}

function ItemContent({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-slot="item-content"
      data-row-type="content"
      className={cn(
        'row-content item-content',
        className
      )}
      {...props}
    />
  );
}

/** Wrap plain text so it can truncate beside the title's marks; an element child keeps its own layout. */
function wrapTitleText(child: React.ReactNode): React.ReactNode {
  if (typeof child === 'string' || typeof child === 'number') {
    return <span className="row-title-text">{child}</span>;
  }
  return child;
}

function ItemTitle({ className, children, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-slot="item-title"
      className={cn('row-title item-title', className)}
      {...props}
    >
      {React.Children.map(children, wrapTitleText)}
    </div>
  );
}

type ItemTriggerProps = useRender.ComponentProps<'button'>

/**
 * The row's primary action: a button (or a rendered link) that stretches over the whole row.
 * Put it in `ItemTitle`. The row itself takes no click handler, so `ItemActions` controls
 * act on their own without stopping propagation, and the row is reachable from the keyboard.
 */
function ItemTrigger({ className, render, children, ...props }: ItemTriggerProps): React.JSX.Element {
  return useRender({
    defaultTagName: 'button',
    props: mergeProps<'button'>(
      {
        type: render === undefined ? 'button' : undefined,
        className: cn('row-trigger', className),
        children: React.Children.map(children, wrapTitleText),
      },
      props
    ),
    render,
    state: { slot: 'item-trigger' },
  });
}

/** Metadata under the description, such as a time or a count. One step quieter than `ItemDescription`. */
function ItemMeta({ className, ...props }: React.ComponentProps<'p'>): React.JSX.Element {
  return (
    <p
      data-slot="item-meta"
      className={cn('row-meta', className)}
      {...props}
    />
  );
}

function ItemDescription({ className, ...props }: React.ComponentProps<'p'>): React.JSX.Element {
  return (
    <p
      data-slot="item-description"
      className={cn(
        'row-description',
        className
      )}
      {...props}
    />
  );
}

function ItemActions({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-slot="item-actions"
      className={cn('row-actions item-actions', className)}
      {...props}
    />
  );
}

function ItemHeader({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-slot="item-header"
      className={cn('item-header', className)}
      {...props}
    />
  );
}

function ItemFooter({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-slot="item-footer"
      className={cn('item-footer', className)}
      {...props}
    />
  );
}

export {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemGroupLabel,
  ItemHeader,
  ItemMeta,
  ItemSeparator,
  ItemTitle,
  ItemTrigger,
};
export type { ItemProps, ItemSize, ItemTriggerProps, ItemVariant };
