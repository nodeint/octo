'use client';

import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';
import { useMergedRefs } from '@base-ui/utils/useMergedRefs';
import * as React from 'react';

import { Box } from '../box';

/** Gap between the trigger and the popup. The arrow's reach (`--tooltip-arrow-reach`) must not exceed it. */
const SIDE_OFFSET = 4;

/** How far the tip of a square turned 45° lies beyond the edge of the unturned square, as a share of its side. */
const ROTATED_TIP_OVERHANG = 0.2071;

/**
 * A tooltip: assemble `Tooltip.Root`, a `Tooltip.Trigger`, and in a `Tooltip.Portal` a `Tooltip.Positioner` that holds
 * the `Tooltip.Popup` and, in it, a `Tooltip.Content` with a `Tooltip.Arrow`. `Tooltip.Provider` shares the delay.
 */
function Provider({ delay = 0, ...props }: Provider.Props): React.JSX.Element {
  return <TooltipPrimitive.Provider delay={delay} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tooltip.Provider.Props`
namespace Provider {
  export type Props = TooltipPrimitive.Provider.Props;
}

function Root(props: Root.Props): React.JSX.Element {
  return <TooltipPrimitive.Root {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tooltip.Root.Props`
namespace Root {
  export type Props = TooltipPrimitive.Root.Props;
}

function Trigger({ className, ...props }: Trigger.Props): React.JSX.Element {
  return <TooltipPrimitive.Trigger data-tooltip="trigger" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tooltip.Trigger.Props`
namespace Trigger {
  export type Props = TooltipPrimitive.Trigger.Props;
}

function Portal(props: Portal.Props): React.JSX.Element {
  return <TooltipPrimitive.Portal data-tooltip="portal" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tooltip.Portal.Props`
namespace Portal {
  export type Props = TooltipPrimitive.Portal.Props;
}

/**
 * How far the arrow keeps from the ends of the popup edge it sits on: the corner radius of the content, plus what the
 * turned arrow extends beyond its box. Without it the arrow can land on a rounded corner and jut out of the body.
 */
function measureArrowPadding(positioner: HTMLElement | null): number | undefined {
  const content = positioner?.querySelector<HTMLElement>('[data-tooltip="content"]');
  if (!content) return undefined;
  const radius = Number.parseFloat(getComputedStyle(content).borderTopLeftRadius);
  const arrow = content.querySelector<HTMLElement>('[data-tooltip="arrow"]');
  const overhang = arrow ? arrow.offsetWidth * ROTATED_TIP_OVERHANG : 0;
  return Math.ceil((Number.isFinite(radius) ? radius : 0) + overhang);
}

/**
 * Places the popup against the trigger, or against `anchor` when that is not the element to point at. Put it in the
 * `Tooltip.Portal`. Unless `arrowPadding` is set it keeps the arrow off the rounded corners of the `Tooltip.Content`
 * inside it.
 */
function Positioner({
  className,
  side = 'top',
  sideOffset = SIDE_OFFSET,
  align = 'center',
  alignOffset = 0,
  arrowPadding,
  ref,
  ...props
}: Positioner.Props): React.JSX.Element {
  const [measuredPadding, setMeasuredPadding] = React.useState<number | undefined>(undefined);
  const measure = React.useCallback((positioner: HTMLElement | null): void => {
    setMeasuredPadding(measureArrowPadding(positioner));
  }, []);
  // A caller's `ref` must not replace `measure`.
  const mergedRef = useMergedRefs(measure, ref);
  return (
    <TooltipPrimitive.Positioner
      ref={mergedRef}
      data-tooltip="positioner"
      data-popup="positioner"
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      arrowPadding={arrowPadding ?? measuredPadding}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tooltip.Positioner.Props`
namespace Positioner {
  export type Props = TooltipPrimitive.Positioner.Props;
}

function Popup({ className, ...props }: Popup.Props): React.JSX.Element {
  return (
    <TooltipPrimitive.Popup
      data-tooltip="popup"
      data-popup="popup"
      data-tone="base"
      data-emphasis="control-ghost"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tooltip.Popup.Props`
namespace Popup {
  export type Props = TooltipPrimitive.Popup.Props;
}

/** The label, inverted against the page. Put it inside a `Tooltip.Popup`, with a `Tooltip.Arrow` last. */
function Content({ className, ...props }: Content.Props): React.JSX.Element {
  return <Box data-tooltip="content" radius="sm" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tooltip.Content.Props`
namespace Content {
  export type Props = React.ComponentProps<'div'>;
}

/** The arrow toward the trigger. Put it last in the `Tooltip.Content`. */
function Arrow({ className, ...props }: Arrow.Props): React.JSX.Element {
  return <TooltipPrimitive.Arrow data-tooltip="arrow" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Tooltip.Arrow.Props`
namespace Arrow {
  export type Props = TooltipPrimitive.Arrow.Props;
}

export { Arrow, Content, Popup, Portal, Positioner, Provider, Root, Trigger };
