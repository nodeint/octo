import type * as React from 'react';

import { Box } from '../box';
import { Grid } from '../grid';
import { Stack } from '../stack';
import { Text } from '../text';

type Size = 'sm' | 'md';

type Orientation = 'horizontal' | 'vertical';

/** The space between items, one step per size. */
const ITEM_GAP = { sm: 'xs', md: 'sm' } as const satisfies Record<Size, Box.Gap>;

/**
 * A `<dl>` of label and value pairs, one `Item` per pair. The items stack in one column, or fill the equal columns of
 * `columns`.
 */
function Root({
  size = 'md',
  orientation = 'horizontal',
  divided = false,
  columns,
  gap,
  render,
  ...props
}: Root.Props): React.JSX.Element {
  const shared = {
    'render': render ?? <dl />,
    'data-description-list': 'root',
    'data-size': size,
    'data-item-orientation': orientation,
    ...props,
  };
  if (columns !== undefined) {
    return <Grid columns={columns} gap={gap ?? 'lg'} {...shared} />;
  }
  // A divided list spaces its items with their padding, so the line sits midway between two of them.
  return (
    <Stack
      gap={gap ?? (divided ? '0' : ITEM_GAP[size])}
      divided={divided ? 'y' : undefined}
      data-divided={divided ? '' : undefined}
      {...shared}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DescriptionList.Root.Props`
namespace Root {
  export type Props = Omit<Stack.Props, 'orientation' | 'wrap' | 'align' | 'divided'> & {
    /** The text size of the list and the space between its items. Default `md`. */
    size?: Size;
    /** How each item places its value: at the end of the label's line, or under the label. Default `horizontal`. */
    orientation?: Orientation;
    /** Draws a line between items. It applies to a list in one column, not with `columns`. */
    divided?: boolean;
    /** Lays the items out in this many equal columns, as `Grid` takes them. */
    columns?: Grid.Props['columns'];
  };
}

/** One label and its value. */
function Item(props: Item.Props): React.JSX.Element {
  return <Box data-description-list="item" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DescriptionList.Item.Props`
namespace Item {
  export type Props = Box.Props;
}

/**
 * The name of the pair, a `<dt>`. It can hold a mark such as a `Dot` before its text. It wraps; to truncate, wrap the
 * text in a `Text` with `overflow="truncate"`.
 */
function Label(props: Label.Props): React.JSX.Element {
  return <Text<'dt'> render={<dt />} emphasis="subtle" data-description-list="label" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DescriptionList.Label.Props`
namespace Label {
  export type Props = Text.Props<'dt'>;
}

/** The value of the pair, a `<dd>`: text, or an element such as a `Badge`. */
function Value(props: Value.Props): React.JSX.Element {
  return <Text<'dd'> render={<dd />} emphasis="strong" data-description-list="value" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DescriptionList.Value.Props`
namespace Value {
  export type Props = Text.Props<'dd'>;
}

export { Item, Label, Root, Value };
export type { Orientation, Size };
