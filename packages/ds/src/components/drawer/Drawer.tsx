'use client';

import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import * as React from 'react';

import { cn } from '../../lib/utils';
import { Button } from '../button/Button';
import { Icon } from '../icon/Icon';
import type { PanelProps } from '../panel/Panel';
import {
  Panel,
  PanelFooter,
  PanelHeader,
  PanelHeaderContent,
  PanelHeaderDescription,
  PanelHeaderTitle,
  PanelScrollArea,
} from '../panel/Panel';

type DrawerSide = 'top' | 'right' | 'bottom' | 'left'

/** The side a drawer opens from is the direction it is swiped back toward. */
const SWIPE_DIRECTION_BY_SIDE = {
  top: 'up',
  right: 'right',
  bottom: 'down',
  left: 'left',
} as const satisfies Record<DrawerSide, DrawerPrimitive.Root.Props['swipeDirection']>;

const DrawerSideContext = React.createContext<DrawerSide>('right');

function Drawer({
  side = 'right',
  ...props
}: Omit<DrawerPrimitive.Root.Props, 'swipeDirection'> & {
  /** The edge the drawer opens from; swiping toward it closes the drawer. */
  side?: DrawerSide
}): React.JSX.Element {
  return (
    <DrawerSideContext.Provider value={side}>
      <DrawerPrimitive.Root swipeDirection={SWIPE_DIRECTION_BY_SIDE[side]} {...props} />
    </DrawerSideContext.Provider>
  );
}

function DrawerTrigger({ ...props }: DrawerPrimitive.Trigger.Props): React.JSX.Element {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" data-drawer="trigger" {...props} />;
}

function DrawerClose({ ...props }: DrawerPrimitive.Close.Props): React.JSX.Element {
  return <DrawerPrimitive.Close data-slot="drawer-close" data-drawer="close" {...props} />;
}

function DrawerPortal({ ...props }: DrawerPrimitive.Portal.Props): React.JSX.Element {
  return <DrawerPrimitive.Portal data-slot="drawer-portal" data-drawer="portal" {...props} />;
}

function DrawerOverlay({ className, ...props }: DrawerPrimitive.Backdrop.Props): React.JSX.Element {
  return (
    <DrawerPrimitive.Backdrop
      data-slot="drawer-overlay"
      data-drawer="overlay"
      data-modal="overlay"
      data-modal-placement="side"
      className={className}
      {...props}
    />
  );
}

/** Positions the popup on the edge the drawer opens from. Place it in `DrawerPortal`, after `DrawerOverlay`. */
function DrawerViewport({ className, ...props }: DrawerPrimitive.Viewport.Props): React.JSX.Element {
  const side = React.useContext(DrawerSideContext);

  return (
    <DrawerPrimitive.Viewport
      data-slot="drawer-viewport"
      data-drawer="viewport"
      data-side={side}
      data-modal="viewport"
      data-modal-placement="side"
      className={className}
      {...props}
    />
  );
}

/** The drawer's popup: it places, slides and stacks the drawer. The surface is the `DrawerContent` inside it. */
function DrawerContentPopup({ className, ...props }: DrawerPrimitive.Popup.Props): React.JSX.Element {
  const side = React.useContext(DrawerSideContext);

  return (
    <DrawerPrimitive.Popup
      data-slot="drawer-content-popup"
      data-side={side}
      data-modal="popup"
      data-modal-placement="side"
      data-drawer="popup"
      className={className}
      {...props}
    />
  );
}

/**
 * The button that closes the drawer. Place it inside `DrawerContentPopup`; it sets no position, so the consumer
 * places it, for example in a `Float` with `inside` and `top-end`.
 */
function DrawerCloseButton({ ...props }: DrawerPrimitive.Close.Props): React.JSX.Element {
  return (
    <DrawerPrimitive.Close
      data-slot="drawer-close-button"
      data-drawer="close-button"
      render={<Button variant="ghost" size="sm" shape="icon" />}
      {...props}
    >
      <Icon name="x" />
      <span className="sr-only">Close</span>
    </DrawerPrimitive.Close>
  );
}

/** The drawer's content (`Drawer.Content`): a `Panel`, so its parts are the `Panel` parts. Place it inside `DrawerContentPopup`. */
function DrawerContent({
  className,
  ...props
}: Omit<DrawerPrimitive.Content.Props, 'render'> & Omit<PanelProps, keyof DrawerPrimitive.Content.Props>): React.JSX.Element {
  const side = React.useContext(DrawerSideContext);

  return (
    <DrawerPrimitive.Content
      data-slot="drawer-content"
      data-drawer="content"
      data-side={side}
      render={<Panel tone="base" emphasis="surface-elevate" shadow="overlay" />}
      data-modal="content"
      data-modal-placement="side"
      className={className}
      {...props}
    />
  );
}

/** The header band of the drawer, a `PanelHeader`. Put `DrawerHeaderContent` in it to hold the title and description. */
function DrawerHeader(props: React.ComponentProps<typeof PanelHeader>): React.JSX.Element {
  return <PanelHeader data-slot="drawer-header" data-drawer="header" {...props} />;
}

function DrawerHeaderContent(props: React.ComponentProps<typeof PanelHeaderContent>): React.JSX.Element {
  return <PanelHeaderContent data-slot="drawer-header-content" data-drawer="header-content" {...props} />;
}

/** The content between header and footer. It takes the free height and scrolls when the content is taller. */
function DrawerBody({ className, ...props }: React.ComponentProps<typeof PanelScrollArea>): React.JSX.Element {
  return <PanelScrollArea data-slot="drawer-body" data-drawer="body" className={className} {...props} />;
}

function DrawerFooter({ className, ...props }: React.ComponentProps<typeof PanelFooter>): React.JSX.Element {
  return (
    <PanelFooter
      data-slot="drawer-footer"
      data-drawer="footer"
      className={cn('modal-footer', className)}
      justify='flex-end'
      {...props}
    />
  );
}

function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props): React.JSX.Element {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      data-drawer="title"
      render={<PanelHeaderTitle />}
      className={className}
      {...props}
    />
  );
}

function DrawerDescription({
  className,
  ...props
}: DrawerPrimitive.Description.Props): React.JSX.Element {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      data-drawer="description"
      render={<PanelHeaderDescription />}
      className={className}
      {...props}
    />
  );
}

export {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerCloseButton,
  DrawerContent,
  DrawerContentPopup,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerHeaderContent,
  DrawerOverlay,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
};
export type { DrawerSide };
