import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import { cn } from '../../lib/utils';
import type { BoxProps } from '../box/Box';
import { Box } from '../box/Box';
import type { MediaProps } from '../media/Media';
import { Media } from '../media/Media';
import { Stack } from '../stack/Stack';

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
type HeaderContentProps = React.ComponentProps<'div'>;
type HeaderActionProps = React.ComponentProps<'div'>;
type HeaderTitleProps = useRender.ComponentProps<'div'>;
type HeaderDescriptionProps = useRender.ComponentProps<'div'>;

function Header({ className, size = 'md', gap ='sm', ...props }: HeaderProps): React.JSX.Element {
  return (
    <Stack
      data-slot="header"
      data-header-size={size === 'md' ? undefined : size}
      className={cn('header', className)}
      orientation="horizontal"
      gap={gap}
      {...props}
    />
  );
}

function HeaderMedia({ placement = 'start', className, ...props }: HeaderMediaProps): React.JSX.Element {
  return (
    <Media
      data-slot="header-media"
      data-header-media-placement={placement === 'top' ? 'top' : undefined}
      className={cn('header-media', className)}
      {...props}
    />
  );
}

/** A bare glyph beside the content, centered on the title's first line. Use HeaderMedia for a painted tile. */
function HeaderIcon({ className, ...props }: HeaderIconProps): React.JSX.Element {
  return (
    <div
      data-slot="header-icon"
      className={cn('header-icon', className)}
      {...props}
    />
  );
}

function HeaderContent({ className, ...props }: HeaderContentProps): React.JSX.Element {
  return (
    <div
      data-slot="header-content"
      className={cn('header-content', className)}
      {...props}
    />
  );
}

function HeaderAction({ className, ...props }: HeaderActionProps): React.JSX.Element {
  return (
    <div
      data-slot="header-action"
      className={cn('header-actions', className)}
      {...props}
    />
  );
}

function HeaderTitle({ className, render, ...props }: HeaderTitleProps): React.JSX.Element {
  return useRender({
    defaultTagName: 'div',
    props: { 'data-slot': 'header-title', ...props, className: cn('header-title', className) },
    render,
  });
}

function HeaderDescription({ className, render, ...props }: HeaderDescriptionProps): React.JSX.Element {
  return useRender({
    defaultTagName: 'div',
    props: { 'data-slot': 'header-description', ...props, className: cn('header-description', className) },
    render,
  });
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
