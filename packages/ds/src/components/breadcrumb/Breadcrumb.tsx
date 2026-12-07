import { cn } from '../../lib/utils';
import { Icon } from '../icon/Icon';
import { LinkButton, type LinkButtonProps } from '../link-button/LinkButton';
import { Stack, type StackProps } from '../stack/Stack';
import { TextButton, type TextButtonProps, type TextButtonVariant } from '../text-button/TextButton';

function Breadcrumb({ className, ...props }: React.ComponentProps<'nav'>): React.JSX.Element {
  return (
    <nav
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      className={cn(className)}
      {...props}
    />
  );
}

function BreadcrumbList(props: StackProps): React.JSX.Element {
  return (
    <Stack
      render={<ol />}
      data-slot="breadcrumb-list"
      orientation="horizontal"
      gap="sm"
      {...props}
    />
  );
}

function BreadcrumbItem(props: StackProps): React.JSX.Element {
  return (
    <Stack
      render={<li />}
      data-slot="breadcrumb-item"
      orientation="horizontal"
      gap="sm"
      {...props}
    />
  );
}

type BreadcrumbLinkProps = Omit<LinkButtonProps, 'tone' | 'emphasis'>;

/** A link to an ancestor page. It renders an `<a>` that underlines on hover; pass `render` to swap in a router link. */
function BreadcrumbLink(props: BreadcrumbLinkProps): React.JSX.Element {
  return (
    <LinkButton
      data-slot="breadcrumb-link"
      tone="base"
      emphasis="ghost-subtle"
      {...props}
    />
  );
}

type BreadcrumbButtonProps = Omit<TextButtonProps, 'tone' | 'emphasis' | 'variant'> & {
  /** The `TextButton` paint preset. Default `muted`. */
  variant?: TextButtonVariant;
};

/**
 * A level that runs an action instead of navigating, such as the trigger of a menu of its siblings.
 * It renders a `<button>`.
 */
function BreadcrumbButton(props: BreadcrumbButtonProps): React.JSX.Element {
  return (
    <TextButton
      data-slot="breadcrumb-button"
      variant="muted"
      {...props}
    />
  );
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<'span'>): React.JSX.Element {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      {...props}
    />
  );
}

function BreadcrumbSeparator({
  children,
  ...props
}: React.ComponentProps<'li'>): React.JSX.Element {
  return (
    <li
      data-slot="breadcrumb-separator"
      data-paint="base-ghost-subtle"
      role="presentation"
      aria-hidden="true"
      {...props}
    >
      {children ?? <Icon name="chevron-right" />}
    </li>
  );
}

function BreadcrumbEllipsis({
  ...props
}: React.ComponentProps<'span'>): React.JSX.Element {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      data-icon-size="md"
      {...props}
    >
      <Icon name="more-horizontal" />
      <span className="sr-only">More</span>
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
};
export type { BreadcrumbButtonProps, BreadcrumbLinkProps };
