'use client';

import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import * as React from 'react';

import { Button } from '../button';
import { Panel } from '../panel';

type Side = 'top' | 'right' | 'bottom' | 'left';

/** The width step of a left or right drawer, from the `--modal-w-*` scale (`modal.css`). */
type Width = 'sm' | 'md' | 'lg' | 'xl';

/** The side a drawer opens from is the direction it is swiped back toward. */
const SWIPE_DIRECTION_BY_SIDE = {
  top: 'up',
  right: 'right',
  bottom: 'down',
  left: 'left',
} as const satisfies Record<Side, DrawerPrimitive.Root.Props['swipeDirection']>;

const SideContext = React.createContext<Side>('right');

/**
 * A drawer: assemble `Drawer.Root`, a `Drawer.Trigger`, and in a `Drawer.Portal` a `Drawer.Backdrop` and a
 * `Drawer.Viewport` that holds the `Drawer.Popup` and, in it, a `Drawer.Content`.
 */
function Root({ side = 'right', ...props }: Root.Props): React.JSX.Element {
  return (
    <SideContext.Provider value={side}>
      <DrawerPrimitive.Root swipeDirection={SWIPE_DIRECTION_BY_SIDE[side]} {...props} />
    </SideContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.Root.Props`
namespace Root {
  export type Props = Omit<DrawerPrimitive.Root.Props, 'swipeDirection'> & {
    /** The edge the drawer opens from; swiping toward it closes the drawer. */
    side?: Side;
  };
}

function Trigger({ className, ...props }: Trigger.Props): React.JSX.Element {
  return <DrawerPrimitive.Trigger data-drawer="trigger" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.Trigger.Props`
namespace Trigger {
  export type Props = DrawerPrimitive.Trigger.Props;
}

function Close({ className, ...props }: Close.Props): React.JSX.Element {
  return <DrawerPrimitive.Close data-drawer="close" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.Close.Props`
namespace Close {
  export type Props = DrawerPrimitive.Close.Props;
}

function Portal(props: Portal.Props): React.JSX.Element {
  return <DrawerPrimitive.Portal data-drawer="portal" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.Portal.Props`
namespace Portal {
  export type Props = DrawerPrimitive.Portal.Props;
}

/** The scrim behind the popup. Put it in the `Drawer.Portal`, before the viewport. */
function Backdrop({ className, ...props }: Backdrop.Props): React.JSX.Element {
  return (
    <DrawerPrimitive.Backdrop
      data-drawer="backdrop"
      data-modal="overlay"
      data-modal-placement="side"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.Backdrop.Props`
namespace Backdrop {
  export type Props = DrawerPrimitive.Backdrop.Props;
}

/** Positions the popup on the edge the drawer opens from. Place it in `Drawer.Portal`, after `Drawer.Backdrop`. */
function Viewport({ className, ...props }: Viewport.Props): React.JSX.Element {
  const side = React.useContext(SideContext);

  return (
    <DrawerPrimitive.Viewport
      data-drawer="viewport"
      data-side={side}
      data-modal="viewport"
      data-modal-placement="side"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.Viewport.Props`
namespace Viewport {
  export type Props = DrawerPrimitive.Viewport.Props;
}

/** The drawer's popup: it places, slides and stacks the drawer. The surface is the `Drawer.Content` inside it. */
function Popup({ className, ...props }: Popup.Props): React.JSX.Element {
  const side = React.useContext(SideContext);

  return (
    <DrawerPrimitive.Popup
      data-side={side}
      data-modal="popup"
      data-modal-placement="side"
      data-drawer="popup"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.Popup.Props`
namespace Popup {
  export type Props = DrawerPrimitive.Popup.Props;
}

/**
 * The button that closes the drawer. It holds the glyph you pass, such as `<Icon name="x" />`. Place it inside
 * `Drawer.Popup`; it sets no position, so the consumer places it, for example in a `Float` with `inside` and
 * `top-end`. It is named `Close`; pass `aria-label` to rename it.
 */
function CloseButton({ className, render, ...props }: CloseButton.Props): React.JSX.Element {
  return (
    <DrawerPrimitive.Close
      data-drawer="close-button"
      aria-label="Close"
      className={className}
      render={render ?? <Button variant="ghost" size="sm" shape="icon" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.CloseButton.Props`
namespace CloseButton {
  export type Props = DrawerPrimitive.Close.Props;
}

/**
 * The drawer's surface: a `Panel.Root` painted as an elevated base surface, so its parts are the `Panel` parts. On a
 * left or right drawer its `width` sizes the drawer. Place it inside `Drawer.Popup`.
 */
function Content({ className, children, width = 'sm', ...props }: Content.Props): React.JSX.Element {
  const side = React.useContext(SideContext);

  return (
    <DrawerPrimitive.Content
      data-drawer="content"
      data-side={side}
      data-modal-width={width}
      data-modal="content"
      data-modal-placement="side"
      render={(
        <Panel.Root
          tone="base"
          emphasis="surface-elevate"
          shadow="overlay"
          className={className}
          {...props}
        />
      )}
    >
      {children}
    </DrawerPrimitive.Content>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.Content.Props`
namespace Content {
  export type Props = Omit<Panel.Root.Props, 'width'> & {
    /** The width of a left or right drawer. Default `sm`. */
    width?: Width;
  };
}

/**
 * The header band of the drawer, a `Panel.Header`.
 * Put `Drawer.HeaderContent` in it to hold the title and description.
 */
function Header({ className, ...props }: Header.Props): React.JSX.Element {
  return <Panel.Header data-drawer="header" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.Header.Props`
namespace Header {
  export type Props = Panel.Header.Props;
}

function HeaderContent({ className, ...props }: HeaderContent.Props): React.JSX.Element {
  return <Panel.HeaderContent data-drawer="header-content" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.HeaderContent.Props`
namespace HeaderContent {
  export type Props = Panel.HeaderContent.Props;
}

/**
 * The region between header and footer that takes the free height and scrolls when the content is taller: a
 * `Panel.ScrollArea`, which brings its own viewport, scrollbar and corner: pass the content as `children`.
 */
function Body({ className, orientation = 'vertical', ...props }: Body.Props): React.JSX.Element {
  return <Panel.ScrollArea data-drawer="body" orientation={orientation} className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.Body.Props`
namespace Body {
  export type Props = Panel.ScrollArea.Props;
}

function Footer({ className, ...props }: Footer.Props): React.JSX.Element {
  return <Panel.Footer data-drawer="footer" className={className} justify="flex-end" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.Footer.Props`
namespace Footer {
  export type Props = Panel.Footer.Props;
}

function Title({ className, render, ...props }: Title.Props): React.JSX.Element {
  return (
    <DrawerPrimitive.Title
      data-drawer="title"
      render={render ?? <Panel.HeaderTitle />}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.Title.Props`
namespace Title {
  export type Props = DrawerPrimitive.Title.Props;
}

function Description({ className, render, ...props }: Description.Props): React.JSX.Element {
  return (
    <DrawerPrimitive.Description
      data-drawer="description"
      render={render ?? <Panel.HeaderDescription />}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Drawer.Description.Props`
namespace Description {
  export type Props = DrawerPrimitive.Description.Props;
}

export {
  Backdrop,
  Body,
  Close,
  CloseButton,
  Content,
  Description,
  Footer,
  Header,
  HeaderContent,
  Popup,
  Portal,
  Root,
  Title,
  Trigger,
  Viewport,
};
export type { Side, Width };
