import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import type { SurfaceEmphasis } from '../../lib/paint';
import { cn } from '../../lib/utils';
import type { BoxGap, BoxPadding, BoxRadius } from '../box/Box';
import { Separator } from '../separator/Separator';
import { Stack, type StackProps } from '../stack/Stack';
import { Text } from '../text/Text';

type ItemVariant = 'outline' | 'secondary'
type ItemSize = 'md' | 'sm' | 'xs'

/** The emphasis each variant paints the base tone with. */
const ITEM_EMPHASIS = {
  outline: 'ghost',
  secondary: 'solid-subtle',
} as const satisfies Record<ItemVariant, SurfaceEmphasis>;

/** The media step an item hands to its media: the row size picks one step of the media scale. */
const ITEM_MEDIA_SIZE = { md: 'lg', sm: 'md', xs: 'xs' } as const satisfies Record<ItemSize, string>;

/** The radius, padding and gap steps of a row, one set per size. */
const ITEM_BOX = {
  xs: { radius: 'xs', px: 'xs', py: 'xs', gap: 'xs' },
  sm: { radius: 'sm', px: 'sm', py: 'sm', gap: 'sm' },
  md: { radius: 'md', px: 'md', py: 'md', gap: 'sm' },
} as const satisfies Record<ItemSize, { radius: BoxRadius, px: BoxPadding, py: BoxPadding, gap: BoxGap }>;

/**
 * The size of the enclosing `ItemGroup`, or null outside one.
 * Inside a group a plain row is a `listitem` of the group's `list`, and takes the group's size.
 */
const ItemGroupContext = React.createContext<ItemSize | null>(null);

type ItemGroupProps = StackProps & { size?: ItemSize };

/** `size` sizes every row in the group. */
function ItemGroup({ size = 'md', ...props }: ItemGroupProps): React.JSX.Element {
  return (
    <ItemGroupContext.Provider value={size}>
      <Stack role="list" data-slot="item-group" gap="md" p="sm" {...props} />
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
      data-size={size}
      px={ITEM_BOX[size].px}
      {...props}
    />
  );
}

function ItemSeparator({ ...props }: React.ComponentProps<typeof Separator>): React.JSX.Element {
  return <Separator data-slot="item-separator" orientation="horizontal" {...props} />;
}

type ItemProps = Omit<StackProps, 'variant' | 'tone' | 'emphasis' | 'orientation' | 'wrap'> & {
  variant?: ItemVariant
}

/** An `Item` is a horizontal, wrapping `Stack`. It is `md` unless an enclosing `ItemGroup` sizes it. */
function Item({
  variant = 'outline',
  render,
  style,
  ...props
}: ItemProps): React.JSX.Element {
  const groupSize = React.useContext(ItemGroupContext);
  const size = groupSize ?? 'md';
  // A rendered element (a button, a link) keeps its own role.
  const role = groupSize !== null && render === undefined ? 'listitem' : undefined;
  const box = ITEM_BOX[size];
  return (
    <Stack
      orientation="horizontal"
      align="center"
      wrap
      tone="base"
      emphasis={ITEM_EMPHASIS[variant]}
      bordered={variant === 'outline' ? true : undefined}
      width="full"
      radius={box.radius}
      px={box.px}
      py={box.py}
      gap={box.gap}
      role={role}
      render={render}
      // The trigger's cover is positioned against the row.
      style={{ position: 'relative', ...style }}
      data-slot="item"
      data-variant={variant}
      data-size={size}
      data-media-size={ITEM_MEDIA_SIZE[size]}
      {...props}
    />
  );
}

function ItemContent({ style, ...props }: StackProps): React.JSX.Element {
  return (
    <Stack
      flex="1"
      gap="0"
      style={{ minWidth: 0, maxWidth: '100%', ...style }}
      data-slot="item-content"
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
      render={<Text variant="label" />}
      style={{ width: 'fit-content', maxWidth: '100%', minWidth: 0, ...style }}
      data-slot="item-title"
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
        className: cn('list-item-trigger', className),
        children: React.Children.map(children, wrapTitleText),
      },
      props
    ),
    render,
    state: { slot: 'item-trigger' },
  });
}

/** Metadata under the description, such as a time or a count. One step quieter than `ItemDescription`. */
function ItemMeta({ ...props }: React.ComponentProps<'p'>): React.JSX.Element {
  return <Text<'p'> render={<p />} variant="caption" overflow="clamp-1" data-slot="item-meta" {...props} />;
}

function ItemDescription({ ...props }: React.ComponentProps<'p'>): React.JSX.Element {
  return <Text<'p'> render={<p />} variant="description" overflow="clamp-3" data-slot="item-description" {...props} />;
}

function ItemActions({ ...props }: StackProps): React.JSX.Element {
  return <Stack orientation="horizontal" gap="sm" z="raised" data-slot="item-actions" {...props} />;
}

function ItemHeader({ ...props }: StackProps): React.JSX.Element {
  return <Stack data-slot="item-header" {...props} />;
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
export type { ItemGroupLabelProps, ItemGroupProps, ItemProps, ItemSize, ItemTriggerProps, ItemVariant };
