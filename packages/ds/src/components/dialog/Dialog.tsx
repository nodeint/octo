'use client';

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { useMergedRefs } from '@base-ui/utils/useMergedRefs';
import * as React from 'react';

import { Box } from '../box';
import { Button } from '../button';
import { Panel } from '../panel';

/** The width step of the dialog, from the `--surface-w-*` scale (`modal.css`). `full` covers the whole screen. */
type Size = 'sm' | 'md' | 'lg' | 'xl' | 'full';

/**
 * Where a tall dialog scrolls. `none` grows with its content; `inside` fixes the height and scrolls a
 * `Panel.ScrollArea` in the dialog; `outside` scrolls the `Dialog.Viewport`.
 */
type Scroll = 'none' | 'inside' | 'outside';

/**
 * A dialog: assemble `Dialog.Root`, a `Dialog.Trigger`, and in a `Dialog.Portal` a `Dialog.Backdrop` and the
 * `Dialog.Popup` (inside a `Dialog.Viewport` when `scroll="outside"`) that holds a `Dialog.Content`.
 */
function Root(props: Root.Props): React.JSX.Element {
  return <DialogPrimitive.Root {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.Root.Props`
namespace Root {
  export type Props = DialogPrimitive.Root.Props;
}

function Trigger({ className, ...props }: Trigger.Props): React.JSX.Element {
  return <DialogPrimitive.Trigger data-dialog="trigger" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.Trigger.Props`
namespace Trigger {
  export type Props = DialogPrimitive.Trigger.Props;
}

function Portal(props: Portal.Props): React.JSX.Element {
  return <DialogPrimitive.Portal data-dialog="portal" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.Portal.Props`
namespace Portal {
  export type Props = DialogPrimitive.Portal.Props;
}

/** The scrim behind the popup. Put it in the `Dialog.Portal`, before the popup. */
function Backdrop({ className, ...props }: Backdrop.Props): React.JSX.Element {
  return (
    <DialogPrimitive.Backdrop
      data-dialog="backdrop"
      data-modal="overlay"
      data-modal-placement="centered"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.Backdrop.Props`
namespace Backdrop {
  export type Props = DialogPrimitive.Backdrop.Props;
}

/**
 * Scrolls a tall dialog on the page edge, above the scrim. Wrap the `Dialog.Popup` in it for `scroll="outside"`,
 * with the same `size`.
 */
function Viewport({ className, size = 'md', ...props }: Viewport.Props): React.JSX.Element {
  return (
    <DialogPrimitive.Viewport
      data-dialog="viewport"
      data-size={size}
      data-modal="viewport"
      data-modal-placement="centered"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.Viewport.Props`
namespace Viewport {
  export type Props = DialogPrimitive.Viewport.Props & {
    /** The width of the dialog inside; `full` drops the side padding. Default `md`. */
    size?: Size;
  };
}

/** The dialog's popup: it places, sizes and animates the dialog. The surface is the `Dialog.Content` inside it. */
function Popup({
  className,
  ref,
  size = 'md',
  scroll: scrollProp = 'none',
  ...props
}: Popup.Props): React.JSX.Element {
  const scroll = size === 'full' && scrollProp === 'none' ? 'inside' : scrollProp;
  const popupRef = React.useRef<HTMLDivElement>(null);
  // A caller's `ref` must not replace ours, which holds the initial focus.
  const mergedRef = useMergedRefs(popupRef, ref);
  return (
    <DialogPrimitive.Popup
      ref={mergedRef}
      // Focusing the first tabbable control would scroll the viewport to a footer action; focus the dialog instead.
      initialFocus={scroll === 'outside' ? popupRef : undefined}
      data-size={size}
      data-modal-scroll={scroll === 'none' ? undefined : scroll}
      data-dialog="popup"
      data-modal="popup"
      data-modal-placement="centered"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.Popup.Props`
namespace Popup {
  export type Props = DialogPrimitive.Popup.Props & {
    /** The width of the dialog; `full` covers the whole screen. Default `md`. */
    size?: Size;
    /**
     * Where a tall dialog scrolls. `inside` fixes the height to the viewport so a `Panel.ScrollArea` in it scrolls;
     * `outside` lets the dialog grow and scrolls the `Dialog.Viewport` around it. Default `none`, which a `full`
     * dialog reads as `inside`: its height is the screen, so without a scroll area its content would be cut off.
     */
    scroll?: Scroll;
  };
}

/**
 * The dialog's surface: a `Panel.Root` painted as an elevated base surface, so its parts are the `Panel` parts. Place
 * it inside `Dialog.Popup`.
 */
function Content({ className, ...props }: Content.Props): React.JSX.Element {
  return (
    <Panel.Root
      data-dialog="content"
      data-modal="content"
      tone="base"
      emphasis="surface-elevate"
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.Content.Props`
namespace Content {
  export type Props = Panel.Root.Props;
}

function Header({ className, ...props }: Header.Props): React.JSX.Element {
  return <Panel.Header data-dialog="header" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.Header.Props`
namespace Header {
  export type Props = Panel.Header.Props;
}

function HeaderMedia({ className, ...props }: HeaderMedia.Props): React.JSX.Element {
  return <Panel.HeaderMedia data-dialog="header-media" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.HeaderMedia.Props`
namespace HeaderMedia {
  export type Props = Panel.HeaderMedia.Props;
}

function HeaderContent({ className, ...props }: HeaderContent.Props): React.JSX.Element {
  return <Panel.HeaderContent data-dialog="header-content" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.HeaderContent.Props`
namespace HeaderContent {
  export type Props = Panel.HeaderContent.Props;
}

function HeaderAction({ className, ...props }: HeaderAction.Props): React.JSX.Element {
  return <Panel.HeaderAction data-dialog="header-action" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.HeaderAction.Props`
namespace HeaderAction {
  export type Props = Panel.HeaderAction.Props;
}

function Title({ className, render, ...props }: Title.Props): React.JSX.Element {
  return (
    <DialogPrimitive.Title
      data-dialog="title"
      className={className}
      render={render ?? <Panel.HeaderTitle />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.Title.Props`
namespace Title {
  export type Props = DialogPrimitive.Title.Props;
}

function Description({ className, render, ...props }: Description.Props): React.JSX.Element {
  return (
    <DialogPrimitive.Description
      data-dialog="description"
      className={className}
      render={render ?? <Panel.HeaderDescription />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.Description.Props`
namespace Description {
  export type Props = DialogPrimitive.Description.Props;
}

/**
 * The content between header and footer. For `scroll="inside"` use a `Panel.ScrollArea` instead: it brings its own
 * viewport, scrollbar and corner.
 */
function Body({ className, ...props }: Body.Props): React.JSX.Element {
  return <Panel.Body data-dialog="body" className={className} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.Body.Props`
namespace Body {
  export type Props = Omit<Box.Props, 'maxHeight'>;
}

/** The band of actions. They are right-aligned unless `justify` says otherwise. */
function Footer({ className, ...props }: Footer.Props): React.JSX.Element {
  return <Panel.Footer data-dialog="footer" className={className} justify="flex-end" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.Footer.Props`
namespace Footer {
  export type Props = Panel.Footer.Props;
}

/** Closes the dialog. It is an `outline` `Button` by default; pass `render` to wear another. */
function Close({ className, render, ...props }: Close.Props): React.JSX.Element {
  return (
    <DialogPrimitive.Close
      data-dialog="close"
      className={className}
      render={render ?? <Button variant="outline" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.Close.Props`
namespace Close {
  export type Props = DialogPrimitive.Close.Props;
}

/**
 * The icon button that closes the dialog. It holds the glyph you pass, such as `<Icon name="x" />`. Place it inside
 * `Dialog.Content`; it sets no position, so the consumer places it, for example in a `Float` with `inside` and
 * `top-end`.
 */
function CloseButton({ className, render, ...props }: CloseButton.Props): React.JSX.Element {
  return (
    <DialogPrimitive.Close
      data-dialog="close-button"
      className={className}
      render={render ?? <Button variant="ghost" size="sm" shape="icon" aria-label="Close" />}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Dialog.CloseButton.Props`
namespace CloseButton {
  export type Props = DialogPrimitive.Close.Props;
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
  HeaderAction,
  HeaderContent,
  HeaderMedia,
  Popup,
  Portal,
  Root,
  Title,
  Trigger,
  Viewport,
};
export type { Scroll, Size };
