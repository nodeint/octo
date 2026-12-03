import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { Button } from '@workspace/ds/button';
import * as React from 'react';

import { cn } from '../../../lib/utils';

type AttachmentState = 'idle' | 'uploading' | 'processing' | 'error' | 'done'
type AttachmentSize = 'lg' | 'md' | 'sm' | 'xs'

type AttachmentOrientation = 'horizontal' | 'vertical'

type AttachmentProps = useRender.ComponentProps<'div'> & {
  state?: AttachmentState
  size?: AttachmentSize
  orientation?: AttachmentOrientation
}

function Attachment({
  className,
  state = 'done',
  size = 'md',
  orientation = 'horizontal',
  render,
  ...props
}: AttachmentProps): React.JSX.Element {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn('list-item list-item-focus-within list-item-hover-child attachment', className),
        'data-media-size': size,
        'data-list-item-size': size,
      } as React.ComponentProps<'div'>,
      props
    ),
    render,
    state: {
      slot: 'attachment',
      state,
      size,
      orientation,
      'list-item-invalid': state === 'error',
    },
  });
}

function createPart(
  tag: 'div' | 'span',
  slot: string,
  recipe: string,
): (props: useRender.ComponentProps<'div'>) => React.JSX.Element {
  return function AttachmentPart({ className, render, ...props }) {
    return useRender({
      defaultTagName: tag,
      props: mergeProps<'div'>({ className: cn(recipe, slot, className) }, props),
      render,
      state: { slot, 'list-item-type': recipe === 'list-item-content' ? 'compact' : undefined },
    });
  };
}

const AttachmentContent = createPart('div', 'attachment-content', 'list-item-content');
const AttachmentTitle = createPart('span', 'attachment-title', 'list-item-title list-item-title-text');
const AttachmentDescription = createPart('span', 'attachment-description', 'list-item-description');
const AttachmentActions = createPart('div', 'attachment-actions', 'list-item-actions');

function AttachmentAction({
  className,
  size = 'xs',
  shape = 'icon',
  ...props
}: React.ComponentProps<typeof Button>): React.JSX.Element {
  return (
    <Button
      data-slot="attachment-action"
      size={size}
      shape={shape}
      className={cn(className)}
      {...(props.tone === undefined ? { variant: 'subtle', ...props } : props)}
    />
  );
}

function resolveTriggerType(
  render: unknown,
  type: React.ComponentProps<'button'>['type'],
): React.ComponentProps<'button'>['type'] {
  if (render || type !== undefined) {
    return type;
  }
  return 'button';
}

function AttachmentTrigger({
  className,
  render,
  type,
  ...props
}: useRender.ComponentProps<'button'>): React.JSX.Element {
  return useRender({
    defaultTagName: 'button',
    props: mergeProps<'button'>(
      {
        type: resolveTriggerType(render, type),
        className: cn('list-item-trigger list-item-trigger-cover attachment-trigger', className),
      },
      props
    ),
    render,
    state: {
      slot: 'attachment-trigger',
    },
  });
}

function AttachmentGroup({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.JSX.Element {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>({ className: cn('list attachment-group', className) }, props),
    render,
    state: { slot: 'attachment-group', orientation: 'horizontal' },
  });
}

export {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentTitle,
  AttachmentTrigger,
};
export type {
  AttachmentOrientation,
  AttachmentProps,
  AttachmentSize,
  AttachmentState,
};
