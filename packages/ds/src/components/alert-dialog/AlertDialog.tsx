'use client';

import { AlertDialog as AlertDialogPrimitive } from '@base-ui/react/alert-dialog';
import * as React from 'react';

import type { OmitFromUnion } from '../../lib/paint';
import { cn } from '../../lib/utils';
import { Button } from '../button';
import { Panel } from '../panel';

/** The width step of the dialog, from the `--surface-w-*` scale (`modal.css`). */
type AlertDialogSize = 'md' | 'sm';

type AlertDialogActionProps = Button.Props;
type AlertDialogCancelProps = OmitFromUnion<Button.Props, 'render'>;

function AlertDialog(props: AlertDialogPrimitive.Root.Props): React.JSX.Element {
  return <AlertDialogPrimitive.Root {...props} />;
}

function AlertDialogTrigger(props: AlertDialogPrimitive.Trigger.Props): React.JSX.Element {
  return <AlertDialogPrimitive.Trigger {...props} />;
}

function AlertDialogPortal(props: AlertDialogPrimitive.Portal.Props): React.JSX.Element {
  return <AlertDialogPrimitive.Portal {...props} />;
}

function AlertDialogOverlay({ className, ...props }: AlertDialogPrimitive.Backdrop.Props): React.JSX.Element {
  return (
    <AlertDialogPrimitive.Backdrop
      data-modal="overlay"
      data-modal-placement="centered"
      className={className}
      {...props}
    />
  );
}

type AlertDialogContentProps = AlertDialogPrimitive.Popup.Props & {
  /** The width of the dialog. Default `md`. */
  size?: AlertDialogSize;
};

/** The dialog in a portal, over its overlay. It is a `Panel`, so its parts are the `Panel` parts. */
function AlertDialogContent({ className, size = 'md', ...props }: AlertDialogContentProps): React.JSX.Element {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Popup
        data-size={size}
        render={<Panel.Root tone="base" emphasis="surface-elevate" />}
        data-modal="content"
        data-modal-placement="centered"
        className={className}
        {...props}
      />
    </AlertDialogPortal>
  );
}

function AlertDialogHeader(props: Panel.Header.Props): React.JSX.Element {
  return <Panel.Header {...props} />;
}

function AlertDialogHeaderMedia(props: Panel.HeaderMedia.Props): React.JSX.Element {
  return <Panel.HeaderMedia {...props} />;
}

function AlertDialogHeaderContent(props: Panel.HeaderContent.Props): React.JSX.Element {
  return <Panel.HeaderContent {...props} />;
}

function AlertDialogTitle(props: AlertDialogPrimitive.Title.Props): React.JSX.Element {
  return (
    <AlertDialogPrimitive.Title
      render={<Panel.HeaderTitle />}
      {...props}
    />
  );
}

function AlertDialogDescription(props: AlertDialogPrimitive.Description.Props): React.JSX.Element {
  return (
    <AlertDialogPrimitive.Description
      render={<Panel.HeaderDescription />}
      {...props}
    />
  );
}

function AlertDialogFooter({ className, ...props }: Panel.Footer.Props): React.JSX.Element {
  return (
    <Panel.Footer
      className={cn('modal-footer', className)}
      justify="flex-end"
      {...props}
    />
  );
}

/** An `Button` with the primary paint. It does not close the dialog; the caller decides what confirming does. */
function AlertDialogAction(props: AlertDialogActionProps): React.JSX.Element {
  return <Button {...props} />;
}

/** An `Button` that closes the dialog. Its paint is `outline` unless the caller picks one. */
function AlertDialogCancel(props: AlertDialogCancelProps): React.JSX.Element {
  const paint = props.tone === undefined ? { variant: 'outline' as const, ...props } : props;
  return (
    <Button
      render={<AlertDialogPrimitive.Close />}
      {...paint}
    />
  );
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogHeaderContent,
  AlertDialogHeaderMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
};
export type {
  AlertDialogActionProps,
  AlertDialogCancelProps,
  AlertDialogContentProps,
  AlertDialogSize,
};
