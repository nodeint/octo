'use client';

import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import * as React from 'react';

import { cn } from '../../lib/utils';
import { Button } from '../button';
import { Icon } from '../icon';
import { Panel } from '../panel';
import { ScrollArea } from '../scroll-area';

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
  return <DrawerPrimitive.Trigger data-drawer="trigger" {...props} />;
}

function DrawerClose({ ...props }: DrawerPrimitive.Close.Props): React.JSX.Element {
  return <DrawerPrimitive.Close data-drawer="close" {...props} />;
}

function DrawerPortal({ ...props }: DrawerPrimitive.Portal.Props): React.JSX.Element {
  return <DrawerPrimitive.Portal data-drawer="portal" {...props} />;
}

function DrawerOverlay({ className, ...props }: DrawerPrimitive.Backdrop.Props): React.JSX.Element {
  return (
    <DrawerPrimitive.Backdrop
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
      data-drawer="close-button"
      render={<Button variant="ghost" size="sm" shape="icon" />}
      {...props}
    >
      <Icon name="x" />
      <span className="sr-only">Close</span>
    </DrawerPrimitive.Close>
  );
}

/**
 * The drawer's content (`Drawer.Content`): a `Panel`, so its parts are the `Panel` parts.
 * Place it inside `DrawerContentPopup`.
 */
function DrawerContent({
  className,
  ...props
}: Omit<DrawerPrimitive.Content.Props, 'render'> & Omit<Panel.Root.Props, keyof DrawerPrimitive.Content.Props>): React.JSX.Element {
  const side = React.useContext(DrawerSideContext);

  return (
    <DrawerPrimitive.Content
      data-drawer="content"
      data-side={side}
      render={<Panel.Root tone="base" emphasis="surface-elevate" shadow="overlay" />}
      data-modal="content"
      data-modal-placement="side"
      className={className}
      {...props}
    />
  );
}

/**
 * The header band of the drawer, a `Panel.Header`.
 * Put `DrawerHeaderContent` in it to hold the title and description.
 */
function DrawerHeader(props: Panel.Header.Props): React.JSX.Element {
  return <Panel.Header data-drawer="header" {...props} />;
}

function DrawerHeaderContent(props: Panel.HeaderContent.Props): React.JSX.Element {
  return <Panel.HeaderContent data-drawer="header-content" {...props} />;
}

type DrawerBodyProps = Panel.ScrollArea.Props & Pick<ScrollArea.Viewport.Props, 'anchor' | 'maxHeight'> & {
  /** The element that scrolls. */
  viewportRef?: React.Ref<HTMLDivElement>;
  /** `hidden` keeps the scrolling and draws no scrollbar. */
  scrollbar?: 'auto' | 'hidden';
};

/** The content between header and footer. It takes the free height and scrolls when the content is taller. */
function DrawerBody({
  className,
  children,
  viewportRef,
  anchor,
  maxHeight,
  orientation = 'vertical',
  scrollbar = 'auto',
  ...props
}: DrawerBodyProps): React.JSX.Element {
  // Temporary: assembles the scroll area parts until P7 moves them to the consumer.
  return (
    <Panel.ScrollArea data-drawer="body" orientation={orientation} className={className} {...props}>
      <ScrollArea.Viewport ref={viewportRef} anchor={anchor} maxHeight={maxHeight} orientation={orientation}>
        {children}
      </ScrollArea.Viewport>
      {scrollbar === 'hidden' ? null : (
        <ScrollArea.Scrollbar orientation={orientation}>
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
      )}
      <ScrollArea.Corner />
    </Panel.ScrollArea>
  );
}

function DrawerFooter({ className, ...props }: Panel.Footer.Props): React.JSX.Element {
  return (
    <Panel.Footer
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
      data-drawer="title"
      render={<Panel.HeaderTitle />}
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
      data-drawer="description"
      render={<Panel.HeaderDescription />}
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
