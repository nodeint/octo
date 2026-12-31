import { Icon } from '../icon';
import { LinkButton } from '../link-button';
import { Stack } from '../stack';
import { TextButton } from '../text-button';

function Root({ className, ...props }: Root.Props): React.JSX.Element {
  return (
    <nav
      aria-label="breadcrumb"
      data-breadcrumb="root"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Breadcrumb.Root.Props`
namespace Root {
  export type Props = React.ComponentProps<'nav'>;
}

function List({ render, ...props }: List.Props): React.JSX.Element {
  return (
    <Stack
      render={render ?? <ol />}
      orientation="horizontal"
      gap="sm"
      data-breadcrumb="list"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Breadcrumb.List.Props`
namespace List {
  export type Props = Stack.Props;
}

function Item({ render, ...props }: Item.Props): React.JSX.Element {
  return (
    <Stack
      render={render ?? <li />}
      orientation="horizontal"
      gap="sm"
      data-breadcrumb="item"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Breadcrumb.Item.Props`
namespace Item {
  export type Props = Stack.Props;
}

/** A link to an ancestor page. It renders an `<a>` that underlines on hover; pass `render` to swap in a router link. */
function Link(props: Link.Props): React.JSX.Element {
  return (
    <LinkButton
      tone="base"
      emphasis="control-subtle"
      data-breadcrumb="link"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Breadcrumb.Link.Props`
namespace Link {
  export type Props = Omit<LinkButton.Props, 'tone' | 'emphasis'>;
}

/**
 * A level that runs an action instead of navigating, such as the trigger of a menu of its siblings.
 * It renders a `<button>`.
 */
function Button(props: Button.Props): React.JSX.Element {
  return (
    <TextButton
      variant="subtle"
      data-breadcrumb="button"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Breadcrumb.Button.Props`
namespace Button {
  export type Props = Omit<TextButton.Props, 'tone' | 'emphasis' | 'variant'> & {
    /** The `TextButton` paint preset. Default `subtle`. */
    variant?: TextButton.Variant;
  };
}

/** The current page: not a link, so it takes no action. */
function Page({ className, ...props }: Page.Props): React.JSX.Element {
  return (
    <span
      role="link"
      aria-disabled="true"
      aria-current="page"
      data-breadcrumb="page"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Breadcrumb.Page.Props`
namespace Page {
  export type Props = React.ComponentProps<'span'>;
}

/** The mark between two levels. Put an `Icon` such as `chevron-right` in it. */
function Separator({ className, children = <Icon name="chevron-right" />, ...props }: Separator.Props): React.JSX.Element {
  return (
    <li
      data-tone="base"
      data-emphasis="control-subtle"
      role="presentation"
      aria-hidden="true"
      data-breadcrumb="separator"
      className={className}
      {...props}
    >
      {children}
    </li>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Breadcrumb.Separator.Props`
namespace Separator {
  export type Props = React.ComponentProps<'li'>;
}

/**
 * A decorative placeholder for hidden levels, hidden from assistive technology. Put an `Icon` such as
 * `more-horizontal` in it. Name the control that opens the hidden levels, such as a `Breadcrumb.Button` with an
 * `aria-label`, since this slot is not announced.
 */
function Ellipsis({ className, ...props }: Ellipsis.Props): React.JSX.Element {
  return (
    <span
      role="presentation"
      aria-hidden="true"
      data-icon-size="md"
      data-breadcrumb="ellipsis"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Breadcrumb.Ellipsis.Props`
namespace Ellipsis {
  export type Props = React.ComponentProps<'span'>;
}

export { Button, Ellipsis, Item, Link, List, Page, Root, Separator };
