'use client';

import { Input as InputPrimitive } from '@base-ui/react/input';
import * as React from 'react';

import type { FieldWidth } from '../../lib/field-width';
import { Control } from '../control';

type InputProps = Omit<React.ComponentProps<'input'>, 'size' | 'width'> & {
  /** The size of the field, a step of the control scale. Default `md`. */
  size?: Control.Size;
  /** `hug` fits the content; a step of the box size scale fixes the width. Omitted, the input fills its parent. */
  width?: FieldWidth;
  /** Base UI controlled callback. The native `onChange` event is not enough for a controlled input. */
  onValueChange?: (value: string) => void;
  /** Replaces the rendered `<input>`; the function form receives the field state. */
  render?: InputPrimitive.Props['render'];
};

function Input({ className, type, width, size = 'md', render, onChange, ...props }: Input.Props): React.JSX.Element {
  const [hasFiles, setHasFiles] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    if (type === 'file') setHasFiles(event.currentTarget.files !== null && event.currentTarget.files.length > 0);
    onChange?.(event);
  };

  return (
    <Control.Field<typeof InputPrimitive>
      render={<InputPrimitive render={render} />}
      data-input="root"
      size={size}
      width={width}
      data-has-value={type === 'file' && hasFiles ? '' : undefined}
      className={className}
      type={type}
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
