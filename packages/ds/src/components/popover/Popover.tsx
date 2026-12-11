'use client';

import { Popover as PopoverPrimitive } from '@base-ui/react/popover';
import * as React from 'react';

import { Box, type BoxSize } from '../box/Box';

function Popover({ ...props }: PopoverPrimitive.Root.Props): React.JSX.Element {
  return <PopoverPrimitive.Root data-slot="popover" data-popover="root" {...props} />;
}

function PopoverTrigger({ ...props }: PopoverPrimitive.Trigger.Props): React.JSX.Element {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" data-popover="trigger" {...props} />;
}

type PopoverPopupProps = PopoverPrimitive.Popup.Props &
  Pick<
    PopoverPrimitive.Positioner.Props,
    'align' | 'alignOffset' | 'side' | 'sideOffset' | 'collisionAvoidance' | 'anchor'
  >

/** The popover surface in a portal, placed against the trigger. Compose a `PopoverContent` inside it. */
function PopoverPopup({
  className,
  align = 'center',
  alignOffset = 0,
  side = 'bottom',
  sideOffset = 4,
  collisionAvoidance,
  anchor,
  ...props
}: PopoverPopupProps): React.JSX.Element {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionAvoidance={collisionAvoidance}
        anchor={anchor}
        data-floating="positioner"
      >
        <PopoverPrimitive.Popup
          data-slot="popover-popup"
          data-popover="popup"
          data-floating="popup"
          className={className}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

type PopoverContentProps = React.ComponentProps<'div'> & {
  /** A step of the box size scale. Omitted, the popover is as wide as its content. */
  width?: BoxSize
  /** `none` drops the padding and caps the height to the viewport, for content that paints its own edges. */
  inset?: 'none'
  /** Match the width of the anchor, for a panel that opens over its own field. Use it without `width`. */
  anchorWidth?: boolean
}

/** The panel, painted as an elevated base surface. Put it inside a `PopoverPopup`, around the header and body. */
function PopoverContent({ className, width, inset, anchorWidth, ...props }: PopoverContentProps): React.JSX.Element {
  return (
    <Box
      data-slot="popover-content"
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

function PopoverHeader({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <div
      data-slot="popover-header"
      data-popover="header"
      className={className}
      {...props}
    />
  );
}

function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props): React.JSX.Element {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      data-popover="title"
      className={className}
      {...props}
    />
  );
}

function PopoverDescription({
  className,
  ...props
}: PopoverPrimitive.Description.Props): React.JSX.Element {
  return (
    <PopoverPrimitive.Description
      data-slot="popover-description"
      data-popover="description"
      className={className}
      {...props}
    />
  );
}


/**
 * Positioning anchor for Popover (cell / virtual caret). Base UI Trigger with
 * `nativeButton={false}` — compose via `render={…}` (U7), not Radix `asChild`.
 */
function PopoverAnchor({
  className,
  ...props
}: PopoverPrimitive.Trigger.Props): React.JSX.Element {
  return (
    <PopoverPrimitive.Trigger
      data-slot="popover-anchor"
      data-popover="anchor"
      nativeButton={false}
      className={className}
      {...props}
    />
  );
}

export {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
};
