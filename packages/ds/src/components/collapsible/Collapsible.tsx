import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible';

import { cn } from '../../lib/utils';
import { Box, type BoxProps } from '../box/Box';
import { Icon, type IconProps } from '../icon/Icon';
import { Stack, type StackProps } from '../stack/Stack';

/**
 * A region that opens and closes: a `Collapsible` root, a `CollapsibleTrigger` that toggles it, and a
 * `CollapsiblePanel` panel that animates its height.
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

type CollapsiblePanelProps = CollapsiblePrimitive.Panel.Props

/**
 * The panel. It animates its height down to 0, so padding or a border on the block axis would keep it open: put
 * block spacing on an element inside the panel.
 */
function CollapsiblePanel({
  className,
  ...props
}: CollapsiblePanelProps): React.JSX.Element {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="collapsible-content"
      className={cn('collapsible-content', className)}
      {...props}
    />
  );
}

type CollapsibleGuideProps = BoxProps

/**
 * A guide line along the inline start edge of the content, which it indents from the line. Put it inside a
 * `CollapsiblePanel` and the content inside it. It renders a `Box`: `bordered`, `borderWidth` and `ps` default to
 * `start`, `thin` and `lg`, and any `Box` prop you pass wins. Block spacing goes on it, not on the panel.
 */
function CollapsibleGuide({
  className,
  bordered = 'start',
  borderWidth = 'thin',
  ps = 'lg',
  ...props
}: CollapsibleGuideProps): React.JSX.Element {
  return (
    <Box
      data-slot="collapsible-guide"
      className={cn('collapsible-guide', className)}
      bordered={bordered}
      borderWidth={borderWidth}
      ps={ps}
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

export {
  Collapsible,
  CollapsibleGuide,
  CollapsibleIcon,
  CollapsiblePanel,
  CollapsibleTrigger,
};
export type { CollapsibleGuideProps, CollapsibleIconProps, CollapsiblePanelProps, CollapsibleProps };
