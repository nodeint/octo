import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import type { Box } from '../box';
import { Media as MediaBase } from '../media';
import { Separator as SeparatorBase } from '../separator';
import { Stack } from '../stack';
import { Text } from '../text';

type Size = 'sm' | 'md';

/** The media step an item hands to its media: the row size picks one step of the media scale. */
const ITEM_MEDIA_SIZE = { sm: 'md', md: 'md' } as const satisfies Record<Size, string>;

/** The radius, padding and gap steps of a row, one set per size. */
const ITEM_BOX = {
  sm: { radius: 'sm', inset: 'sm', gap: 'sm' },
  md: { radius: 'md', inset: 'md', gap: 'sm' },
} as const satisfies Record<Size, { radius: Box.Radius, inset: Box.Padding, gap: Box.Gap }>;

/**
 * The size of the enclosing `Item.Group`, or null outside one.
 * Inside a group a plain row is a `listitem` of the group's `list`.
 * It takes the group's size and has no border or corners.
 */
const GroupContext = React.createContext<Size | null>(null);

/** The size of the enclosing `Item.Root`, so its media takes the matching step. */
const SizeContext = React.createContext<Size | null>(null);

/**
 * One bordered surface that holds its rows with no gap. The rows drop their own border and corners;
 * put an `Item.Separator` between them. `size` sizes every row in the group.
 */
