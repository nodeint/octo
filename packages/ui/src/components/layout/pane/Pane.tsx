import { Box, type BoxBleed, type BoxProps, Flex, type FlexProps, resolveSurfacePaint, ScrollArea, type ScrollAreaProps, Separator } from '@workspace/ds';
import type * as React from 'react';


/** `variant`, or `tone` with `emphasis`, is the Box paint; without any the pane paints `base` and `outline`. */
type PaneProps = FlexProps

function Pane({
  className,
  p = 'lg',
  radius = 'md',
  variant,
  tone,
  emphasis,
  ...props
}: PaneProps): React.JSX.Element {
  const paint = resolveSurfacePaint({ variant, tone, emphasis }, 'outline');
  return (
    <Flex
      p={p}
      radius={radius}
      data-slot="pane"
      data-pane="root"
      tone={paint.tone}
      emphasis={paint.emphasis}
      bordered={paint.bordered || undefined}
      className={className}
      {...props}
    />
  );
}

/** `Omit` applied to each member of a union, so the paint union of `BoxProps` survives. */
type OmitFromEach<Props, Key extends PropertyKey> = Props extends unknown ? Omit<Props, Key> : never;

/** Header and footer fix a horizontal bleed, so they take no `width`. */
type PaneEdgeProps = OmitFromEach<BoxProps, 'bleed' | 'width'> & { bleed?: BoxBleed; width?: undefined };

function PaneHeader({ className, ...props }: PaneEdgeProps): React.JSX.Element {
  return <Box bleed="x" px="inset" py="inset" data-slot="pane-header" data-pane="header" className={className} {...props} />;
}

/** The body takes the free space and scrolls with the design system scrollbar, which sits on the pane edge. */
function PaneBody({ className, children, ...props }: ScrollAreaProps): React.JSX.Element {
  return (
    <ScrollArea data-slot="pane-body" data-pane="body" data-box-bleed="x" className={className} {...props}>
      <Box px="inset" data-pane="body-content">{children}</Box>
    </ScrollArea>
  );
}

/** A rule between regions that bleeds to the pane edges. A body next to it pads that side with the inset. */
function PaneSeparator({ className, ...props }: React.ComponentProps<typeof Separator>): React.JSX.Element {
  return <Separator data-slot="pane-separator" data-box-bleed="x" data-pane="separator" className={className} {...props} />;
}

function PaneFooter({ className, ...props }: PaneEdgeProps): React.JSX.Element {
  return <Box bleed="x" px="inset" py="inset" data-slot="pane-footer" data-pane="footer" className={className} {...props} />;
}

export { Pane, PaneBody, PaneFooter, PaneHeader, PaneSeparator };
export type { PaneProps };
