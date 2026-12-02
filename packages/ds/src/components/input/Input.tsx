'use client';

import { Input as InputPrimitive } from '@base-ui/react/input';
import * as React from 'react';

import { cn } from '../../lib/utils';

type InputProps = React.ComponentProps<'input'> & {
  /** Base UI controlled callback. The native `onChange` event is not enough for a controlled input. */
  onValueChange?: (value: string) => void;
};

function Input({ className, type, onChange, ...props }: InputProps): React.JSX.Element {
  const [hasFiles, setHasFiles] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    if (type === 'file') setHasFiles(event.currentTarget.files !== null && event.currentTarget.files.length > 0);
    onChange?.(event);
  };

  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      data-field-size="md"
      data-has-value={type === 'file' && hasFiles ? '' : undefined}
      className={cn('field-control', 'input', className)}
      onChange={handleChange}
      {...props}
    />
  );
}

export { Input };
export type { InputProps };
