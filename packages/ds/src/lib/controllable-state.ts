'use client';

import * as React from 'react';

/** A value the parent controls when it passes one, and the component keeps itself otherwise. */
function useControllableState<Value>(
  controlled: Value | undefined,
  defaultValue: Value,
  onChange: ((value: Value) => void) | undefined
): readonly [Value, (value: Value) => void] {
  const [internal, setInternal] = React.useState(defaultValue);
  const isControlled = controlled !== undefined;
  const set = React.useCallback((next: Value) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  }, [isControlled, onChange]);
  return [isControlled ? controlled : internal, set];
}

export { useControllableState };
