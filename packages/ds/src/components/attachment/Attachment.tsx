import * as React from 'react';

import { withDefaultVariant } from '../../lib/action';
import { Box } from '../box';
import { Button } from '../button';
import { Float } from '../float';
import { Item } from '../item';
import { Media as MediaBase } from '../media';
import { Spinner } from '../spinner';
import { Stack } from '../stack';
import { Text } from '../text';
import { TextButton } from '../text-button';

type State = 'idle' | 'uploading' | 'processing' | 'error' | 'done';
type ContextValue = { state: State };

/** The state of the enclosing `Attachment.Root`; its parts read their color, shimmer and place from it. */
const StateContext = React.createContext<ContextValue>({ state: 'done' });

/** Whether the enclosing `Attachment.Preview` bleeds, so its media squares the corners the preview rounds. */
const PreviewBleedContext = React.createContext(false);

/**
 * A file chip: an `Item.Root` painted by its `state`. It carries no stylesheet.
 * Compose it from `Item.Media` (or `Attachment.Media`), `Attachment.Content`, `Attachment.Title`,
 * `Attachment.Description`, `Attachment.Actions` and `Attachment.Trigger`.
 * Put an `Attachment.Preview` first to show a picture over the row.
 */
function Root({ state = 'done', ...props }: Root.Props): React.JSX.Element {
  const context = React.useMemo(() => ({ state }), [state]);
  const isError = state === 'error';
  return (
    <StateContext.Provider value={context}>
      <Item.Root
        size="sm"
        width="md"
        tone={isError ? 'destructive' : 'base'}
        emphasis="surface"
        borderType={state === 'idle' ? 'dashed' : 'solid'}
        data-attachment="root"
        data-state={state}
        {...props}
      />
    </StateContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Attachment.Root.Props`
namespace Root {
  export type Props = Item.Root.Props & {
    /**
     * `idle` draws a dashed border, `uploading` and `processing` shimmer the title, and `error` takes the
     * destructive tone. Defaults to `done`.
     */
    state?: State;
  };
}

/** The file's mark. An image dims while it uploads or processes. */
function Media({ kind, ...props }: Media.Props): React.JSX.Element {
  const { state } = React.useContext(StateContext);
  const isBusy = state === 'uploading' || state === 'processing';
  return (
    <Item.Media
      data-attachment="media"
      kind={kind}
      variant={state === 'error' ? 'destructive' : undefined}
      opacity={kind === 'image' && isBusy ? 'dim' : undefined}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Attachment.Media.Props`
namespace Media {
  export type Props = Item.Media.Props;
}

function Content({ ...props }: Content.Props): React.JSX.Element {
  return <Item.Content data-attachment="content" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Attachment.Content.Props`
namespace Content {
  export type Props = Item.Content.Props;
}

/** The file name. It shimmers (`data-shimmer`) while the attachment uploads or processes. */
function Title({ ...props }: Title.Props): React.JSX.Element {
  const { state } = React.useContext(StateContext);
  const isBusy = state === 'uploading' || state === 'processing';
  return <Item.Title data-attachment="title" data-shimmer={isBusy ? '' : undefined} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Attachment.Title.Props`
namespace Title {
  export type Props = Item.Title.Props;
}

function Description({ ...props }: Description.Props): React.JSX.Element {
  const { state } = React.useContext(StateContext);
  return (
    <Text<'p'>
      data-attachment="description"
      render={<p />}
      variant="description"
      tone={state === 'error' ? 'destructive' : undefined}
      overflow="clamp-3"
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Attachment.Description.Props`
namespace Description {
  export type Props = React.ComponentProps<'p'>;
}

/** Controls beside the file. */
function Actions({ ...props }: Actions.Props): React.JSX.Element {
  return <Item.Actions data-attachment="actions" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Attachment.Actions.Props`
namespace Actions {
  export type Props = Item.Actions.Props;
}

function Action({ ...props }: Action.Props): React.JSX.Element {
  return <TextButton data-attachment="action" size="sm" variant="subtle" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Attachment.Action.Props`
namespace Action {
  export type Props = TextButton.Props;
}

/**
 * The attachment's primary action, as `Item.Trigger`: put it in `Attachment.Title`, around the file name.
 * It covers the whole attachment, and the controls in `Attachment.Actions` act on their own above it.
 */
function Trigger({ ...props }: Trigger.Props): React.JSX.Element {
  return <Item.Trigger data-attachment="trigger" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Attachment.Trigger.Props`
namespace Trigger {
  export type Props = Item.Trigger.Props;
}

/**
 * The frame of a picture over the row: a positioned `Box`. Put an `Attachment.PreviewMedia` in it, and an
 * `Attachment.PreviewSpinner` or `Attachment.PreviewAction` over it.
 * Put it first in the `Attachment.Root`: it takes the full width, so the media, content and actions wrap below it.
 * It supports the start only.
 */
function Preview({ bleed = false, style, ...props }: Preview.Props): React.JSX.Element {
  return (
    <PreviewBleedContext value={bleed}>
      <Box
        data-attachment="preview"
        width="full"
        bleed={bleed ? ['x', 'top'] : undefined}
        radiusTop={bleed ? 'sm' : undefined}
        position="relative"
        overflow={bleed ? 'hidden' : undefined}
        style={{
          // A bleed sizes the box by its margins, so its basis spans the row plus both insets to take the whole line.
          flexBasis: bleed ? 'calc(100% + var(--inset-inline-start) + var(--inset-inline-end))' : undefined,
          ...style,
        }}
        {...props}
      />
    </PreviewBleedContext>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Attachment.Preview.Props`
namespace Preview {
  export type Props = Omit<Box.Props, 'bleed'> & {
    /** Reaches the top and both sides of the attachment, over its padding, and rounds the top corners. */
    bleed?: boolean;
  };
}

/** The picture of an `Attachment.Preview`: a `fill` image `Media`. It dims while the attachment is busy. */
function PreviewMedia({ ratio, ...props }: PreviewMedia.Props): React.JSX.Element {
  const { state } = React.useContext(StateContext);
  const isBled = React.useContext(PreviewBleedContext);
  const isBusy = state === 'uploading' || state === 'processing';
  return (
    <MediaBase
      data-attachment="preview-media"
      kind="image"
      size="fill"
      ratio={ratio}
      radius={isBled ? 'none' : 'adaptive'}
      opacity={isBusy ? 'dim' : undefined}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Attachment.PreviewMedia.Props`
namespace PreviewMedia {
  export type Props = MediaBase.Props;
}

/** A spinner centered over the preview while the attachment uploads or processes; it renders nothing otherwise. */
function PreviewSpinner({ style, ...props }: PreviewSpinner.Props): React.JSX.Element | null {
  const { state } = React.useContext(StateContext);
  if (state !== 'uploading' && state !== 'processing') return null;
  return (
    <Spinner
      data-attachment="preview-spinner"
      aria-label={state === 'uploading' ? 'Uploading' : 'Processing'}
      style={{ position: 'absolute', inset: 0, margin: 'auto', pointerEvents: 'none', ...style }}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Attachment.PreviewSpinner.Props`
namespace PreviewSpinner {
  export type Props = Spinner.Props;
}

/** A control over the preview's top end corner: a `Button` that a `Float` anchors. */
function PreviewAction({ style, ...props }: PreviewAction.Props): React.JSX.Element {
  const { state } = React.useContext(StateContext);
  const isBusy = state === 'uploading' || state === 'processing';
  // Above the trigger's cover, which sits at the raised step and later in the DOM.
  return (
    <Float
      data-attachment="preview-action"
      placement="top-end"
      inside
      offset="inset"
      z="chrome"
      // The control dims with the picture while the attachment is busy.
      render={
        <Button
          size="xs"
          shape="icon"
          style={{ opacity: isBusy ? 'var(--opacity-dim)' : undefined, ...style }}
          {...withDefaultVariant(props, 'ghost')}
        />
      }
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Attachment.PreviewAction.Props`
namespace PreviewAction {
  export type Props = Button.Props;
}

/** A wrapping row of attachments. */
function Group({ ...props }: Group.Props): React.JSX.Element {
  return <Stack data-attachment="group" orientation="horizontal" gap="sm" wrap align="start" width="full" {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Attachment.Group.Props`
namespace Group {
  export type Props = Stack.Props;
}

export {
  Action,
  Actions,
  Content,
  Description,
  Group,
  Media,
  Preview,
  PreviewAction,
  PreviewMedia,
  PreviewSpinner,
  Root,
  Title,
  Trigger,
};
export type { State };
