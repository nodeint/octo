import * as React from 'react';

import type { FieldWidth } from '../../lib/field-width';
import { cn } from '../../lib/utils';

type TextareaProps = React.ComponentProps<'textarea'> & {
  /** `hug` fits the content; a step of the box size scale fixes the width. Omitted, the textarea fills its parent. */
  width?: FieldWidth;
};

function Textarea({ className, width, ...props }: TextareaProps): React.JSX.Element {
  return (
    <textarea
      data-slot="textarea"
      data-field-size="md"
      data-field-width={width}
      data-field-control="root"
      className={cn('textarea', className)}
      {...props}
    />
  );
}

export { Textarea };
export type { TextareaProps };