function Group({ size = 'md', className, ...props }: Group.Props): React.JSX.Element {
  return (
    <GroupContext.Provider value={size}>
      <Stack
        role="list"
        gap="0"
        bordered
        radius={ITEM_BOX[size].radius}
        data-item="group"
        className={className}
        {...props}
      />
    </GroupContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Item.Group.Props`
namespace Group {
  export type Props = Stack.Props & { size?: Size };
}

/**
 * A quiet label for one `Item.Group`, such as a day in a history list.
 * Give it an `id` and point the group at it with `aria-labelledby`.
 * Give it the `size` of the rows it names, so its text starts on their text edge.
 */
function GroupLabel({ size = 'md', render, ...props }: GroupLabel.Props): React.JSX.Element {
  return (
    <Stack
      render={render ?? <Text variant="label-sm" />}
      data-item="group-label"
      data-size={size}
      px={ITEM_BOX[size].inset}
      pt={ITEM_BOX[size].inset}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Item.GroupLabel.Props`
namespace GroupLabel {
  export type Props = Stack.Props & { size?: Size };
}

function Separator({ ...props }: Separator.Props): React.JSX.Element {
  return <SeparatorBase data-item="separator" orientation="horizontal" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Item.Separator.Props`
namespace Separator {
  export type Props = SeparatorBase.Props;
}

/** An `Item.Root` is a horizontal, wrapping `Stack`. It is `md` unless given a `size` or sized by its `Item.Group`. */
function Root({
  size: sizeProp,
  render,
  className,
  ...props
}: Root.Props): React.JSX.Element {
  const groupSize = React.useContext(GroupContext);
  const size = sizeProp ?? groupSize ?? 'md';
  // A rendered element (a button, a link) keeps its own role.
  const role = groupSize !== null && render === undefined ? 'listitem' : undefined;
  const box = ITEM_BOX[size];
  return (
    <SizeContext.Provider value={size}>
      <Stack
        orientation="horizontal"
        align="center"
        wrap
        tone="base"
        emphasis="control-ghost"
        bordered={groupSize === null ? true : undefined}
        width="full"
        radius={groupSize === null ? box.radius : '0'}
        p={box.inset}
        gap={box.gap}
        role={role}
        render={render}
        data-item="root"
        className={className}
        data-size={size}
        {...props}
      />
    </SizeContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Item.Root.Props`
namespace Root {
  export type Props = Omit<Stack.Props, 'variant' | 'orientation' | 'wrap'> & {
    /** The row size. Unset, the row takes its enclosing `Item.Group`'s size, or `md`. */
    size?: Size;
  };
}

/** The row's mark. It takes the media step of the row's size unless given a `size`. */
function Media({ size, radius = 'adaptive', variant = 'secondary', ...props }: Media.Props): React.JSX.Element {
  const itemSize = React.useContext(SizeContext);
  const groupSize = React.useContext(GroupContext);
  const rowSize = itemSize ?? groupSize ?? 'md';
  return (
    <MediaBase
      size={size ?? ITEM_MEDIA_SIZE[rowSize]}
      data-item="media"
      radius={radius}
      variant={variant}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Item.Media.Props`
namespace Media {
  export type Props = MediaBase.Props;
}

function Content({ style, ...props }: Content.Props): React.JSX.Element {
  return (
    <Stack
      flex="1"
      gap="xs"
      style={{ minWidth: 0, maxWidth: '100%', ...style }}
      data-item="content"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Item.Content.Props`
namespace Content {
  export type Props = Stack.Props;
}

/**
 * The row's title. Plain text truncates; with an element beside the text (a badge), wrap the text in a `Text` with
 * `overflow="truncate"` so it shrinks and the element stays whole.
 */
function Title({ render, ...props }: Title.Props): React.JSX.Element {
  return (
    <Stack
      orientation="horizontal"
      gap="xs"
      render={render ?? <Text variant="label" lineHeight="none" />}
      data-item="title"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Item.Title.Props`
namespace Title {
  export type Props = Stack.Props;
}

/**
 * The row's primary action: a button (or a rendered link) that stretches over the whole row.
 * Put it in `Item.Title`. The row itself takes no click handler, so `Item.Actions` controls
 * act on their own without stopping propagation, and the row is reachable from the keyboard.
 */
function Trigger({ className, render, ...props }: Trigger.Props): React.JSX.Element {
  return useRender({
    defaultTagName: 'button',
    props: mergeProps<'button'>(
      {
        type: render === undefined ? 'button' : undefined,
        'className': className,
        'data-item': 'trigger',
      } as React.ComponentProps<'button'>,
      props
    ),
    render,
    state: { slot: 'item-trigger' },
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Item.Trigger.Props`
namespace Trigger {
  export type Props = useRender.ComponentProps<'button'>;
}

/** Metadata under the description, such as a time or a count. One step quieter than `Item.Description`. */
function Meta({ ...props }: Meta.Props): React.JSX.Element {
  return <Text<'p'> render={<p />} variant="caption" overflow="clamp-1" data-item="meta" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Item.Meta.Props`
namespace Meta {
  export type Props = React.ComponentProps<'p'>;
}

function Description({ ...props }: Description.Props): React.JSX.Element {
  return <Text<'p'> render={<p />} variant="description" overflow="clamp-3" data-item="description" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Item.Description.Props`
namespace Description {
  export type Props = React.ComponentProps<typeof Text<'p'>>;
}

function Actions({ ...props }: Actions.Props): React.JSX.Element {
  return <Stack orientation="horizontal" gap="sm" z="raised" data-item="actions" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Item.Actions.Props`
namespace Actions {
  export type Props = Stack.Props;
}

function Header({ ...props }: Header.Props): React.JSX.Element {
  return <Stack data-item="header" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Item.Header.Props`
namespace Header {
  export type Props = Stack.Props;
}

function Footer({ style, ...props }: Footer.Props): React.JSX.Element {
  return (
    <Stack
      orientation="horizontal"
      width="full"
      gap="sm"
      z="raised"
      style={{ justifyContent: 'space-between', ...style }}
      data-item="footer"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Item.Footer.Props`
namespace Footer {
  export type Props = Stack.Props;
}

export {
  Actions,
  Content,
  Description,
  Footer,
  Group,
  GroupLabel,
  Header,
  Media,
  Meta,
  Root,
  Separator,
  Title,
  Trigger,
};
export type { Size };
