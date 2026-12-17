'use client';

import { AlertDialog as AlertDialogPrimitive } from '@base-ui/react/alert-dialog';
import * as React from 'react';

import { Button } from '../button';
import { Panel } from '../panel';

/** The width step of the dialog, from the `--modal-w-*` scale (`modal.css`). */
type Width = 'md' | 'sm';

/**
 * An alert dialog: assemble `AlertDialog.Root`, a `AlertDialog.Trigger`, and in a `AlertDialog.Portal` a
 * `AlertDialog.Backdrop` and the `AlertDialog.Popup` that holds an `AlertDialog.Content`.
 */
function Root(props: Root.Props): React.JSX.Element {
  return <AlertDialogPrimitive.Root {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AlertDialog.Root.Props`
namespace Root {
  export type Props = AlertDialogPrimitive.Root.Props;
}

function Trigger({ className, ...props }: Trigger.Props): React.JSX.Element {
  return <AlertDialogPrimitive.Trigger data-alert-dialog="trigger" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AlertDialog.Trigger.Props`
namespace Trigger {
  export type Props = AlertDialogPrimitive.Trigger.Props;
}

function Portal(props: Portal.Props): React.JSX.Element {
  return <AlertDialogPrimitive.Portal data-alert-dialog="portal" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AlertDialog.Portal.Props`
namespace Portal {
  export type Props = AlertDialogPrimitive.Portal.Props;
}

/** The scrim behind the popup. Put it in the `AlertDialog.Portal`, before the popup. */
function Backdrop({ className, ...props }: Backdrop.Props): React.JSX.Element {
  return (
    <AlertDialogPrimitive.Backdrop
      data-alert-dialog="backdrop"
      data-modal="overlay"
      data-modal-placement="centered"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AlertDialog.Backdrop.Props`
namespace Backdrop {
  export type Props = AlertDialogPrimitive.Backdrop.Props;
}

/** The dialog's popup: it places and animates the dialog. The surface is the `AlertDialog.Content` inside it. */
function Popup({ className, ...props }: Popup.Props): React.JSX.Element {
  return (
    <AlertDialogPrimitive.Popup
      data-alert-dialog="popup"
      data-modal="popup"
      data-modal-placement="centered"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AlertDialog.Popup.Props`
namespace Popup {
  export type Props = AlertDialogPrimitive.Popup.Props;
}

/**
 * The dialog's surface: a `Panel.Root` painted as an elevated base surface, so its parts are the `Panel` parts. Its
 * `width` sizes the whole dialog. Place it inside `AlertDialog.Popup`.
 */
function Content({ className, width = 'md', ...props }: Content.Props): React.JSX.Element {
  return (
    <Panel.Root
      data-alert-dialog="content"
      data-modal="content"
      data-modal-width={width}
      data-modal-placement="centered"
      tone="base"
      emphasis="surface-elevate"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AlertDialog.Content.Props`
namespace Content {
  export type Props = Omit<Panel.Root.Props, 'width'> & {
    /** The width of the dialog. Default `md`. */
    width?: Width;
  };
}

function Header({ className, ...props }: Header.Props): React.JSX.Element {
  return <Panel.Header data-alert-dialog="header" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AlertDialog.Header.Props`
namespace Header {
  export type Props = Panel.Header.Props;
}

function HeaderMedia({ className, ...props }: HeaderMedia.Props): React.JSX.Element {
  return <Panel.HeaderMedia data-alert-dialog="header-media" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AlertDialog.HeaderMedia.Props`
namespace HeaderMedia {
  export type Props = Panel.HeaderMedia.Props;
}

function HeaderContent({ className, ...props }: HeaderContent.Props): React.JSX.Element {
  return <Panel.HeaderContent data-alert-dialog="header-content" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AlertDialog.HeaderContent.Props`
namespace HeaderContent {
  export type Props = Panel.HeaderContent.Props;
}

function Title({ className, render, ...props }: Title.Props): React.JSX.Element {
  return (
    <AlertDialogPrimitive.Title
      data-alert-dialog="title"
      className={className}
      render={render ?? <Panel.HeaderTitle />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AlertDialog.Title.Props`
namespace Title {
  export type Props = AlertDialogPrimitive.Title.Props;
}

function Description({ className, render, ...props }: Description.Props): React.JSX.Element {
  return (
    <AlertDialogPrimitive.Description
      data-alert-dialog="description"
      className={className}
      render={render ?? <Panel.HeaderDescription />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AlertDialog.Description.Props`
namespace Description {
  export type Props = AlertDialogPrimitive.Description.Props;
}

/** The band of actions. They are right-aligned unless `justify` says otherwise. */
function Footer({ className, ...props }: Footer.Props): React.JSX.Element {
  return <Panel.Footer data-alert-dialog="footer" className={className} justify="flex-end" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AlertDialog.Footer.Props`
namespace Footer {
  export type Props = Panel.Footer.Props;
}

/** A `Button`. It does not close the dialog; the caller decides what confirming does. */
function Action({ className, ...props }: Action.Props): React.JSX.Element {
  return <Button data-alert-dialog="action" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AlertDialog.Action.Props`
namespace Action {
  export type Props = Button.Props;
}

/** Closes the dialog. It is an `outline` `Button` by default; pass `render` to wear another. */
function Cancel({ className, render, ...props }: Cancel.Props): React.JSX.Element {
  return (
    <AlertDialogPrimitive.Close
      data-alert-dialog="cancel"
      className={className}
      render={render ?? <Button variant="outline" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `AlertDialog.Cancel.Props`
namespace Cancel {
  export type Props = AlertDialogPrimitive.Close.Props;
}

export {
  Action,
  Backdrop,
  Cancel,
  Content,
  Description,
  Footer,
  Header,
  HeaderContent,
  HeaderMedia,
  Popup,
  Portal,
  Root,
  Title,
  Trigger,
};
export type { Width };
