import { cn } from '../../lib/utils';
import {
  type HeaderDescriptionProps,
  type HeaderMediaProps,
  type HeaderProps,
  type HeaderTitleProps,
} from '../header/Header';
import { Media } from '../media/Media';
import { Stack, type StackProps } from '../stack/Stack';
import { Text } from '../text/Text';
/**
 * A dashed frame around centered content. It is a `Stack`, so it takes every `Stack` and `Box` prop:
 * `bordered={false}` and `radius="0"` drop the frame for use inside a container that already has a border.
 */
type EmptyProps = StackProps;

function Empty({
  className,
  bordered = true,
  borderType = 'dashed',
  radius = 'lg',
  gap = 'md',
  ...props
}: EmptyProps): React.JSX.Element {
  return (
    <Stack
      data-slot="empty"
      data-stack-size="lg"
      p="xl"
      align='center'
      width="lg"
      bordered={bordered}
      borderType={borderType}
      radius={radius}
      gap={gap}
      className={cn('empty', className)}
      {...props}
    />
  );
}

type EmptyHeaderProps = HeaderProps;

/** The media, title and description stacked in a centered column. It is a `Header`, so it takes its props. */
function EmptyHeader({ ...props }: EmptyHeaderProps): React.JSX.Element {
  return (
    <Stack
      data-slot="empty-header"
      gap="0"
      align='center'
      {...props}
    />
  );
}

type EmptyMediaProps = HeaderMediaProps;

/** The leading media, centered above the title. It is a `HeaderMedia`, so it takes its props. */
function EmptyMedia({ className, ...props }: EmptyMediaProps): React.JSX.Element {
  return (
    <Media
      data-slot="empty-media"
      className={cn('empty-media', className)}
      {...props}
    />
  );
}

function EmptyTitle({ ...props }: HeaderTitleProps): React.JSX.Element {
  return (
    <Text
      data-slot="empty-title"
      variant='title-sm'
      align='center'
      {...props}
    />
  );
}

function EmptyDescription({ ...props }: HeaderDescriptionProps): React.JSX.Element {
  return (
    <Text
      data-slot="empty-title"
      variant='description'
      align='center'
      {...props}
    />
  );
}

function EmptyContent({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-slot="empty-content"
      data-stack="root"
      data-stack-size="sm"
      className={cn('empty-content', className)}
      {...props}
    />
  );
}

export {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
};
export type { EmptyHeaderProps, EmptyMediaProps, EmptyProps };
