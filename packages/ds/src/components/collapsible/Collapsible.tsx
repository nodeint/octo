import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible';

import { cn } from '../../lib/utils';
import { Box, type BoxProps } from '../box/Box';
import { Icon, type IconProps } from '../icon/Icon';
import { Stack, type StackProps } from '../stack/Stack';

/**
 * A region that opens and closes: a `Collapsible` root, a `CollapsibleTrigger` that toggles it, and a
 * `CollapsibleContent` panel that animates its height.
 *
 * The root is a `Stack` and takes its `gap` (default `sm`) to space the trigger from the panel; `0` keeps them flush.
 * The trigger is headless: compose it with `Button` through `render` for the skin of a closed control. Put a
 * `CollapsibleIcon` in it to show the state: it turns while the panel is open.
 */
type CollapsibleStackProps = Pick<StackProps, 'gap'>

type CollapsibleProps = CollapsiblePrimitive.Root.Props & CollapsibleStackProps

function Collapsible({
  className,
  render,
  gap = 'sm',
  ...props
}: CollapsibleProps): React.JSX.Element {
  return (
    <CollapsiblePrimitive.Root
      data-slot="collapsible"
      className={cn('collapsible', className)}
      render={render ?? <Stack gap={gap} />}
      {...props}
    />
  );
}

function CollapsibleTrigger({
  className,
  ...props
}: CollapsiblePrimitive.Trigger.Props): React.JSX.Element {
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      className={cn('collapsible-trigger', className)}
      {...props}
    />
  );  
}

/** The `Box` props a panel takes: a border and padding on its own box, so a nested level can show its hierarchy. */
type CollapsibleContentBoxProps = Pick<
  BoxProps,
  'bordered' | 'borderWidth' | 'borderType' | 'p' | 'px' | 'py' | 'pt' | 'pb' | 'ps' | 'pe'
>

type CollapsibleContentProps = CollapsiblePrimitive.Panel.Props & CollapsibleContentBoxProps & {
  /** Draws a thick guide line on the inline start edge and indents the content (`bordered`, `borderWidth`, `ps`). */
  guide?: boolean
}

/**
 * The panel. It renders a `Box`, so it takes the border and padding props of one: `bordered="start"` draws a guide
 * line along the inline start edge, and `ps` indents the content from it. Both follow the writing direction.
 * `guide` sets defaults (`bordered="start"`, `borderWidth="thick"`, `ps="lg"`); any of them you pass wins.
 * Pass `render` to swap the element; then the `Box` props are ignored.
 *
 * The panel animates its height down to 0, and padding or a border on the block axis would keep it open: use the
 * inline props here and put block spacing on an element inside the panel.
 */
function CollapsibleContent({
  className,
  render,
  guide = false,
  bordered = guide ? 'start' : undefined,
  borderWidth = guide ? 'thin' : undefined,
  borderType,
  p,
  px,
  py,
  pt,
  pb,
  ps = guide ? 'lg' : undefined,
  pe,
  ...props
}: CollapsibleContentProps): React.JSX.Element {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="collapsible-content"
      className={cn('collapsible-content', className)}
      render={render ?? (
        <Box
          bordered={bordered}
          borderWidth={borderWidth}
          borderType={borderType}
          p={p}
          px={px}
          py={py}
          pt={pt}
          pb={pb}
          ps={ps}
          pe={pe}
        />
      )}
      {...props}
    />
  );
}

type CollapsibleIconProps = IconProps

/**
 * The glyph of a `CollapsibleTrigger`. It is a `chevron-down` that turns half a turn while the panel is open; `name`
 * picks another glyph, and `--collapsible-icon-open-rotate` on it sets the turn (`90deg` for a `chevron-right`).
 */
function CollapsibleIcon({ name = 'chevron-down', className, ...props }: CollapsibleIconProps): React.ReactNode {
  return (
    <Icon
      name={name}
      aria-hidden
      data-slot="collapsible-icon"
      className={cn('collapsible-icon', className)}
      {...props}
    />
  );
}

/** The Base UI name of {@link CollapsibleContent}. */
const CollapsiblePanel = CollapsibleContent;

export {
  Collapsible,
  CollapsibleContent,
  CollapsibleIcon,
  CollapsiblePanel,
  CollapsibleTrigger,
};
export type { CollapsibleContentProps, CollapsibleIconProps, CollapsibleProps };
