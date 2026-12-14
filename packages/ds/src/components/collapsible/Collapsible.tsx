import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible';

import { Box } from '../box';
import { Guide as GuideBase } from '../guide';
import { Icon as IconBase } from '../icon';
import { Stack } from '../stack';

/**
 * A region that opens and closes: a `Collapsible.Root`, a `Collapsible.Trigger` that toggles it, and a
 * `Collapsible.Panel` that animates its height.
 *
 * The default root is a `Stack` with no gap: the panel animates its height to 0, and a gap would stay and jump when
 * the panel mounts. Put the spacing inside the panel. Use `render` to supply a different layout.
 * The trigger has no default skin: pass `render` with the element you want, such as `Button` or `TextButton`.
 * Put a `Collapsible.Icon` in it to show the state: it turns while the panel is open.
 */
function Root({ render, ...props }: Root.Props): React.JSX.Element {
  return (
    <CollapsiblePrimitive.Root
      data-collapsible="root"
      data-guide="owner"
    
      render={render ?? <Stack gap="0" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Collapsible.Root.Props`
namespace Root {
  export type Props = CollapsiblePrimitive.Root.Props;
}

/**
 * The toggle. It renders no skin of its own, a bare `<button>`:
 * pass `render` to wear one, such as `Button` or `List.ItemButton`.
 */
function Trigger({ render, ...props }: Trigger.Props): React.JSX.Element {
  return (
    <CollapsiblePrimitive.Trigger
      data-collapsible="trigger"
    
      render={render ?? <button />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Collapsible.Trigger.Props`
namespace Trigger {
  export type Props = CollapsiblePrimitive.Trigger.Props;
}

/**
 * The panel. It animates its height down to 0, so padding or a border on the block axis would keep it open: put
 * block spacing on an element inside the panel. The default is a plain `Box`; pass `render` to change it.
 */
function Panel({ render, ...props }: Panel.Props): React.JSX.Element {
  return (
    <CollapsiblePrimitive.Panel
      data-collapsible="panel"
      data-disclosure="panel"
    
      render={render ?? <Box />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Collapsible.Panel.Props`
namespace Panel {
  export type Props = CollapsiblePrimitive.Panel.Props;
}

/**
 * The content of a `Collapsible.Panel` with a guide line along its inline start edge: a `Guide.Content` with a
 * `Guide.Line` in it, then your children, in from the line by `ps` (default `md`). The line runs through the center
 * of a `Guide.Anchor` in the trigger, else along the inline-start edge of the content.
 */
function Guide({ children, ...props }: Guide.Props): React.JSX.Element {
  return (
    <GuideBase.Content data-collapsible="guide" {...props}>
      <GuideBase.Line />
      {children}
    </GuideBase.Content>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Collapsible.Guide.Props`
namespace Guide {
  export type Props = GuideBase.Content.Props;
}

/**
 * The glyph of a `Collapsible.Trigger`. It is a `chevron-down` that turns half a turn while the panel is open; `name`
 * picks another glyph, and `--collapsible-icon-open-rotate` on it sets the turn (`90deg` for a `chevron-right`).
 */
function Icon({ name = 'chevron-down', ...props }: Icon.Props): React.ReactNode {
  return (
    <IconBase
      name={name}
      aria-hidden
      data-collapsible="icon"
      data-disclosure="icon"
    
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Collapsible.Icon.Props`
namespace Icon {
  export type Props = IconBase.Props;
}

export { Guide, Icon, Panel, Root, Trigger };
