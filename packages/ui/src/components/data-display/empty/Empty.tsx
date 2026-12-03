import { cn } from '../../../lib/utils';

type EmptyVariant = 'default' | 'plain'

function Empty({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'div'> & {
  /** `plain` sits inside a frame that already has a border. */
  variant?: EmptyVariant
}): React.JSX.Element {
  return (
    <div
      data-slot="empty"
      data-stack-size="lg"
      data-variant={variant}
      className={cn('stack empty', className)}
      {...props}
    />
  );
}

function EmptyHeader({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-slot="empty-header"
      data-stack-size="xs"
      data-list-item-type="header"
      className={cn('stack empty-header', className)}
      {...props}
    />
  );
}

function EmptyTitle({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-slot="empty-title"
      className={cn('list-item-title empty-title', className)}
      {...props}
    />
  );
}

function EmptyDescription({ className, ...props }: React.ComponentProps<'p'>): React.JSX.Element {
  return (
    <div
      data-slot="empty-description"
      className={cn('list-item-description empty-description', className)}
      {...props}
    />
  );
}

function EmptyContent({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-slot="empty-content"
      data-stack-size="sm"
      className={cn('stack empty-content', className)}
      {...props}
    />
  );
}

export {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
};
export type { EmptyVariant };
