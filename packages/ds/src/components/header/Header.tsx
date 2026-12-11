import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import type { BoxProps } from '../box/Box';
import type { MediaProps } from '../media/Media';
import { Media } from '../media/Media';
import type { StackProps } from '../stack/Stack';
import { Stack } from '../stack/Stack';
import type { TextOverflow, TextRole } from '../text/Text';
import { Text } from '../text/Text';

type HeaderSize = 'lg' | 'md' | 'sm';

type HeaderProps = BoxProps & {
  /** The type set of the title and description. `md` is the default and renders no size attribute. */
  size?: HeaderSize;
};

/** `start` sits beside the content. `top` takes its own line above it and keeps its size. */
type HeaderMediaPlacement = 'start' | 'top';

type HeaderMediaProps = MediaProps & {
  placement?: HeaderMediaPlacement;
};
type HeaderIconProps = React.ComponentProps<'div'>;
type HeaderContentProps = StackProps;
type HeaderActionProps = StackProps;
type HeaderTitleProps = useRender.ComponentProps<'div'>;
type HeaderDescriptionProps = useRender.ComponentProps<'div'>;

/** The size the nearest Header hands down. Outside a Header it is unset and the title and description fall back. */
const HeaderSizeContext = React.createContext<HeaderSize | undefined>(undefined);

const TITLE_ROLE: Record<HeaderSize, TextRole> = { lg: 'title-md', md: 'title-sm', sm: 'label' };
const DESCRIPTION_ROLE: Record<HeaderSize, TextRole> = { lg: 'body-lg', md: 'description', sm: 'description' };
const DESCRIPTION_OVERFLOW: Record<HeaderSize, TextOverflow> = { lg: 'clamp-2', md: 'clamp-2', sm: 'clamp-3' };

function Header({ className, size = 'md', gap = 'sm', ...props }: HeaderProps): React.JSX.Element {
  return (
    <HeaderSizeContext value={size}>
      <Stack
        data-slot="header"
        data-header="root"
        data-header-size={size === 'md' ? undefined : size}
        className={className}
        orientation="horizontal"
        align="center"
        wrap
        gap={gap}
        {...props}
      />
    </HeaderSizeContext>
  );
}

function HeaderMedia({ placement = 'start', className, ...props }: HeaderMediaProps): React.JSX.Element {
  return (
    <Media
      data-slot="header-media"
      data-header="media"
      data-header-media-placement={placement === 'top' ? 'top' : undefined}
      className={className}
      {...props}
    />
  );
}

/** A bare glyph beside the content, centered on the title's first line. Use HeaderMedia for a painted tile. */
function HeaderIcon({ className, ...props }: HeaderIconProps): React.JSX.Element {
  return (
    <div
      data-slot="header-icon"
      data-header="icon"
      className={className}
      {...props}
    />
  );
}

function HeaderContent({ className, ...props }: HeaderContentProps): React.JSX.Element {
  return (
    <Stack
      data-slot="header-content"
      data-header="content"
      gap="0"
      className={className}
      flex='1'
      {...props}
    />
  );
}

function HeaderAction({ className, ...props }: HeaderActionProps): React.JSX.Element {
  return (
    <Stack
      data-slot="header-action"
      data-header="actions"
      className={className}
      orientation="horizontal"
      gap="sm"
      {...props}
    />
  );
}

function HeaderTitle({ render = <div />, ...props }: HeaderTitleProps): React.JSX.Element {
  const size = React.use(HeaderSizeContext);
  return (
    <Text<'div'>
      data-slot="header-title"
      data-header="title"
      variant={size === undefined ? 'label' : TITLE_ROLE[size]}
      render={render}
      {...props}
    />
  );
}

function HeaderDescription({ render = <div />, ...props }: HeaderDescriptionProps): React.JSX.Element {
  const size = React.use(HeaderSizeContext);
  return (
    <Text<'div'>
      data-slot="header-description"
      data-header="description"
      variant={size === undefined ? 'description' : DESCRIPTION_ROLE[size]}
      emphasis="subtle"
      overflow={size === undefined ? undefined : DESCRIPTION_OVERFLOW[size]}
      render={render}
      {...props}
    />
  );
}

export { Header, HeaderAction, HeaderContent, HeaderDescription, HeaderIcon, HeaderMedia, HeaderTitle };
export type {
  HeaderActionProps,
  HeaderContentProps,
  HeaderDescriptionProps,
  HeaderIconProps,
  HeaderMediaPlacement,
  HeaderMediaProps,
  HeaderProps,
  HeaderSize,
  HeaderTitleProps,
};
