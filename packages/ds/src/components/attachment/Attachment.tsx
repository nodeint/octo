import * as React from 'react';

import { cn } from '../../lib/utils';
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
import type { MediaProps } from '../media/Media';
import { Stack, type StackProps } from '../stack/Stack';
import { Text } from '../text/Text';
import { TextButton } from '../text-button/TextButton';

type AttachmentState = 'idle' | 'uploading' | 'processing' | 'error' | 'done';
type AttachmentOrientation = 'horizontal' | 'vertical';

type AttachmentContextValue = { state: AttachmentState, orientation: AttachmentOrientation };

/** The state of the enclosing `Attachment`; its parts read their color, shimmer and place from it. */
const AttachmentContext = React.createContext<AttachmentContextValue>({ state: 'done', orientation: 'horizontal' });

type AttachmentProps = ItemProps & {
  /**
   * `idle` draws a dashed border, `uploading` and `processing` shimmer the title, and `error` takes the
   * destructive tone. Defaults to `done`.
   */
  state?: AttachmentState;
  /** `vertical` stacks the media over the content. Defaults to `horizontal`. */
  orientation?: AttachmentOrientation;
};

/**
 * A file chip: an `Item` painted by its `state`. It carries no stylesheet.
 * Compose it from `ItemMedia` (or `AttachmentMedia`), `AttachmentContent`, `AttachmentTitle`,
 * `AttachmentDescription`, `AttachmentActions` and `AttachmentTrigger`.
 */
function Attachment({ state = 'done', orientation = 'horizontal', ...props }: AttachmentProps): React.JSX.Element {
  const context = React.useMemo(() => ({ state, orientation }), [state, orientation]);
  const isError = state === 'error';
  // `Item` is a horizontal row; a vertical one overrides its axis and alignment.
  const layout: StackProps = orientation === 'vertical'
    ? { orientation: 'vertical', align: undefined, wrap: false }
    : {};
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
        data-orientation={orientation}
        {...layout}
        {...props}
      />
    </AttachmentContext.Provider>
  );
}

/** The file's mark. An image dims while it uploads or processes; a vertical attachment's media fills the width. */
function AttachmentMedia({ style, kind, ...props }: MediaProps): React.JSX.Element {
  const { state } = React.useContext(AttachmentContext);
  const isBusy = state === 'uploading' || state === 'processing';
  return (
    <ItemMedia
      kind={kind}
      variant={state === 'error' ? 'destructive' : undefined}
      data-slot="attachment-media"
      style={{ opacity: kind === 'image' && isBusy ? 'var(--opacity-dim)' : undefined, ...style }}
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

/** Controls beside the file. In a vertical attachment they float over the media's top corner. */
function AttachmentActions({ style, ...props }: StackProps): React.JSX.Element {
  const { orientation } = React.useContext(AttachmentContext);
  const floating: React.CSSProperties | undefined = orientation === 'vertical'
    ? { position: 'absolute', insetBlockStart: 'var(--inset)', insetInlineEnd: 'var(--inset)' }
    : undefined;
  return <ItemActions data-slot="attachment-actions" style={{ ...floating, ...style }} {...props} />;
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
  AttachmentTitle,
  AttachmentTrigger,
};
export type { AttachmentOrientation, AttachmentProps, AttachmentState };
