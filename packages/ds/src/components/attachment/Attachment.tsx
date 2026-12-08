import * as React from 'react';

import { cn } from '../../lib/utils';
import { Box, type BoxProps } from '../box/Box';
import { Button } from '../button/Button';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
  type ItemProps,
  ItemTitle,
  ItemTrigger,
} from '../item/Item';
import { Media, type MediaProps, type MediaRatio } from '../media/Media';
import { Spinner } from '../spinner/Spinner';
import { Stack, type StackProps } from '../stack/Stack';
import { Text } from '../text/Text';
import { TextButton } from '../text-button/TextButton';

type AttachmentState = 'idle' | 'uploading' | 'processing' | 'error' | 'done';
type AttachmentContextValue = { state: AttachmentState };

/** The state of the enclosing `Attachment`; its parts read their color, shimmer and place from it. */
const AttachmentContext = React.createContext<AttachmentContextValue>({ state: 'done' });

type AttachmentProps = ItemProps & {
  /**
   * `idle` draws a dashed border, `uploading` and `processing` shimmer the title, and `error` takes the
   * destructive tone. Defaults to `done`.
   */
  state?: AttachmentState;
};

/**
 * A file chip: an `Item` painted by its `state`. It carries no stylesheet.
 * Compose it from `ItemMedia` (or `AttachmentMedia`), `AttachmentContent`, `AttachmentTitle`,
 * `AttachmentDescription`, `AttachmentActions` and `AttachmentTrigger`.
 * Put an `AttachmentPreview` first to show a picture over the row.
 */
function Attachment({ state = 'done', ...props }: AttachmentProps): React.JSX.Element {
  const context = React.useMemo(() => ({ state }), [state]);
  const isError = state === 'error';
  return (
    <AttachmentContext.Provider value={context}>
      <Item
        size="sm"
        width="md"
        tone={isError ? 'destructive' : 'base'}
        emphasis="surface"
        borderType={state === 'idle' ? 'dashed' : 'solid'}
        data-slot="attachment"
        data-state={state}
        {...props}
      />
    </AttachmentContext.Provider>
  );
}

/** The file's mark. An image dims while it uploads or processes. */
function AttachmentMedia({ kind, ...props }: MediaProps): React.JSX.Element {
  const { state } = React.useContext(AttachmentContext);
  const isBusy = state === 'uploading' || state === 'processing';
  return (
    <ItemMedia
      kind={kind}
      variant={state === 'error' ? 'destructive' : undefined}
      data-slot="attachment-media"
      opacity={kind === 'image' && isBusy ? 'dim' : undefined}
      {...props}
    />
  );
}

function AttachmentContent({ ...props }: StackProps): React.JSX.Element {
  return <ItemContent data-slot="attachment-content" {...props} />;
}

function AttachmentTitle({ className, ...props }: StackProps): React.JSX.Element {
  const { state } = React.useContext(AttachmentContext);
  const isBusy = state === 'uploading' || state === 'processing';
  return <ItemTitle className={cn(isBusy && 'shimmer', className)} data-slot="attachment-title" {...props} />;
}

function AttachmentDescription({ ...props }: React.ComponentProps<'p'>): React.JSX.Element {
  const { state } = React.useContext(AttachmentContext);
  return (
    <Text<'p'>
      render={<p />}
      variant="description"
      tone={state === 'error' ? 'destructive' : undefined}
      overflow="clamp-3"
      data-slot="attachment-description"
      {...props}
    />
  );
}

/** Controls beside the file. */
function AttachmentActions({ ...props }: StackProps): React.JSX.Element {
  return <ItemActions data-slot="attachment-actions" {...props} />;
}

function AttachmentAction({ ...props }: React.ComponentProps<typeof TextButton>): React.JSX.Element {
  return <TextButton size="sm" data-slot="attachment-action" variant="muted" {...props} />;
}

/**
 * The attachment's primary action, as `ItemTrigger`: put it in `AttachmentTitle`, around the file name.
 * It covers the whole attachment, and the controls in `AttachmentActions` act on their own above it.
 */
function AttachmentTrigger({ ...props }: React.ComponentProps<typeof ItemTrigger>): React.JSX.Element {
  return <ItemTrigger data-slot="attachment-trigger" {...props} />;
}

type AttachmentPreviewProps = Omit<BoxProps, 'bleed'> & {
  /** Reaches the top and both sides of the attachment, over its padding, and rounds the top corners. */
  bleed?: boolean;
  /** Width to height of the picture. Defaults to `1:1`. */
  ratio?: MediaRatio;
};

/**
 * A picture over the row. It renders the `Media` itself: pass the `img` as its child.
 * Put it first in the `Attachment`: it takes the full width, so the media, content and actions wrap below it.
 * It supports the start only. Put an `AttachmentPreviewAction` in it for a control on the picture.
 * While the attachment uploads or processes, the picture dims and a spinner shows over it.
 */
function AttachmentPreview({
  bleed = false,
  ratio,
  style,
  children,
  ...props
}: AttachmentPreviewProps): React.JSX.Element {
  const { state } = React.useContext(AttachmentContext);
  const isBusy = state === 'uploading' || state === 'processing';
  return (
    <Box
      width="full"
      bleed={bleed ? ['x', 'top'] : undefined}
      radiusTop={bleed ? 'sm' : undefined}
      style={{
        position: 'relative',
        overflow: bleed ? 'hidden' : undefined,
        // A bleed sizes the box by its margins, so its basis spans the row plus both insets to take the whole line.
        flexBasis: bleed ? 'calc(100% + var(--inset) * 2)' : undefined,
        ...style,
      }}
      data-slot="attachment-preview"
      {...props}
    >
      <Media
        kind="image"
        size="fill"
        ratio={ratio}
        radius={bleed ? 'none' : 'adaptive'}
        opacity={isBusy ? 'dim' : undefined}
      >
        {children}
      </Media>
      {isBusy && (
        <Stack
          align="center"
          gap="0"
          style={{ position: 'absolute', inset: 0, justifyContent: 'center', pointerEvents: 'none' }}
          data-slot="attachment-preview-spinner"
        >
          <Spinner aria-label={state === 'uploading' ? 'Uploading' : 'Processing'} />
        </Stack>
      )}
    </Box>
  );
}

/** A control over the preview's top end corner. */
function AttachmentPreviewAction({ style, ...props }: React.ComponentProps<typeof Button>): React.JSX.Element {
  return (
    <Button
      size="xs"
      shape="icon"
      variant="plain"
      style={{
        position: 'absolute',
        insetBlockStart: 'var(--inset)',
        insetInlineEnd: 'var(--inset)',
        // Above the trigger's cover, which sits at the raised step and later in the DOM.
        zIndex: 'var(--z-chrome)',
        ...style,
      }}
      data-slot="attachment-preview-action"
      {...props}
    />
  );
}

/** A wrapping row of attachments. */
function AttachmentGroup({ ...props }: StackProps): React.JSX.Element {
  return <Stack orientation="horizontal" gap="sm" wrap align="start" width="full" data-slot="attachment-group" {...props} />;
}

export {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentPreview,
  AttachmentPreviewAction,
  AttachmentTitle,
  AttachmentTrigger,
};
export type { AttachmentPreviewProps, AttachmentProps, AttachmentState };
