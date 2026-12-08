import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible';

import { cn } from '../../lib/utils';
import { Box, type BoxProps } from '../box/Box';
import { Icon, type IconProps } from '../icon/Icon';
import { Stack } from '../stack/Stack';
import { TextButton } from '../text-button/TextButton';

/**
 * A region that opens and closes: a `Collapsible` root, a `CollapsibleTrigger` that toggles it, and a
 * `CollapsiblePanel` panel that animates its height.
 *
 * The default root is a `Stack` with no gap: the panel animates its height to 0, and a gap would stay and jump when
 * the panel mounts. Put the spacing inside the panel. Use `render` to supply a different layout.
 * The default trigger is a `TextButton` with the `ghost` variant: text with no fill and no border. Use `render` to
 * supply another skin, such as `Button`. Put a `CollapsibleIcon` in it to show the state: it turns while the panel
 * is open.
 */
type CollapsibleProps = CollapsiblePrimitive.Root.Props;

function Collapsible({
  className,
  render,
  ...props
}: CollapsibleProps): React.JSX.Element {
  return (
    <CollapsiblePrimitive.Root
      data-slot="collapsible"
      className={cn('collapsible', className)}
      render={render ?? <Stack gap="0" />}
      {...props}
    />
  );
}

function CollapsibleTrigger({
  className,
  render,
  ...props
}: CollapsiblePrimitive.Trigger.Props): React.JSX.Element {
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      className={cn('collapsible-trigger', className)}
      render={render ?? <TextButton variant="ghost" />}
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
  children,
  ...props
}: CollapsiblePanelProps): React.JSX.Element {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="collapsible-content"
      className={cn('disclosure-panel collapsible-content', className)}
      {...props}
    >
      <Box pt="xs">
        {children}
      </Box>
    </CollapsiblePrimitive.Panel>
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
  borderWidth = 'thick',
  ps = 'md',
  py = 'xs',
  ...props
}: CollapsibleGuideProps): React.JSX.Element {
  return (
    <Box
      data-slot="collapsible-guide"
      className={cn('collapsible-guide', className)}
      bordered={bordered}
      borderWidth={borderWidth}
      ps={ps}
      py={py}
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
      className={cn('disclosure-icon collapsible-icon', className)}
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
