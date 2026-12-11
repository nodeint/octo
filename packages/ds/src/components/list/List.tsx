import type { MenuItemVariant } from '../../lib/menu-item';
import { Action, ActionAddon, type ActionAddonProps, ActionBox, type ActionBoxProps, type ActionProps, type ActionSize } from '../action/Action';
import { Icon, type IconProps } from '../icon/Icon';
import { Stack, type StackProps } from '../stack/Stack';
import { Text, type TextProps } from '../text/Text';

type ListProps = StackProps;

/** A column of `ListItem` or `ListItemButton` rows. It sets no `role`, so a button in it stays a plain button. */
function List(props: ListProps): React.JSX.Element {
  return <Stack data-list="root" data-slot="list" {...props} />;
}

type ListPopupContentProps = StackProps;

/**
 * The surface of a popup of rows: an elevated base column. It grows with its rows and scrolls only when the popup
 * runs out of room in the viewport; pass `maxHeight` to cap it sooner.
 * Put it inside the popup of a menu, select or combobox, around the `List` parts.
 * `width="anchor"` makes it as wide as the trigger.
 */
function ListPopupContent({ width = 'sm', ...props }: ListPopupContentProps): React.JSX.Element {
  return (
    <Stack
      data-list="popup-content" data-slot="list-popup-content"
      tone="base"
      emphasis="surface-elevate"
      width={width}
      p="xs"
      gap="xs"
      radius="sm"
      shadow="floating"
      bordered={true}
      maxHeight="available"
      overflowY="auto"
      {...props}
    />
  );
}

type ListGroupProps = StackProps;

/** A set of rows. Put a `ListGroupHeader` first and name the group with `aria-labelledby` pointing at its `id`. */
function ListGroup(props: ListGroupProps): React.JSX.Element {
  return <Stack role="group" gap="xs" data-list="group" data-slot="list-group" {...props} />;
}

/** The row above a group's rows. Put a `ListGroupLabel` in it, and an optional trailing button beside it. */
function ListGroupHeader(props: ActionBoxProps): React.JSX.Element {
  return <ActionBox justify="space-between" size="md" height="auto" pt="sm" data-list="group-header" data-slot="list-group-header" {...props} />;
}

/** A trailing slot of a `ListGroupHeader` for a button or an icon: an `ActionAddon`, so the header pads its side. */
function ListGroupHeaderActions(props: ActionAddonProps): React.JSX.Element {
  return <ActionAddon data-list="group-header-actions" data-slot="list-group-header-actions" {...props} />;
}

/** The title of a `ListGroup`. Give it an `id` and point the group's `aria-labelledby` at it. */
function ListGroupLabel(props: TextProps): React.JSX.Element {
  return <Text variant="label-sm" emphasis="subtle" data-list="group-label" data-slot="list-group-label" {...props} />;
}

type ListItemVariant = MenuItemVariant;

type ListItemOwnProps = {
  /** `ghost` is a plain row; `destructive` marks one that removes something. Default `ghost`. */
  variant?: ListItemVariant;
  /** Marks the row for the page the user is on: it sets `aria-current="page"` and the selected paint. */
  active?: boolean;
  /** The preset of height, inset, gap and radius of the row. Default `md`. */
  size?: ActionSize;
};

type ListItemProps = Omit<ActionProps<'div'>, 'variant' | 'tone' | 'emphasis' | 'size' | 'shape'> & ListItemOwnProps;

type ListItemButtonProps = Omit<ActionProps<'button'>, 'variant' | 'tone' | 'emphasis' | 'size' | 'shape'> & ListItemOwnProps;

/** The paint of a row: the selected pair for the current page, else the pair of its variant. */
function listItemPaint(variant: ListItemVariant, active: boolean): { tone: 'base' | 'destructive', emphasis: 'ghost' | 'solid-subtle' } {
  if (active) {
    return { tone: 'base', emphasis: 'solid-subtle' };
  }
  return { tone: variant === 'destructive' ? 'destructive' : 'base', emphasis: 'ghost' };
}

/**
 * A row of a list: an optional leading icon, a `ListItemContent`, and an optional trailing icon.
 * It is an `Action` rendered as a `div`, so it takes no click handler of its own. Put a `ListItemTrigger` in its
 * title to make the whole row act, and place trailing buttons beside the content; they act on their own.
 * For a row that is itself one button or link, use `ListItemButton`.
 */
