import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import type { BoxGap, BoxPadding, BoxRadius } from '../box/Box';
import { Media, type MediaProps } from '../media/Media';
import { Separator } from '../separator/Separator';
import { Stack, type StackProps } from '../stack/Stack';
import { Text } from '../text/Text';

type ItemSize = 'sm' | 'md'

/** The media step an item hands to its media: the row size picks one step of the media scale. */
const ITEM_MEDIA_SIZE = { sm: 'md', md: 'md' } as const satisfies Record<ItemSize, string>;

/** The radius, padding and gap steps of a row, one set per size. */
const ITEM_BOX = {
  sm: { radius: 'sm', inset: 'sm', gap: 'sm' },
  md: { radius: 'md', inset: 'md', gap: 'sm' },
} as const satisfies Record<ItemSize, { radius: BoxRadius, inset: BoxPadding, gap: BoxGap }>;

/**
 * The size of the enclosing `ItemGroup`, or null outside one.
 * Inside a group a plain row is a `listitem` of the group's `list`.
 * It takes the group's size and has no border or corners.
 */
const ItemGroupContext = React.createContext<ItemSize | null>(null);

/** The size of the enclosing `Item`, so its media takes the matching step. */
const ItemSizeContext = React.createContext<ItemSize | null>(null);

type ItemGroupProps = StackProps & { size?: ItemSize };

/**
 * One bordered surface that holds its rows with no gap. The rows drop their own border and corners;
 * put an `ItemSeparator` between them. `size` sizes every row in the group.
 */
function ItemGroup({ size = 'md', style, className, ...props }: ItemGroupProps): React.JSX.Element {
  return (
    <ItemGroupContext.Provider value={size}>
      <Stack
        role="list"
        gap="0"
        bordered
        radius={ITEM_BOX[size].radius}
        data-item="group"
        className={className}
        style={style}
        data-slot="item-group"
        {...props}
      />
    </ItemGroupContext.Provider>
  );
}

type ItemGroupLabelProps = StackProps & { size?: ItemSize };

/**
 * A quiet label for one `ItemGroup`, such as a day in a history list.
 * Give it an `id` and point the group at it with `aria-labelledby`.
 * Give it the `size` of the rows it names, so its text starts on their text edge.
 */
function ItemGroupLabel({ size = 'md', ...props }: ItemGroupLabelProps): React.JSX.Element {
  return (
    <Stack
      render={<Text variant="label-sm" />}
      data-slot="item-group-label"
      data-item="group-label"
      data-size={size}
      px={ITEM_BOX[size].inset}
      pt={ITEM_BOX[size].inset}
      {...props}
    />
  );
}

function ItemSeparator({ ...props }: React.ComponentProps<typeof Separator>): React.JSX.Element {
  return <Separator data-slot="item-separator" data-item="separator" orientation="horizontal" {...props} />;
}

type ItemProps = Omit<StackProps, 'variant' | 'orientation' | 'wrap'> & {
  /** The row size. Unset, the row takes its enclosing `ItemGroup`'s size, or `md`. */
  size?: ItemSize;
};

/** An `Item` is a horizontal, wrapping `Stack`. It is `md` unless given a `size` or sized by its `ItemGroup`. */
function Item({
  size: sizeProp,
  render,
  style,
  className,
  ...props
}: ItemProps): React.JSX.Element {
  const groupSize = React.useContext(ItemGroupContext);
  const size = sizeProp ?? groupSize ?? 'md';
  // A rendered element (a button, a link) keeps its own role.
  const role = groupSize !== null && render === undefined ? 'listitem' : undefined;
  const box = ITEM_BOX[size];
  return (
    <ItemSizeContext.Provider value={size}>
    <Stack
      orientation="horizontal"
      align="center"
      wrap
      tone="base"
      emphasis="ghost"
      bordered={groupSize === null ? true : undefined}
      width="full"
      radius={groupSize === null ? box.radius : '0'}
      p={box.inset}
      gap={box.gap}
      role={role}
      render={render}
      data-item="root"
      className={className}
      style={style}
      data-slot="item"
      data-size={size}
      {...props}
    />
    </ItemSizeContext.Provider>
  );
}

/** The row's mark. It takes the media step of the row's size unless given a `size`. */
function ItemMedia({ size, radius = 'adaptive', variant = 'secondary', ...props }: MediaProps): React.JSX.Element {
  const itemSize = React.useContext(ItemSizeContext);
  const groupSize = React.useContext(ItemGroupContext);
  const rowSize = itemSize ?? groupSize ?? 'md';
  return (
    <Media
      size={size ?? ITEM_MEDIA_SIZE[rowSize]}
      data-slot="item-media"
      data-item="media"
      radius={radius}
      variant={variant}
      {...props}
    />
  );
}

function ItemContent({ style, ...props }: StackProps): React.JSX.Element {
  return (
    <Stack
      flex="1"
      gap="xs"
      style={{ minWidth: 0, maxWidth: '100%', ...style }}
      data-slot="item-content"
      data-item="content"
      {...props}
    />
  );
}

/** Wrap plain text so it can truncate beside the title's marks; an element child keeps its own layout. */
function wrapTitleText(child: React.ReactNode): React.ReactNode {
  if (typeof child === 'string' || typeof child === 'number') {
    return <Text overflow="truncate" style={{ display: 'block', minWidth: 0 }}>{child}</Text>;
  }
  return child;
}

function ItemTitle({ children, style, ...props }: StackProps): React.JSX.Element {
  return (
    <Stack
      orientation="horizontal"
      gap="xs"
      render={<Text variant="label" lineHeight="none" />}
      data-slot="item-title"
      data-item="title"
      {...props}
    >
      {React.Children.map(children, wrapTitleText)}
    </Stack>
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
        'className': className,
        'data-item': 'trigger',
        children: React.Children.map(children, wrapTitleText),
      } as React.ComponentProps<'button'>,
      props
    ),
    render,
    state: { slot: 'item-trigger' },
  });
}

/** Metadata under the description, such as a time or a count. One step quieter than `ItemDescription`. */
function ItemMeta({ ...props }: React.ComponentProps<'p'>): React.JSX.Element {
  return <Text<'p'> render={<p />} variant="caption" overflow="clamp-1" data-slot="item-meta" data-item="meta" {...props} />;
}

function ItemDescription({ ...props }: React.ComponentProps<'p'>): React.JSX.Element {
  return <Text<'p'> render={<p />} variant="description" overflow="clamp-3" data-slot="item-description" data-item="description" {...props} />;
}

function ItemActions({ ...props }: StackProps): React.JSX.Element {
  return <Stack orientation="horizontal" gap="sm" z="raised" data-slot="item-actions" data-item="actions" {...props} />;
}

function ItemHeader({ ...props }: StackProps): React.JSX.Element {
  return <Stack data-slot="item-header" data-item="header" {...props} />;
}

function ItemFooter({ style, ...props }: StackProps): React.JSX.Element {
  return (
    <Stack
      orientation="horizontal"
      width="full"
      gap="sm"
      z="raised"
      style={{ justifyContent: 'space-between', ...style }}
      data-slot="item-footer"
      data-item="footer"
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
  ItemMedia,
  ItemMeta,
  ItemSeparator,
  ItemTitle,
  ItemTrigger,
};
export type { ItemGroupLabelProps, ItemGroupProps, ItemProps, ItemSize, ItemTriggerProps };
