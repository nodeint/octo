import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { createContext, use } from 'react';

import { cn } from '../../lib/utils';
import { Box } from '../box/Box';

type AvatarSize = 'md' | 'sm' | 'lg'

type AvatarProps = AvatarPrimitive.Root.Props & {
  /** Ignored inside an `AvatarGroup` that sets `size`. Default `md`. */
  size?: AvatarSize
}

type AvatarGroupProps = useRender.ComponentProps<'div'> & {
  /** The size of every avatar and the count in the group; wins over each avatar's own `size`. */
  size?: AvatarSize
}

const AvatarGroupContext = createContext<AvatarSize | undefined>(undefined);

function Avatar({
  className,
  size,
  ...props
}: AvatarProps): React.JSX.Element {
  const groupSize = use(AvatarGroupContext);
  return (
    <AvatarPrimitive.Root
      {...props}
      data-slot="avatar"
      data-size={groupSize ?? size ?? 'md'}
      className={cn('avatar', className)}
    />
  );
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props): React.JSX.Element {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn('avatar-image', className)}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  ...props
}: AvatarPrimitive.Fallback.Props): React.JSX.Element {
  return (
    <AvatarPrimitive.Fallback
      render={<Box variant="secondary" />}
      data-slot="avatar-fallback"
      className={cn('avatar-fallback', className)}
      {...props}
    />
  );
}

function AvatarBadge({
  className,
  render,
  ...props
}: useRender.ComponentProps<'span'>): React.JSX.Element {
  return (
    <Box<'span'>
      variant="primary"
      render={render ?? <span />}
      data-slot="avatar-badge"
      className={cn('avatar-badge', className)}
      {...props}
    />
  );
}

function AvatarGroup({
  className,
  render,
  size,
  ...props
}: AvatarGroupProps): React.JSX.Element {
  const element = useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>({ className: cn('avatar-group', className) }, props),
    render,
    state: { slot: 'avatar-group', size },
  });
  return <AvatarGroupContext value={size}>{element}</AvatarGroupContext>;
}

function AvatarGroupCount({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.JSX.Element {
  return (
    <Box<'div'>
      variant="secondary"
      render={render ?? <div />}
      data-slot="avatar-group-count"
      className={cn('avatar-group-count', className)}
      {...props}
    />
  );
}

export {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
};
export type { AvatarGroupProps, AvatarProps, AvatarSize };
