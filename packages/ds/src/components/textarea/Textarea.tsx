import * as React from 'react';

import type { FieldWidth } from '../../lib/field-width';

type TextareaProps = React.ComponentProps<'textarea'> & {
  /** `hug` fits the content; a step of the box size scale fixes the width. Omitted, the textarea fills its parent. */
  width?: FieldWidth;
};

function Textarea({ className, width, ...props }: Textarea.Props): React.JSX.Element {
  return (
    <textarea
      data-textarea="root"
      data-field-size="md"
      data-field-width={width}
      data-field-control="root"
      data-tone="base"
      data-emphasis="field"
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
