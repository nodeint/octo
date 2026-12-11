import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';

import { Box, type BoxProps } from '../box/Box';
import { Icon as IconBase, type IconProps } from '../icon/Icon';
import { Separator as SeparatorBase, type SeparatorProps } from '../separator/Separator';
import { Stack } from '../stack/Stack';
import { TextButton } from '../text-button/TextButton';

/**
 * A stack of items, each with a trigger that opens one panel. The root is a `Stack`; `multiple` lets several items
 * stay open. Use `Collapsible` for one standalone region.
 */
function Root({ className, render, ...props }: Root.Props): React.JSX.Element {
  return (
    <AccordionPrimitive.Root
      data-accordion="root"
      className={className}
      render={render ?? <Stack gap="sm" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Root.Props`
namespace Root {
  export type Props = AccordionPrimitive.Root.Props;
}

function Item({ className, render, ...props }: Item.Props): React.JSX.Element {
  return (
    <AccordionPrimitive.Item
      data-accordion="item"
      className={className}
      render={render ?? <Stack gap="0" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Item.Props`
namespace Item {
  export type Props = AccordionPrimitive.Item.Props;
}

/** The item's heading. Wrap an `Accordion.Trigger` in it. */
function Header({ className, ...props }: Header.Props): React.JSX.Element {
  return (
    <AccordionPrimitive.Header
      data-accordion="header"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Header.Props`
namespace Header {
  export type Props = AccordionPrimitive.Header.Props;
}

/** The trigger. The default is a `TextButton` with the `ghost` variant. Put it inside an `Accordion.Header`. */
function Trigger({ className, render, ...props }: Trigger.Props): React.JSX.Element {
  return (
    <AccordionPrimitive.Trigger
      data-accordion="trigger"
      className={className}
      render={render ?? <TextButton variant="ghost" justify="space-between" width="full" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Trigger.Props`
namespace Trigger {
  export type Props = AccordionPrimitive.Trigger.Props;
}

/** A line between two items. Items have no border of their own; place it between them in `Accordion.Root`. */
function Separator({ className, ...props }: Separator.Props): React.JSX.Element {
  return <SeparatorBase data-accordion="separator" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Separator.Props`
namespace Separator {
  export type Props = SeparatorProps;
}

/** The panel. It animates its height to 0, so put block spacing on an element inside it. */
function Panel({ className, children, render, ...props }: Panel.Props): React.JSX.Element {
  return (
    <AccordionPrimitive.Panel
      data-accordion="content"
      data-disclosure="panel"
      className={className}
      render={render ?? <Box pt="xs" />}
      {...props}
    >
      {children}
    </AccordionPrimitive.Panel>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Panel.Props`
namespace Panel {
  export type Props = AccordionPrimitive.Panel.Props;
}

/**
 * A guide line along the inline start edge of the content, which it indents from the line. Put it inside an
 * `Accordion.Panel` and the content inside it. It renders a `Box`: `bordered`, `borderWidth` and `ps` default to
 * `start`, `thick` and `lg`, and any `Box` prop you pass wins. Block spacing goes on it, not on the panel.
 */
function Guide({
  className,
  bordered = 'start',
  borderWidth = 'thick',
  ps = 'md',
  py = '0',
  ...props
}: Guide.Props): React.JSX.Element {
  return (
    <Box
      data-accordion="guide"
      className={className}
      bordered={bordered}
      borderWidth={borderWidth}
      ps={ps}
      py={py}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Guide.Props`
namespace Guide {
  export type Props = BoxProps;
}

/** The glyph of an `Accordion.Trigger`: a `chevron-down` that turns while the panel is open. */
function Icon({ name = 'chevron-down', className, ...props }: Icon.Props): React.ReactNode {
  return (
    <IconBase
      name={name}
      aria-hidden
      data-accordion="icon"
      data-disclosure="icon"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Icon.Props`
namespace Icon {
  export type Props = IconProps;
}

export { Guide, Header, Icon, Item, Panel, Root, Separator, Trigger };
