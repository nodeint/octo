import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';

import { cn } from '../../lib/utils';
import { Box, type BoxProps } from '../box/Box';
import { Icon, type IconProps } from '../icon/Icon';
import { Separator, type SeparatorProps } from '../separator/Separator';
import { Stack } from '../stack/Stack';
import { TextButton } from '../text-button/TextButton';

type AccordionProps = AccordionPrimitive.Root.Props;

/**
 * A stack of items, each with a trigger that opens one panel. The root is a `Stack`; `multiple` lets several items
 * stay open. Use `Collapsible` for one standalone region.
 */
function Accordion({ className, render, ...props }: AccordionProps): React.JSX.Element {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn('accordion', className)}
      render={render ?? <Stack gap="sm" />}
      {...props}
    />
  );
}

type AccordionItemProps = AccordionPrimitive.Item.Props;

function AccordionItem({ className, ...props }: AccordionItemProps): React.JSX.Element {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn('accordion-item', className)}
      render={<Stack gap="0" />}
      {...props}
    />
  );
}

type AccordionHeaderProps = AccordionPrimitive.Header.Props;

/** The item's heading. Wrap an `AccordionTrigger` in it. */
function AccordionHeader({ className, ...props }: AccordionHeaderProps): React.JSX.Element {
  return (
    <AccordionPrimitive.Header
      data-slot="accordion-header"
      className={cn('accordion-header', className)}
      {...props}
    />
  );
}

/** The trigger. The default is a `TextButton` with the `ghost` variant. Put it inside an `AccordionHeader`. */
function AccordionTrigger({
  className,
  render,
  ...props
}: AccordionPrimitive.Trigger.Props): React.JSX.Element {
  return (
    <AccordionPrimitive.Trigger
      data-slot="accordion-trigger"
      className={cn('accordion-trigger', className)}
      render={render ?? <TextButton variant="ghost" justify="space-between" />}
      {...props}
    />
  );
}

type AccordionSeparatorProps = SeparatorProps;

/** A line between two items. Items have no border of their own; place this between them as a child of `Accordion`. */
function AccordionSeparator({ className, ...props }: AccordionSeparatorProps): React.JSX.Element {
  return <Separator data-slot="accordion-separator" className={cn('accordion-separator', className)} {...props} />;
}

type AccordionPanelProps = AccordionPrimitive.Panel.Props;

/** The panel. It animates its height to 0, so put block spacing on an element inside it. */
function AccordionPanel({ className, children, ...props }: AccordionPanelProps): React.JSX.Element {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      data-disclosure="panel"
      className={cn('accordion-content', className)}
      {...props}
    >
      <Box pt="xs">
        {children}
      </Box>
    </AccordionPrimitive.Panel>
  );
}

type AccordionGuideProps = BoxProps;

/**
 * A guide line along the inline start edge of the content, which it indents from the line. Put it inside an
 * `AccordionPanel` and the content inside it. It renders a `Box`: `bordered`, `borderWidth` and `ps` default to
 * `start`, `thick` and `lg`, and any `Box` prop you pass wins. Block spacing goes on it, not on the panel.
 */
function AccordionGuide({
  className,
  bordered = 'start',
  borderWidth = 'thick',
  ps = 'md',
  py = '0',
  ...props
}: AccordionGuideProps): React.JSX.Element {
  return (
    <Box
      data-slot="accordion-guide"
      className={cn('accordion-guide', className)}
      bordered={bordered}
      borderWidth={borderWidth}
      ps={ps}
      py={py}
      {...props}
    />
  );
}

type AccordionIconProps = IconProps;

/** The glyph of an `AccordionTrigger`: a `chevron-down` that turns while the panel is open. */
function AccordionIcon({ name = 'chevron-down', className, ...props }: AccordionIconProps): React.ReactNode {
  return (
    <Icon
      name={name}
      aria-hidden
      data-slot="accordion-icon"
      data-disclosure="icon"
      className={cn('accordion-icon', className)}
      {...props}
    />
  );
}

export {
  Accordion,
  AccordionGuide,
  AccordionHeader,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  AccordionSeparator,
  AccordionTrigger,
};
export type {
  AccordionGuideProps,
  AccordionHeaderProps,
  AccordionIconProps,
  AccordionItemProps,
  AccordionPanelProps,
  AccordionProps,
  AccordionSeparatorProps,
};
