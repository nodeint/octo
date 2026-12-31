import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';

import { Box } from '../box';
import { Guide as GuideBase } from '../guide';
import { Icon as IconBase } from '../icon';
import { Separator as SeparatorBase } from '../separator';
import { Stack } from '../stack';
import { TextButton } from '../text-button';

/**
 * A stack of items, each with a trigger that opens one panel. The root is a `Stack` that renders the accordion
 * primitive, so its layout props, such as `gap="md"`, go on `Accordion.Root` directly. `multiple` lets several items
 * stay open. Use `Collapsible` for one standalone region.
 */
function Root(props: Root.Props): React.JSX.Element {
  return (
    <Stack
      gap="sm"
      render={<AccordionPrimitive.Root data-accordion="root" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Root.Props`
namespace Root {
  /** Every `Stack` prop, plus the accordion's own props that `Stack` does not already take, such as `multiple`. */
  export type Props = Omit<Stack.Props, 'render'> & Omit<AccordionPrimitive.Root.Props, keyof Stack.Props>;
}

/** One item: a `Stack` with no gap that renders the item primitive. Its layout props go on it directly. */
function Item(props: Item.Props): React.JSX.Element {
  return (
    <Stack
      gap="0"
      render={<AccordionPrimitive.Item data-accordion="item" data-guide="owner" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Item.Props`
namespace Item {
  export type Props = Omit<Stack.Props, 'render'> & Omit<AccordionPrimitive.Item.Props, keyof Stack.Props>;
}

/**
 * The item's heading: a `Box` that renders the header primitive, so it keeps the heading element. Its box props go on
 * it directly. Wrap an `Accordion.Trigger` in it.
 */
function Header(props: Header.Props): React.JSX.Element {
  return <Box render={<AccordionPrimitive.Header data-accordion="header" />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Header.Props`
namespace Header {
  export type Props = Omit<Box.Props, 'render'> & Omit<AccordionPrimitive.Header.Props, keyof Box.Props>;
}

/** The trigger. The default is a `TextButton` with the `ghost` variant. Put it inside an `Accordion.Header`. */
function Trigger({ render, ...props }: Trigger.Props): React.JSX.Element {
  return (
    <AccordionPrimitive.Trigger
      data-accordion="trigger"
      render={render ?? <TextButton variant="ghost" justify="space-between" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Trigger.Props`
namespace Trigger {
  export type Props = AccordionPrimitive.Trigger.Props;
}

/** A line between two items. Items have no border of their own; place it between them in `Accordion.Root`. */
function Separator({ ...props }: Separator.Props): React.JSX.Element {
  return <SeparatorBase data-accordion="separator" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Separator.Props`
namespace Separator {
  export type Props = SeparatorBase.Props;
}

/** The panel. It animates its height to 0, so put block spacing on an element inside it. */
function Panel({ children, ...props }: Panel.Props): React.JSX.Element {
  return (
    <AccordionPrimitive.Panel
      data-accordion="content"
      data-disclosure="panel"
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
 * The content of an `Accordion.Panel` with a guide line along its inline start edge: a `Guide.Content` with a
 * `Guide.Line` in it, then your children, in from the line by `ps` (default `md`). The line runs through the center
 * of a `Guide.Anchor` in the trigger, else along the inline-start edge of the content.
 */
function Guide({ children, ...props }: Guide.Props): React.JSX.Element {
  return (
    <GuideBase.Content data-accordion="guide" {...props}>
      <GuideBase.Line />
      {children}
    </GuideBase.Content>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Guide.Props`
namespace Guide {
  export type Props = GuideBase.Content.Props;
}

/** The glyph of an `Accordion.Trigger`: a `chevron-down` that turns while the panel is open. */
function Icon({ name = 'chevron-down', ...props }: Icon.Props): React.ReactNode {
  return (
    <IconBase
      name={name}
      aria-hidden
      data-accordion="icon"
      data-disclosure="icon"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Accordion.Icon.Props`
namespace Icon {
  export type Props = IconBase.Props;
}

export { Guide, Header, Icon, Item, Panel, Root, Separator, Trigger };
