'use client';

import { Input as InputPrimitive } from '@base-ui/react/input';
import * as React from 'react';

import type { FieldWidth } from '../../lib/field-width';

type InputProps = Omit<React.ComponentProps<'input'>, 'width'> & {
  /** `hug` fits the content; a step of the box size scale fixes the width. Omitted, the input fills its parent. */
  width?: FieldWidth;
  /** Base UI controlled callback. The native `onChange` event is not enough for a controlled input. */
  onValueChange?: (value: string) => void;
  /** Replaces the rendered `<input>`; the function form receives the field state. */
  render?: InputPrimitive.Props['render'];
};

function Input({ className, type, width, onChange, ...props }: Input.Props): React.JSX.Element {
  const [hasFiles, setHasFiles] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    if (type === 'file') setHasFiles(event.currentTarget.files !== null && event.currentTarget.files.length > 0);
    onChange?.(event);
  };

  return (
    <InputPrimitive
      type={type}
      data-input="root"
      data-field-size="md"
      data-field-width={width}
      data-has-value={type === 'file' && hasFiles ? '' : undefined}
      data-field-control="root"
      data-tone="base"
      data-emphasis="field"
      className={className}
      onChange={handleChange}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Input.Props`
namespace Input {
  export type Props = InputProps;
}

export { Input };
