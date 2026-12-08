import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { menuItemPaint, type MenuItemVariant } from '../../lib/menu-item';
import { paintName } from '../../lib/paint';
import { cn } from '../../lib/utils';
import { Stack, type StackProps } from '../stack/Stack';
import { Text } from '../text/Text';

type ListProps = StackProps;

/** A column of `ListItem` rows. It sets no `role`, so a button in it stays a plain button. */
function List(props: ListProps): React.JSX.Element {
  return <Stack data-slot="list" {...props} />;
}

type ListItemProps = useRender.ComponentProps<'button'> & {
  /** `ghost` is a plain row; `destructive` marks one that removes something. Default `ghost`. */
  variant?: MenuItemVariant;
  /** Marks the row for the page the user is on: it sets `aria-current="page"` and the selected paint. */
  active?: boolean;
};

/**
 * A row you can press: an optional leading icon, a `ListItemContent`, and an optional trailing icon.
 * It renders a `<button type="button">`; pass `render` for a link or a router link.
 * It wears the `menu-item` row (plus `list-row`), so the same content sits in a `DropdownMenuItem`.
 *
 * Accessibility contract:
 * - content is phrasing content (text, an inline svg) with no interactive descendants;
 * - an icon-only row needs `aria-label`;
 * - disable it with native `disabled`. `aria-disabled` only paints the disabled state and blocks the pointer;
 *   it does not stop Enter or Space from running `onClick`.
 */
function ListItem({ variant = 'ghost', active = false, className, render, ...props }: ListItemProps): React.JSX.Element {
  return useRender({
    defaultTagName: 'button',
    props: mergeProps<'button'>(
      {
        'type': render === undefined ? 'button' : undefined,
        'aria-current': active ? 'page' : undefined,
        'className': cn('menu-item list-row', className),
      },
      props
    ),
    render,
    state: { slot: 'list-item', paint: active ? paintName({ tone: 'base', emphasis: 'solid-subtle' }) : menuItemPaint(variant) },
  });
}

/** The text column of a row. It takes the space between the icons and holds a title and a description. */
function ListItemContent({ className, ...props }: React.ComponentProps<'span'>): React.JSX.Element {
  return <span data-slot="list-item-content" className={className} {...props} />;
}

/** The row's label. It truncates on one line. */
function ListItemTitle(props: React.ComponentProps<'span'>): React.JSX.Element {
  return <Text variant="label" overflow="truncate" data-slot="list-item-title" {...props} />;
}

/** A quieter line under the title. It clamps to one line. */
function ListItemDescription(props: React.ComponentProps<'span'>): React.JSX.Element {
  return <Text variant="description" overflow="clamp-1" data-slot="list-item-description" {...props} />;
}

export { List, ListItem, ListItemContent, ListItemDescription, ListItemTitle };
export type { ListItemProps, ListProps };