function ListItem({ variant = 'ghost', active = false, size = 'md', className, ...props }: ListItemProps): React.JSX.Element {
  return (
    <Action
      {...listItemPaint(variant, active)}
      size={size}
      width="full"
      justify="flex-start"
      aria-current={active ? 'page' : undefined}
      className={className}
      data-list="item"
      data-slot="list-item"
      {...props}
    />
  );
}

/**
 * A row you can press: a `ListItem` that is one `<button type="button">`. Pass `render` for a link or a router link.
 * Use it for a short list of commands, such as the rows of a menu.
 *
 * Accessibility contract:
 * - content is phrasing content (text, an inline svg) with no interactive descendants;
 * - an icon-only row needs `aria-label`;
 * - disable it with native `disabled`. `aria-disabled` only paints the disabled state and blocks the pointer;
 *   it does not stop Enter or Space from running `onClick`.
 */
function ListItemButton({ variant = 'ghost', active = false, size = 'md', render, className, ...props }: ListItemButtonProps): React.JSX.Element {
  return (
    <Action<'button'>
      {...listItemPaint(variant, active)}
      size={size}
      width="full"
      justify="flex-start"
      aria-current={active ? 'page' : undefined}
      render={render ?? <button type="button" />}
      className={className}
      data-list="item"
      data-slot="list-item-button"
      {...props}
    />
  );
}

/**
 * A leading or trailing element of a row, such as an icon, a badge or a button: an `ActionAddon`, one control step
 * smaller than the row. Its side follows its order: before `ListItemContent` it leads, after it it trails, and
 * the row pads that side. It never shrinks.
 * It sits at the stacking step of a `ListItemTrigger`'s cover, so an addon after the trigger stays pressable
 * and one before it does not block the row.
 */
function ListItemAddon(props: ActionAddonProps): React.JSX.Element {
  return (
    <ActionAddon
      render={<span />}
      data-list="item-addon" data-slot="list-item-addon"
      {...props}
    />
  );
}

type ListIconProps = IconProps;

/** The leading icon of a row: an `Icon` in a `ListItemAddon` at the start. It takes the props of `Icon`. */
function ListIcon(props: ListIconProps): React.JSX.Element {
  return (
    <ListItemAddon align="start" data-slot="list-icon">
      <Icon {...props} />
    </ListItemAddon>
  );
}

/** The text column of a row. It takes the space between the icons and holds a title and a description. */
function ListItemContent(props: StackProps): React.JSX.Element {
  return (
    <Stack
      render={<span />}
      flex="fill"
      gap="0"
      data-list="item-content" data-slot="list-item-content"
      {...props}
    />
  );
}

type ListItemTriggerProps = Omit<ActionProps<'button'>, 'variant' | 'tone' | 'emphasis' | 'size' | 'shape'>;

/**
 * The primary action of a `ListItem`: a button (or a rendered link) that stretches over the whole row.
 * Put it in `ListItemTitle`. The row takes no click handler, so trailing buttons act on their own
 * without stopping propagation, and the row is reachable from the keyboard.
 */
function ListItemTrigger({ render, className, ...props }: ListItemTriggerProps): React.JSX.Element {
  return (
    <Action<'button'>
      variant="ghost"
      shape="text"
      render={render ?? <button type="button" />}
      className={className}
      data-list="item-trigger"
      data-slot="list-item-trigger"
      {...props}
    />
  );
}

/** The row's label. It truncates on one line. */
function ListItemTitle(props: React.ComponentProps<'span'>): React.JSX.Element {
  return <Text variant="label" overflow="truncate" data-list="item-title" data-slot="list-item-title" {...props} />;
}

/** A quieter line under the title. It clamps to one line. */
function ListItemDescription(props: React.ComponentProps<'span'>): React.JSX.Element {
  return <Text variant="description" overflow="clamp-1" data-list="item-description" data-slot="list-item-description" {...props} />;
}

export {
  List,
  ListGroup,
  ListGroupHeader,
  ListGroupHeaderActions,
  ListGroupLabel,
  ListIcon,
  ListItem,
  ListItemAddon,
  ListItemButton,
  ListItemContent,
  ListItemDescription,
  ListItemTitle,
  ListItemTrigger,
  ListPopupContent,
};
export type { ListGroupProps, ListIconProps, ListItemButtonProps, ListItemProps, ListItemTriggerProps, ListPopupContentProps, ListProps };
