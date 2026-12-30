import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { withDefaultVariant } from '../../lib/control';
import type { MenuItemPaint, MenuItemVariant } from '../../lib/menu-item';
import type { PopupWidth } from '../../lib/popup-width';
import { Control } from '../control';
import { Icon as IconBase } from '../icon';
import { Stack } from '../stack';
import { Text } from '../text';

type ItemVariant = MenuItemVariant;

/** The sizes of a row: the sizes of an action without `xs`. */
type ItemSize = Exclude<Control.Size, 'xs'>;

/** A column of `List.Item` or `List.ItemButton` rows. It sets no `role`, so a button in it stays a plain button. */
function Root(props: Root.Props): React.JSX.Element {
  return <Stack data-list="root" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `List.Root.Props`
namespace Root {
  export type Props = Stack.Props;
}

/**
 * The surface of a popup of rows: an elevated base column. It grows with its rows and scrolls only when the popup
 * runs out of room in the viewport; pass `maxHeight` to cap it sooner.
 * Put it inside the popup of a menu, select or combobox, around the `List` parts.
 * `width` is a step of the `--popup-w-*` scale; `anchor` makes it as wide as the trigger.
 */
function PopupContent({ width = 'sm', ...props }: PopupContent.Props): React.JSX.Element {
  return (
    <Stack
      data-list="popup-content"
      data-popup="content"
      data-popup-width={width}
      tone="base"
      emphasis="surface-elevate"
      p="xs"
      gap="xs"
      radius="md"
      shadow="floating"
      bordered={true}
      maxHeight="available"
      overflowY="auto"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `List.PopupContent.Props`
namespace PopupContent {
  export type Props = Omit<Stack.Props, 'width'> & {
    /** A step of the `--popup-w-*` scale, or `anchor` for the width of the trigger. Defaults to `sm`. */
    width?: PopupWidth;
  };
}

/** A set of rows. Put a `List.GroupHeader` first and name the group with `aria-labelledby` pointing at its `id`. */
function Group(props: Group.Props): React.JSX.Element {
  return <Stack role="group" gap="xs" data-list="group" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `List.Group.Props`
namespace Group {
  export type Props = Stack.Props;
}

/** The row above a group's rows. Put a `List.GroupLabel` in it, and an optional trailing button beside it. */
function GroupHeader(props: GroupHeader.Props): React.JSX.Element {
  return <Control.Box justify="space-between" size="md" height="auto" pt="sm" data-list="group-header" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `List.GroupHeader.Props`
namespace GroupHeader {
  export type Props = Control.Box.Props;
}

/** A trailing slot of a `List.GroupHeader` for a button or an icon: a `div` addon, so the header pads its side. */
function GroupHeaderActions({ render, ...props }: GroupHeaderActions.Props): React.JSX.Element {
  return <ItemAddon render={render ?? <div />} data-list="group-header-actions" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `List.GroupHeaderActions.Props`
namespace GroupHeaderActions {
  export type Props = ItemAddon.Props;
}

/** The title of a `List.Group`. Give it an `id` and point the group's `aria-labelledby` at it. */
function GroupLabel(props: GroupLabel.Props): React.JSX.Element {
  return <Text variant="label-sm" emphasis="subtle" data-list="group-label" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `List.GroupLabel.Props`
namespace GroupLabel {
  export type Props = Text.Props;
}

/** The paint of the row is an action variant, or any tone with any emphasis; default `ghost`. */
type ItemOwnProps = MenuItemPaint & {
  /** Marks the row for the page the user is on: it sets `aria-current="page"`, and `data-active` for the paint. */
  active?: boolean;
  /** The preset of height, inset, gap and radius of the row. Default `md`. */
  size?: ItemSize;
};

/**
 * A row of a list: an optional leading `List.ItemAddon`, a `List.ItemContent`, and an optional trailing addon.
 * It is an `Control` rendered as a `div`, so it takes no click handler of its own. Put a `List.ItemTrigger` in its
 * title to make the whole row act, and place trailing buttons beside the content; they act on their own.
 * For a row that is itself one button or link, use `List.ItemButton`.
 */
function Item({ active = false, size = 'md', className, ...props }: Item.Props): React.JSX.Element {
  return (
    <Control.Action
      size={size}
      width="full"
      justify="flex-start"
      aria-current={active ? 'page' : undefined}
      data-active={active ? '' : undefined}
      className={className}
      data-list="item"
      {...withDefaultVariant(props, 'ghost')}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `List.Item.Props`
namespace Item {
  export type Props = Omit<Control.Action.Props<'div'>, 'variant' | 'tone' | 'emphasis' | 'size' | 'shape'> & ItemOwnProps;
}

/**
 * A row you can press: a `List.Item` that is one `<button type="button">`. Pass `render` for a link or a router link.
 * Use it for a short list of commands, such as the rows of a menu.
 *
 * Accessibility contract:
 * - content is phrasing content (text, an inline svg) with no interactive descendants;
 * - an icon-only row needs `aria-label`;
 * - disable it with native `disabled`. `aria-disabled` only paints the disabled state and blocks the pointer;
 *   it does not stop Enter or Space from running `onClick`.
 */
function ItemButton({ active = false, size = 'md', render, className, ...props }: ItemButton.Props): React.JSX.Element {
  return (
    <Control.Action<'button'>
      size={size}
      width="full"
      justify="flex-start"
      aria-current={active ? 'page' : undefined}
      data-active={active ? '' : undefined}
      render={render ?? <button type="button" />}
      className={className}
      data-list="item"
      {...withDefaultVariant(props, 'ghost')}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `List.ItemButton.Props`
namespace ItemButton {
  export type Props = Omit<Control.Action.Props<'button'>, 'variant' | 'tone' | 'emphasis' | 'size' | 'shape'> & ItemOwnProps;
}

/** The side of the row an addon sits on. */
type ItemAddonAlign = 'start' | 'end';

/**
 * A leading or trailing element of a row, such as an icon, a badge or a button, one control step smaller than the row
 * (`--list-addon-height` in List.css); its width follows its content. Its side follows its order: before
 * `List.ItemContent` it leads, after it it trails (`align` overrides it), and the row pads that side by
 * `(row height - addon height) / 2`. A padding prop of the row wins over that inset. It never shrinks.
 * It sits at the stacking step of a `List.ItemTrigger`'s cover, so an addon after the trigger stays pressable
 * and one before it does not block the row.
 */
function ItemAddon({ align, revealOnHover, className, render, ...props }: ItemAddon.Props): React.JSX.Element {
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className,
        'data-list': 'item-addon',
        'data-align': align,
        'data-reveal': revealOnHover === true ? 'hover' : undefined,
      } as React.ComponentProps<'span'>,
      props
    ),
    render,
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `List.ItemAddon.Props`
namespace ItemAddon {
  export type Props = useRender.ComponentProps<'span'> & {
    /**
     * The end of the row the addon is placed at, whatever its place among the children, and the side the row pads.
     * Without it the order decides: the first child leads, one after the content trails.
     */
    align?: ItemAddonAlign;
    /**
     * Hides the addon until the row is hovered, holds focus, or the addon has an open menu. A device without hover
     * shows it all the time, since it has no way to reveal it.
     */
    revealOnHover?: boolean;
  };
}

/** The leading glyph of a row. Put it in a `List.ItemAddon` at the start. It takes the props of `Icon`. */
function Icon(props: Icon.Props): React.ReactNode {
  return <IconBase data-list="icon" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `List.Icon.Props`
namespace Icon {
  export type Props = IconBase.Props;
}

/** The text column of a row. It takes the space between the addons and holds a title and a description. */
function ItemContent({ render, ...props }: ItemContent.Props): React.JSX.Element {
  return (
    <Stack
      render={render ?? <span />}
      flex="fill"
      gap="0"
      data-list="item-content"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `List.ItemContent.Props`
namespace ItemContent {
  export type Props = Stack.Props;
}

/**
 * The primary action of a `List.Item`: a button (or a rendered link) that stretches over the whole row.
 * Put it in `List.ItemTitle`. The row takes no click handler, so trailing buttons act on their own
 * without stopping propagation, and the row is reachable from the keyboard.
 */
function ItemTrigger({ render, className, ...props }: ItemTrigger.Props): React.JSX.Element {
  return (
    <Control.Action<'button'>
      data-list="item-trigger"
      variant="subtle"
      shape="text"
      render={render ?? <button type="button" />}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `List.ItemTrigger.Props`
namespace ItemTrigger {
  export type Props = Omit<Control.Action.Props<'button'>, 'variant' | 'tone' | 'emphasis' | 'size' | 'shape'>;
}

/** The row's label. It truncates on one line. */
function ItemTitle(props: ItemTitle.Props): React.JSX.Element {
  return <Text variant="label" overflow="truncate" data-list="item-title" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `List.ItemTitle.Props`
namespace ItemTitle {
  export type Props = React.ComponentProps<'span'>;
}

/** A quieter line under the title. It clamps to one line. */
function ItemDescription(props: ItemDescription.Props): React.JSX.Element {
  return <Text variant="description" overflow="clamp-1" data-list="item-description" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `List.ItemDescription.Props`
namespace ItemDescription {
  export type Props = React.ComponentProps<'span'>;
}

export type { ItemAddonAlign, ItemSize, ItemVariant };
export {
  Group,
  GroupHeader,
  GroupHeaderActions,
  GroupLabel,
  Icon,
  Item,
  ItemAddon,
  ItemButton,
  ItemContent,
  ItemDescription,
  ItemTitle,
  ItemTrigger,
  PopupContent,
  Root,
};
