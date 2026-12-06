import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';
import { Box } from '@workspace/ds';

import { cn } from '../../../lib/utils';

function TooltipProvider({
  delay = 0,
  ...props
}: TooltipPrimitive.Provider.Props): React.JSX.Element {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delay={delay}
      {...props}
    />
  );
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props): React.JSX.Element {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />;
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props): React.JSX.Element {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

type TooltipPopupProps = TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    'align' | 'alignOffset' | 'side' | 'sideOffset'
  >

/** The tooltip surface in a portal, placed against the trigger. Compose a `TooltipContent` inside it. */
function TooltipPopup({
  className,
  side = 'top',
  sideOffset = 4,
  align = 'center',
  alignOffset = 0,
  ...props
}: TooltipPopupProps): React.JSX.Element {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="floating-positioner"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-popup"
          className={cn('floating-content', className)}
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
      radius="md"
      className={cn('tooltip-content', className)}
      {...props}
    >
      {children}
      <TooltipPrimitive.Arrow className="tooltip-arrow" />
    </Box>
  );
}

export { Tooltip, TooltipContent, TooltipPopup, TooltipProvider, TooltipTrigger };
