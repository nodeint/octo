import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import type { Box } from '../box';
import { Media as MediaBase } from '../media';
import { Stack } from '../stack';
import { Text } from '../text';

type Size = 'lg' | 'md' | 'sm';

/** `start` sits beside the content. `top` takes its own line above it and keeps its size. */
type MediaPlacement = 'start' | 'top';

/** The size the nearest Header hands down. Outside a Header it is unset and the title and description fall back. */
const SizeContext = React.createContext<Size | undefined>(undefined);

const TITLE_ROLE: Record<Size, Text.Role> = { lg: 'title-md', md: 'title-sm', sm: 'label' };
const DESCRIPTION_ROLE: Record<Size, Text.Role> = { lg: 'body-lg', md: 'description', sm: 'description' };
const DESCRIPTION_OVERFLOW: Record<Size, Text.Overflow> = { lg: 'clamp-2', md: 'clamp-2', sm: 'clamp-3' };

/**
 * The strip of media, content and actions at the top of a section or card: a wrapping horizontal `Stack`.
 * It hands its `size` to `Header.Title` and `Header.Description`.
 */
function Root({ className, size = 'md', gap = 'sm', ...props }: Root.Props): React.JSX.Element {
  return (
    <SizeContext value={size}>
      <Stack
        data-header="root"
        data-header-size={size === 'md' ? undefined : size}
        className={className}
        orientation="horizontal"
        align="center"
        wrap
        gap={gap}
        {...props}
      />
    </SizeContext>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Header.Root.Props`
namespace Root {
  export type Props = Box.Props & {
    /** The type set of the title and description. `md` is the default and renders no size attribute. */
    size?: Size;
  };
}

/** The leading media: a `Media` that never shrinks. */
function Media({ placement = 'start', className, ...props }: Media.Props): React.JSX.Element {
  return (
    <MediaBase
      data-header="media"
      data-header-media-placement={placement === 'top' ? 'top' : undefined}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Header.Media.Props`
namespace Media {
  export type Props = MediaBase.Props & {
    placement?: MediaPlacement;
  };
}

/** A bare glyph beside the content, centered on the title's first line. Use `Header.Media` for a painted tile. */
function Icon({ className, ...props }: Icon.Props): React.JSX.Element {
  return (
    <div
      data-header="icon"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Header.Icon.Props`
namespace Icon {
  export type Props = React.ComponentProps<'div'>;
}

/** The text column: a vertical `Stack` that takes the free space. */
function Content({ className, ...props }: Content.Props): React.JSX.Element {
  return (
    <Stack
      data-header="content"
      gap="0"
      className={className}
      flex="1"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Header.Content.Props`
namespace Content {
  export type Props = Stack.Props;
}

/** The trailing actions: a horizontal `Stack` that never shrinks. */
function Action({ className, ...props }: Action.Props): React.JSX.Element {
  return (
    <Stack
      data-header="action"
      className={className}
      orientation="horizontal"
      alignSelf='start'
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Header.Action.Props`
namespace Action {
  export type Props = Stack.Props;
}

function Title({ render, ...props }: Title.Props): React.JSX.Element {
  const size = React.use(SizeContext);
  return (
    <Text<'div'>
      data-header="title"
      variant={size === undefined ? 'label' : TITLE_ROLE[size]}
      render={render ?? <div />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Header.Title.Props`
namespace Title {
  export type Props = useRender.ComponentProps<'div'> & Pick<Text.Props, 'tone' | 'emphasis'>;
}

function Description({ render, ...props }: Description.Props): React.JSX.Element {
  const size = React.use(SizeContext);
  return (
    <Text<'div'>
      data-header="description"
      variant={size === undefined ? 'description' : DESCRIPTION_ROLE[size]}
      emphasis="subtle"
      overflow={size === undefined ? undefined : DESCRIPTION_OVERFLOW[size]}
      render={render ?? <div />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Header.Description.Props`
namespace Description {
  export type Props = useRender.ComponentProps<'div'> & Pick<Text.Props, 'tone' | 'emphasis'>;
}

export { Action, Content, Description, Icon, Media, Root, Title };
export type { MediaPlacement, Size };
