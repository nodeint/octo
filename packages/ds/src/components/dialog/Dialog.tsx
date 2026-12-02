'use client';

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import * as React from 'react';

import type { OmitFromUnion } from '../../lib/paint';
import { cn } from '../../lib/utils';
import type { ActionProps } from '../action/Action';
import { Action } from '../action/Action';
import type { BoxProps } from '../box/Box';
import {
  Panel,
  PanelBody,
  PanelFooter,
  PanelHeader,
  PanelHeaderAction,
  PanelHeaderContent,
  PanelHeaderDescription,
  PanelHeaderMedia,
  PanelHeaderTitle,
  PanelScrollArea,
} from '../panel/Panel';

/** The width step of the dialog, from the `--box-w-*` scale (`modal.css`). `full` covers the whole screen. */
type DialogSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

/** `end` right-aligns the actions in a row from 40rem; `stack` keeps them in a column at every width. */
type DialogFooterLayout = 'end' | 'stack';

type DialogCloseProps = OmitFromUnion<ActionProps, 'render'>;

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
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal(props: DialogPrimitive.Portal.Props): React.JSX.Element {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogOverlay({ className, ...props }: DialogPrimitive.Backdrop.Props): React.JSX.Element {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn('modal-overlay modal-centered-overlay', className)}
      {...props}
    />
  );
}

type DialogContentProps = DialogPrimitive.Popup.Props & {
  /** The width of the dialog; `full` covers the whole screen. Default `md`. */
  size?: DialogSize;
  /** Draws a close action in the corner. Default `true`. */
  showCloseButton?: boolean;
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
  showCloseButton = true,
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
      data-slot="dialog-content"
      data-size={size}
      data-scroll={scroll === 'none' ? undefined : scroll}
      render={<Panel />}
      className={cn('modal-content modal-centered', className)}
      {...props}
    >
      <DialogScrollInsideContext.Provider value={scroll === 'inside'}>{children}</DialogScrollInsideContext.Provider>
      {showCloseButton
        ? (
          <DialogPrimitive.Close
            data-slot="dialog-close-button"
            render={<Action variant="plain" size="sm" shape="icon" aria-label="Close" className="modal-close-button" />}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </DialogPrimitive.Close>
        )
        : null}
    </DialogPrimitive.Popup>
  );
  return (
    <DialogPortal>
      <DialogOverlay />
      {scroll === 'outside'
        ? <DialogPrimitive.Viewport data-slot="dialog-viewport" data-size={size} className="modal-viewport">{popup}</DialogPrimitive.Viewport>
        : popup}
    </DialogPortal>
  );
}

function DialogHeader(props: React.ComponentProps<typeof PanelHeader>): React.JSX.Element {
  return <PanelHeader data-slot="dialog-header" {...props} />;
}

function DialogHeaderMedia(props: React.ComponentProps<typeof PanelHeaderMedia>): React.JSX.Element {
  return <PanelHeaderMedia data-slot="dialog-header-media" {...props} />;
}

function DialogHeaderContent(props: React.ComponentProps<typeof PanelHeaderContent>): React.JSX.Element {
  return <PanelHeaderContent data-slot="dialog-header-content" {...props} />;
}

function DialogHeaderAction(props: React.ComponentProps<typeof PanelHeaderAction>): React.JSX.Element {
  return <PanelHeaderAction data-slot="dialog-header-action" {...props} />;
}

function DialogTitle(props: DialogPrimitive.Title.Props): React.JSX.Element {
  return <DialogPrimitive.Title data-slot="dialog-title" render={<PanelHeaderTitle />} {...props} />;
}

function DialogDescription(props: DialogPrimitive.Description.Props): React.JSX.Element {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      render={<PanelHeaderDescription />}
      {...props}
    />
  );
}

/** The content between header and footer. With `scroll="inside"` it is the part that scrolls. */
function DialogBody(props: BoxProps): React.JSX.Element {
  const isScrollInside = React.useContext(DialogScrollInsideContext);
  return isScrollInside
    ? <PanelScrollArea data-slot="dialog-body" {...props} />
    : <PanelBody data-slot="dialog-body" {...props} />;
}

type DialogFooterProps = React.ComponentProps<typeof PanelFooter> & {
  /** `end` right-aligns the actions in a row; `stack` lays them out in a column. Default `end`. */
  layout?: DialogFooterLayout;
};

function DialogFooter({ className, layout = 'end', ...props }: DialogFooterProps): React.JSX.Element {
  return (
    <PanelFooter
      data-slot="dialog-footer"
      data-layout={layout}
      className={cn('modal-footer', className)}
      {...props}
    />
  );
}

/** An `Action` that closes the dialog. Its paint is `outline` unless the caller picks one. */
function DialogClose(props: DialogCloseProps): React.JSX.Element {
  const paint = props.tone === undefined ? { variant: 'outline' as const, ...props } : props;
  return <Action data-slot="dialog-close" render={<DialogPrimitive.Close />} {...paint} />;
}

export {
  Dialog,
  DialogBody,
  DialogClose,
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
