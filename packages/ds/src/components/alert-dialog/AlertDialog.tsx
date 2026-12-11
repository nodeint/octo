'use client';

import { AlertDialog as AlertDialogPrimitive } from '@base-ui/react/alert-dialog';
import * as React from 'react';

import type { OmitFromUnion } from '../../lib/paint';
import { cn } from '../../lib/utils';
import type { ButtonProps } from '../button/Button';
import { Button } from '../button/Button';
import {
  Panel,
  PanelFooter,
  PanelHeader,
  PanelHeaderContent,
  PanelHeaderDescription,
  PanelHeaderMedia,
  PanelHeaderTitle,
} from '../panel/Panel';

/** The width step of the dialog, from the `--surface-w-*` scale (`modal.css`). */
type AlertDialogSize = 'md' | 'sm';

type AlertDialogActionProps = ButtonProps;
type AlertDialogCancelProps = OmitFromUnion<ButtonProps, 'render'>;

function AlertDialog(props: AlertDialogPrimitive.Root.Props): React.JSX.Element {
  return <AlertDialogPrimitive.Root {...props} />;
}

function AlertDialogTrigger(props: AlertDialogPrimitive.Trigger.Props): React.JSX.Element {
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

function AlertDialogPortal(props: AlertDialogPrimitive.Portal.Props): React.JSX.Element {
  return <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />;
}

function AlertDialogOverlay({ className, ...props }: AlertDialogPrimitive.Backdrop.Props): React.JSX.Element {
  return (
    <AlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-overlay"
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
        data-slot="alert-dialog-content"
        data-size={size}
        render={<Panel tone="base" emphasis="surface-elevate" />}
        data-modal="content"
        data-modal-placement="centered"
        className={className}
        {...props}
      />
    </AlertDialogPortal>
  );
}

function AlertDialogHeader(props: React.ComponentProps<typeof PanelHeader>): React.JSX.Element {
  return <PanelHeader data-slot="alert-dialog-header" {...props} />;
}

function AlertDialogHeaderMedia(props: React.ComponentProps<typeof PanelHeaderMedia>): React.JSX.Element {
  return <PanelHeaderMedia data-slot="alert-dialog-header-media" {...props} />;
}

function AlertDialogHeaderContent(props: React.ComponentProps<typeof PanelHeaderContent>): React.JSX.Element {
  return <PanelHeaderContent data-slot="alert-dialog-header-content" {...props} />;
}

function AlertDialogTitle(props: AlertDialogPrimitive.Title.Props): React.JSX.Element {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      render={<PanelHeaderTitle />}
      {...props}
    />
  );
}

function AlertDialogDescription(props: AlertDialogPrimitive.Description.Props): React.JSX.Element {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      render={<PanelHeaderDescription />}
      {...props}
    />
  );
}

function AlertDialogFooter({ className, ...props }: React.ComponentProps<typeof PanelFooter>): React.JSX.Element {
  return (
    <PanelFooter
      data-slot="alert-dialog-footer"
      className={cn('modal-footer', className)}
      justify="flex-end"
      {...props}
    />
  );
}

/** An `Button` with the primary paint. It does not close the dialog; the caller decides what confirming does. */
function AlertDialogAction(props: AlertDialogActionProps): React.JSX.Element {
  return <Button data-slot="alert-dialog-action" {...props} />;
}

/** An `Button` that closes the dialog. Its paint is `outline` unless the caller picks one. */
function AlertDialogCancel(props: AlertDialogCancelProps): React.JSX.Element {
  const paint = props.tone === undefined ? { variant: 'outline' as const, ...props } : props;
  return (
    <Button
      data-slot="alert-dialog-cancel"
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
