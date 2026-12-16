import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { createContext, use } from 'react';

import type { SurfaceEmphasis, SurfaceTone } from '../../lib/paint';
import { Box } from '../box';

type Size = 'md' | 'sm' | 'lg';

const GroupContext = createContext<Size | undefined>(undefined);

function Root({
  className,
  size,
  ...props
}: Root.Props): React.JSX.Element {
  const groupSize = use(GroupContext);
  return (
    <AvatarPrimitive.Root
      {...props}
      data-avatar="root"
      data-size={groupSize ?? size ?? 'md'}
      className={className}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Avatar.Root.Props`
namespace Root {
  export type Props = AvatarPrimitive.Root.Props & {
    /** Ignored inside an `Avatar.Group` that sets `size`. Default `md`. */
    size?: Size;
  };
}

function Image({ className, ...props }: Image.Props): React.JSX.Element {
  return (
    <AvatarPrimitive.Image
      data-avatar="image"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Avatar.Image.Props`
namespace Image {
  export type Props = AvatarPrimitive.Image.Props;
}

function Fallback({
  className,
  render,
  tone,
  emphasis = 'solid-subtle',
  ...props
}: Fallback.Props): React.JSX.Element {
  const paint = tone === undefined ? <Box variant="secondary" /> : <Box tone={tone} emphasis={emphasis} />;
  return (
    <AvatarPrimitive.Fallback
      render={render ?? paint}
      data-avatar="fallback"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Avatar.Fallback.Props`
namespace Fallback {
  export type Props = AvatarPrimitive.Fallback.Props & {
    /** The color of the fallback; the neutral secondary paint without it. Ignored with `render`. */
    tone?: SurfaceTone;
    /** How the fallback paints in its `tone`; `solid-subtle` by default. Ignored without `tone`. */
    emphasis?: SurfaceEmphasis;
  };
}

function Badge({
  className,
  render,
  ...props
}: Badge.Props): React.JSX.Element {
  return (
    <Box<'span'>
      variant="primary"
      render={render ?? <span />}
      data-avatar="badge"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Avatar.Badge.Props`
namespace Badge {
  export type Props = useRender.ComponentProps<'span'>;
}

function Group({
  className,
  render,
  size,
  ...props
}: Group.Props): React.JSX.Element {
  const element = useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>({ 'data-avatar': 'group', className } as React.ComponentProps<'div'>, props),
    render,
    state: { slot: 'avatar-group', size },
  });
  return <GroupContext value={size}>{element}</GroupContext>;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Avatar.Group.Props`
namespace Group {
  export type Props = useRender.ComponentProps<'div'> & {
    /** The size of every avatar and the count in the group; wins over each avatar's own `size`. */
    size?: Size;
  };
}

function GroupCount({
  className,
  render,
  ...props
}: GroupCount.Props): React.JSX.Element {
  return (
    <Box<'div'>
      variant="secondary"
      render={render ?? <div />}
      data-avatar="group-count"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Avatar.GroupCount.Props`
namespace GroupCount {
  export type Props = useRender.ComponentProps<'div'>;
}

export type { Size };
export { Badge, Fallback, Group, GroupCount, Image, Root };
