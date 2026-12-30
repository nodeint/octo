import * as React from 'react';

import type { FieldWidth } from '../../lib/field-width';
import { Control } from '../control';

type TextareaProps = React.ComponentProps<'textarea'> & {
  /** The size of the field, a step of the control scale. Default `md`. */
  size?: Control.Size;
  /** `hug` fits the content; a step of the box size scale fixes the width. Omitted, the textarea fills its parent. */
  width?: FieldWidth;
};

function Textarea({ className, width, size = 'md', ...props }: Textarea.Props): React.JSX.Element {
  return (
    <Control.Field<'textarea'>
      render={<textarea />}
      data-textarea="root"
      size={size}
      width={width}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Textarea.Props`
namespace Textarea {
  export type Props = TextareaProps;
}

export { Textarea };
