'use client';

import { Popover as PopoverPrimitive } from '@base-ui/react/popover';
import * as React from 'react';

import { Box } from '../box';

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
      data-floating="positioner"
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
      data-floating="popup"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Popup.Props`
namespace Popup {
  export type Props = PopoverPrimitive.Popup.Props;
}

/** The panel, painted as an elevated base surface. Put it inside a `Popover.Popup`, around the header and body. */
function Content({ className, width, inset, anchorWidth, ...props }: Content.Props): React.JSX.Element {
  return (
    <Box
      data-popover="content"
      data-inset={inset}
      data-width={anchorWidth ? 'anchor' : undefined}
      tone="base"
      emphasis="surface-elevate"
      width={width}
      p="md"
      {...(inset === 'none' && { px: '0', py: '0' })}
      gap="sm"
      radius="md"
      shadow="floating"
      bordered={true}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Content.Props`
namespace Content {
  export type Props = React.ComponentProps<'div'> & {
    /** A step of the `--surface-w-*` scale or `full`. Omitted, the popover is as wide as its content. */
    width?: Box.Width;
    /** `none` drops the padding and caps the height to the viewport, for content that paints its own edges. */
    inset?: 'none';
    /** Match the width of the anchor, for a panel that opens over its own field. Use it without `width`. */
    anchorWidth?: boolean;
  };
}

function Header({ className, ...props }: Header.Props): React.JSX.Element {
  return <div data-popover="header" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Header.Props`
namespace Header {
  export type Props = React.ComponentProps<'div'>;
}

function Title({ className, ...props }: Title.Props): React.JSX.Element {
  return <PopoverPrimitive.Title data-popover="title" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Title.Props`
namespace Title {
  export type Props = PopoverPrimitive.Title.Props;
}

function Description({ className, ...props }: Description.Props): React.JSX.Element {
  return <PopoverPrimitive.Description data-popover="description" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Popover.Description.Props`
namespace Description {
  export type Props = PopoverPrimitive.Description.Props;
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

export { Anchor, Content, Description, Header, Popup, Portal, Positioner, Root, Title, Trigger };
