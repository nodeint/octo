'use client';

import { Popover as PopoverPrimitive } from '@base-ui/react/popover';
import * as React from 'react';

import type { PopupWidth } from '../../lib/popup-width';
import { Panel } from '../panel';

/**
 * A popover: assemble `Popover.Root`, a `Popover.Trigger`, and in a `Popover.Portal` a `Popover.Positioner` that
 * holds the `Popover.Popup` and, in it, a `Popover.Content`.
 */
function Root(props: Root.Props): React.JSX.Element {
  return <PopoverPrimitive.Root {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Root.Props`
namespace Root {
  export type Props = PopoverPrimitive.Root.Props;
}

function Trigger({ className, ...props }: Trigger.Props): React.JSX.Element {
  return <PopoverPrimitive.Trigger data-popover="trigger" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Trigger.Props`
namespace Trigger {
  export type Props = PopoverPrimitive.Trigger.Props;
}

function Portal(props: Portal.Props): React.JSX.Element {
  return <PopoverPrimitive.Portal data-popover="portal" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Portal.Props`
namespace Portal {
  export type Props = PopoverPrimitive.Portal.Props;
}

/** Places the popup against the trigger, or against `anchor`. Put it in the `Popover.Portal`. */
function Positioner({
  className,
  align = 'center',
  alignOffset = 0,
  side = 'bottom',
  sideOffset = 4,
  ...props
}: Positioner.Props): React.JSX.Element {
  return (
    <PopoverPrimitive.Positioner
      data-popover="positioner"
      data-popup="positioner"
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Positioner.Props`
namespace Positioner {
  export type Props = PopoverPrimitive.Positioner.Props;
}

/** The popover surface, placed by its `Popover.Positioner`. Compose a `Popover.Content` inside it. */
function Popup({ className, ...props }: Popup.Props): React.JSX.Element {
  return (
    <PopoverPrimitive.Popup
      data-popover="popup"
      data-popup="popup"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Popup.Props`
namespace Popup {
  export type Props = PopoverPrimitive.Popup.Props;
}

/**
 * The popover's surface: a `Panel.Root` painted as an elevated base surface, so its parts are the `Panel` parts. Its
 * `width` sizes the whole popover. Put it inside a `Popover.Popup`, around the header, body and footer.
 */
function Content({ className, width, size = 'sm', ...props }: Content.Props): React.JSX.Element {
  return (
    <Panel.Root
      data-popover="content"
      data-popup="content"
      data-popup-width={width}
      size={size}
      tone="base"
      emphasis="surface-elevate"
      shadow="floating"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Content.Props`
namespace Content {
  export type Props = Omit<Panel.Root.Props, 'width'> & {
    /**
     * A step of the `--popup-w-*` scale, or `anchor` for the width of the anchor, for a panel that opens over its own
     * field. Omitted, the popover is as wide as its content.
     */
    width?: PopupWidth;
  };
}

function Header({ className, ...props }: Header.Props): React.JSX.Element {
  return <Panel.Header data-popover="header" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Header.Props`
namespace Header {
  export type Props = Panel.Header.Props;
}

function HeaderMedia({ className, ...props }: HeaderMedia.Props): React.JSX.Element {
  return <Panel.HeaderMedia data-popover="header-media" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.HeaderMedia.Props`
namespace HeaderMedia {
  export type Props = Panel.HeaderMedia.Props;
}

function HeaderContent({ className, ...props }: HeaderContent.Props): React.JSX.Element {
  return <Panel.HeaderContent data-popover="header-content" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.HeaderContent.Props`
namespace HeaderContent {
  export type Props = Panel.HeaderContent.Props;
}

function HeaderAction({ className, ...props }: HeaderAction.Props): React.JSX.Element {
  return <Panel.HeaderAction data-popover="header-action" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.HeaderAction.Props`
namespace HeaderAction {
  export type Props = Panel.HeaderAction.Props;
}

function Title({ className, render, ...props }: Title.Props): React.JSX.Element {
  return (
    <PopoverPrimitive.Title
      data-popover="title"
      className={className}
      render={render ?? <Panel.HeaderTitle />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Title.Props`
namespace Title {
  export type Props = PopoverPrimitive.Title.Props;
}

function Description({ className, render, ...props }: Description.Props): React.JSX.Element {
  return (
    <PopoverPrimitive.Description
      data-popover="description"
      className={className}
      render={render ?? <Panel.HeaderDescription />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Description.Props`
namespace Description {
  export type Props = PopoverPrimitive.Description.Props;
}

/** The content between header and footer. For a tall popover use a `Panel.ScrollArea` instead. */
function Body({ className, ...props }: Body.Props): React.JSX.Element {
  return <Panel.Body data-popover="body" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Body.Props`
namespace Body {
  export type Props = Panel.Body.Props;
}

/** The band of actions. They are right-aligned unless `justify` says otherwise. */
function Footer({ className, ...props }: Footer.Props): React.JSX.Element {
  return <Panel.Footer data-popover="footer" className={className} justify="flex-end" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Footer.Props`
namespace Footer {
  export type Props = Panel.Footer.Props;
}

/**
 * Positioning anchor for Popover (cell / virtual caret). Base UI Trigger with
 * `nativeButton={false}`: compose via `render={…}`, not Radix `asChild`.
 */
function Anchor({ className, ...props }: Anchor.Props): React.JSX.Element {
  return <PopoverPrimitive.Trigger data-popover="anchor" nativeButton={false} className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Anchor.Props`
namespace Anchor {
  export type Props = PopoverPrimitive.Trigger.Props;
}

export {
  Anchor,
  Body,
  Content,
  Description,
  Footer,
  Header,
  HeaderAction,
  HeaderContent,
  HeaderMedia,
  Popup,
  Portal,
  Positioner,
  Root,
  Title,
  Trigger,
};
