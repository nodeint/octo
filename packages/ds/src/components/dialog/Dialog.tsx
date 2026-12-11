'use client';

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import * as React from 'react';

import type { OmitFromUnion } from '../../lib/paint';
import { cn } from '../../lib/utils';
import type { Box } from '../box';
import { Button } from '../button';
import { Icon } from '../icon';
import { Panel } from '../panel';
import { ScrollArea } from '../scroll-area';

/** The width step of the dialog, from the `--surface-w-*` scale (`modal.css`). `full` covers the whole screen. */
type DialogSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

/** `end` right-aligns the actions in a row from 40rem; `stack` keeps them in a column at every width. */
type DialogFooterLayout = 'end' | 'stack';

type DialogCloseProps = OmitFromUnion<Button.Props, 'render'>;

/**
 * Where a tall dialog scrolls. `none` grows with its content; `inside` fixes the height and scrolls the body;
 * `outside` scrolls the viewport.
 */
type DialogScroll = 'none' | 'inside' | 'outside';

/** Tells `DialogBody` whether the panel has a fixed height, so the body is the part that scrolls. */
const DialogScrollInsideContext = React.createContext(false);

function Dialog(props: DialogPrimitive.Root.Props): React.JSX.Element {
  return <DialogPrimitive.Root {...props} />;
}

function DialogTrigger(props: DialogPrimitive.Trigger.Props): React.JSX.Element {
  return <DialogPrimitive.Trigger {...props} />;
}

function DialogPortal(props: DialogPrimitive.Portal.Props): React.JSX.Element {
  return <DialogPrimitive.Portal {...props} />;
}

function DialogOverlay({ className, ...props }: DialogPrimitive.Backdrop.Props): React.JSX.Element {
  return (
    <DialogPrimitive.Backdrop
      data-modal="overlay"
      data-modal-placement="centered"
      className={className}
      {...props}
    />
  );
}

type DialogContentProps = DialogPrimitive.Popup.Props & {
  /** The width of the dialog; `full` covers the whole screen. Default `md`. */
  size?: DialogSize;
  /**
   * Where a tall dialog scrolls. `inside` fixes the height to the viewport and scrolls `DialogBody`;
   * `outside` lets the dialog grow and scrolls the page-wide viewport behind it. Default `none`, which a `full`
   * dialog reads as `inside`: its height is the screen, so without a scroll area its content would be cut off.
   */
  scroll?: DialogScroll;
};

/** The dialog in a portal, over its overlay. It is a `Panel`, so its parts are the `Panel` parts. */
function DialogContent({
  className,
  children,
  size = 'md',
  scroll: scrollProp = 'none',
  ...props
}: DialogContentProps): React.JSX.Element {
  const scroll = size === 'full' && scrollProp === 'none' ? 'inside' : scrollProp;
  const popupRef = React.useRef<HTMLDivElement>(null);
  const popup = (
    <DialogPrimitive.Popup
      ref={popupRef}
      // Focusing the first tabbable control would scroll the viewport to a footer action; focus the dialog instead.
      initialFocus={scroll === 'outside' ? popupRef : undefined}
      data-size={size}
      data-modal-scroll={scroll === 'none' ? undefined : scroll}
      render={<Panel.Root tone="base" emphasis="surface-elevate" />}
      data-modal="content"
      data-modal-placement="centered"
      className={className}
      {...props}
    >
      <DialogScrollInsideContext.Provider value={scroll === 'inside'}>{children}</DialogScrollInsideContext.Provider>
    </DialogPrimitive.Popup>
  );
  return (
    <DialogPortal>
      <DialogOverlay />
      {scroll === 'outside'
        ? <DialogPrimitive.Viewport data-size={size} data-modal="viewport" data-modal-placement="centered">{popup}</DialogPrimitive.Viewport>
        : popup}
    </DialogPortal>
  );
}

function DialogHeader(props: Panel.Header.Props): React.JSX.Element {
  return <Panel.Header {...props} />;
}

function DialogHeaderMedia(props: Panel.HeaderMedia.Props): React.JSX.Element {
  return <Panel.HeaderMedia {...props} />;
}

function DialogHeaderContent(props: Panel.HeaderContent.Props): React.JSX.Element {
  return <Panel.HeaderContent {...props} />;
}

function DialogHeaderAction(props: Panel.HeaderAction.Props): React.JSX.Element {
  return <Panel.HeaderAction {...props} />;
}

function DialogTitle(props: DialogPrimitive.Title.Props): React.JSX.Element {
  return <DialogPrimitive.Title render={<Panel.HeaderTitle />} {...props} />;
}

function DialogDescription(props: DialogPrimitive.Description.Props): React.JSX.Element {
  return (
    <DialogPrimitive.Description
      render={<Panel.HeaderDescription />}
      {...props}
    />
  );
}

/** The content between header and footer. With `scroll="inside"` it is the part that scrolls. */
function DialogBody({ children, ...props }: Omit<Box.Props, 'maxHeight'>): React.JSX.Element {
  const isScrollInside = React.useContext(DialogScrollInsideContext);
  if (!isScrollInside) return <Panel.Body {...props}>{children}</Panel.Body>;
  // Temporary: assembles the scroll area parts until P7 moves them to the consumer.
  return (
    <Panel.ScrollArea {...props}>
      <ScrollArea.Viewport>
        {children}
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner />
    </Panel.ScrollArea>
  );
}

type DialogFooterProps = Panel.Footer.Props;

function DialogFooter({ className, ...props }: DialogFooterProps): React.JSX.Element {
  return (
    <Panel.Footer
      className={cn('modal-footer', className)}
      justify="flex-end"
      {...props}
    />
  );
}

/** An `Button` that closes the dialog. Its paint is `outline` unless the caller picks one. */
function DialogClose(props: DialogCloseProps): React.JSX.Element {
  const paint = props.tone === undefined ? { variant: 'outline' as const, ...props } : props;
  return <Button render={<DialogPrimitive.Close />} {...paint} />;
}

/**
 * The icon button that closes the dialog. Place it inside `DialogContent`; it sets no position, so the consumer
 * places it, for example in a `Float` with `inside` and `top-end`.
 */
function DialogCloseButton(props: DialogPrimitive.Close.Props): React.JSX.Element {
  return (
    <DialogPrimitive.Close
      render={<Button variant="ghost" size="sm" shape="icon" aria-label="Close" />}
      {...props}
    >
      <Icon name="x" />
    </DialogPrimitive.Close>
  );
}

export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogHeaderAction,
  DialogHeaderContent,
  DialogHeaderMedia,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
export type { DialogCloseProps, DialogContentProps, DialogFooterLayout, DialogFooterProps, DialogScroll, DialogSize };
