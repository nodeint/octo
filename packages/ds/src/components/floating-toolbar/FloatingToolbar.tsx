import * as React from 'react';

import type { ApprovedActionPaint } from '../../lib/action';
import { useMediaQuery } from '../../lib/media-query';
import { Box } from '../box';
import { DropdownMenu } from '../dropdown-menu';
import { Icon } from '../icon';
import { List } from '../list';
import { Toolbar } from '../toolbar';

/** Where an `Action` sits: in the bar, in the bar of a narrow viewport, or in the menu the narrow bar folds into. */
type Placement = 'bar' | 'compact' | 'menu';

const PlacementContext = React.createContext<Placement>('bar');

const DEFAULT_COMPACT_QUERY = '(max-width: 39.999rem)';

/**
 * The region the toolbar centers on. Wrap the list or table the toolbar acts on. The nearest preceding anchor wins,
 * so use one anchor per toolbar.
 */
function Anchor({ children, ...props }: Anchor.Props): React.JSX.Element {
  return <Box data-floating-toolbar="anchor" {...props}>{children}</Box>;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `FloatingToolbar.Anchor.Props`
namespace Anchor {
  export type Props = Box.Props;
}

/**
 * A toolbar pinned to the bottom of the viewport, for actions on a selection. It is centered on the `Anchor` when the
 * browser supports CSS anchor positioning, and on the viewport otherwise.
 * While `open` is false it fades out, stays mounted and ignores input.
 * Fill it with `Toolbar` parts (`Toolbar.Button`, `Toolbar.Separator`) and text. On a viewport that matches
 * `compactQuery`, an `Overflow` folds its actions into a menu so the bar keeps to the screen.
 */
function Root({
  open = true,
  compactQuery = DEFAULT_COMPACT_QUERY,
  className,
  children,
  ...props
}: Root.Props): React.JSX.Element {
  const isCompact = useMediaQuery(compactQuery);

  return (
    <Box
      data-floating-toolbar="root"
      data-open={open || undefined}
      inert={!open}
      position="fixed"
      z="floating"
      shadow="floating"
      radius="md"
      className={className}
    >
      <Toolbar.Root size="md" {...props}>
        <PlacementContext value={isCompact ? 'compact' : 'bar'}>{children}</PlacementContext>
      </Toolbar.Root>
    </Box>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `FloatingToolbar.Root.Props`
namespace Root {
  export type Props = Omit<Toolbar.Root.Props, 'className'> & {
    className?: string
    /** Whether the toolbar is shown. Default `true`. */
    open?: boolean
    /** The media query under which an `Overflow` folds into a menu. Default: a viewport narrower than `40rem`. */
    compactQuery?: string
  };
}

/**
 * Actions that sit in the bar on a wide viewport and fold into one `More actions` menu on a narrow one, so the bar
 * never grows past the screen. `variant`, or `tone` with `emphasis`, paints the button that opens the menu, as for
 * `Toolbar.Button`. Fill it with `Action`; keep the ones that must always show as `Toolbar.Button`
 * beside it.
 */
function Overflow({ label = 'More actions', children, ...paint }: Overflow.Props): React.JSX.Element {
  const placement = React.useContext(PlacementContext);

  if (placement !== 'compact') return <>{children}</>;

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        render={<Toolbar.Button shape="icon" aria-label={label} {...paint} />}
      >
        <Icon name="more-horizontal" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Positioner side="top" align="end">
          <DropdownMenu.Popup>
            <DropdownMenu.Content emphasis='contrast'>
              <PlacementContext value="menu">{children}</PlacementContext>
            </DropdownMenu.Content>
          </DropdownMenu.Popup>
        </DropdownMenu.Positioner>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `FloatingToolbar.Overflow.Props`
namespace Overflow {
  export type Props = ApprovedActionPaint & {
    /** The accessible name of the button that opens the menu. Default `More actions`. */
    label?: string
    /** `Action` parts. */
    children: React.ReactNode
  };
}

/**
 * One action of an `Overflow`: a `Toolbar.Button` in the bar, a menu row in the menu. `icon` leads the label in both.
 * `variant`, or `tone` with `emphasis`, paints the button and the row alike; default `ghost`.
 * Put it inside an `Overflow`.
 */
function Action({ icon, children, disabled, onClick, ...paint }: Action.Props): React.JSX.Element {
  const placement = React.useContext(PlacementContext);

  if (placement === 'menu') {
    return (
      <DropdownMenu.Item {...paint} disabled={disabled} onClick={onClick}>
        {icon !== undefined && <List.ItemAddon>{icon}</List.ItemAddon>}
        <List.ItemContent><List.ItemTitle>{children}</List.ItemTitle></List.ItemContent>
      </DropdownMenu.Item>
    );
  }

  return (
    <Toolbar.Button {...paint} disabled={disabled} onClick={onClick}>
      {icon}
      {children}
    </Toolbar.Button>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `FloatingToolbar.Action.Props`
namespace Action {
  export type Props = ApprovedActionPaint & {
    /** A glyph before the label. */
    icon?: React.ReactNode
    disabled?: boolean
    onClick?: React.MouseEventHandler<HTMLElement>
    children: React.ReactNode
  };
}

export { Action, Anchor, Overflow, Root };
