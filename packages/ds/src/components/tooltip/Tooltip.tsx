'use client';

import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';
import * as React from 'react';

import { Box } from '../box/Box';

function TooltipProvider({
  delay = 0,
  ...props
}: TooltipPrimitive.Provider.Props): React.JSX.Element {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      data-tooltip="provider"
      delay={delay}
      {...props}
    />
  );
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props): React.JSX.Element {
  return <TooltipPrimitive.Root data-slot="tooltip" data-tooltip="root" {...props} />;
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props): React.JSX.Element {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" data-tooltip="trigger" {...props} />;
}

type TooltipPopupProps = TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    'align' | 'alignOffset' | 'side' | 'sideOffset' | 'arrowPadding' | 'anchor'
  >

/** Gap between the trigger and the popup. The arrow's reach (`--tooltip-arrow-reach`) must not exceed it. */
const TOOLTIP_SIDE_OFFSET = 4;

/** How far the tip of a square turned 45° lies beyond the edge of the unturned square, as a share of its side. */
const ROTATED_TIP_OVERHANG = 0.2071;

/**
 * How far the arrow keeps from the ends of the popup edge it sits on: the corner radius of the content, plus what the
 * turned arrow extends beyond its box. Without it the arrow can land on a rounded corner and jut out of the body.
 */
function measureArrowPadding(popup: HTMLElement | null): number | undefined {
  const content = popup?.querySelector<HTMLElement>('[data-tooltip="content"]');
  if (!content) return undefined;
  const radius = Number.parseFloat(getComputedStyle(content).borderTopLeftRadius);
  const arrow = content.querySelector<HTMLElement>('[data-tooltip="arrow"]');
  const overhang = arrow ? arrow.offsetWidth * ROTATED_TIP_OVERHANG : 0;
  return Math.ceil((Number.isFinite(radius) ? radius : 0) + overhang);
}

/**
 * The tooltip surface in a portal, placed against the trigger, or against `anchor` when that is not the element to
 * point at. Compose a `TooltipContent` inside it.
 */
function TooltipPopup({
  className,
  side = 'top',
  sideOffset = TOOLTIP_SIDE_OFFSET,
  align = 'center',
  alignOffset = 0,
  arrowPadding,
  anchor,
  ...props
}: TooltipPopupProps): React.JSX.Element {
  const [measuredPadding, setMeasuredPadding] = React.useState<number | undefined>(undefined);
  const measure = React.useCallback((popup: HTMLElement | null): void => {
    setMeasuredPadding(measureArrowPadding(popup));
  }, []);
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        arrowPadding={arrowPadding ?? measuredPadding}
        anchor={anchor}
        data-floating="positioner"
      >
        <TooltipPrimitive.Popup
          ref={measure}
          data-slot="tooltip-popup"
          data-tooltip="popup"
          data-floating="popup"
          className={className}
          {...props}
        />
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

/** The label, inverted against the page, with an arrow toward the trigger. Put it inside a `TooltipPopup`. */
function TooltipContent({ className, children, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <Box
      data-slot="tooltip-content"
      data-tooltip="content"
      radius="sm"
      className={className}
      {...props}
    >
      {children}
      <TooltipPrimitive.Arrow data-tooltip="arrow" />
    </Box>
  );
}

export { Tooltip, TooltipContent, TooltipPopup, TooltipProvider, TooltipTrigger };
