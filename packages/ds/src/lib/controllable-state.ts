'use client';

import * as React from 'react';

/**
 * A value the parent controls when it passes one, and the component keeps itself otherwise. `Next` is what the
 * component sets and reports, when that is narrower than what the parent may pass.
 */
function useControllableState<Value, Next extends Value = Value>(
  controlled: Value | undefined,
  defaultValue: Value,
  onChange: ((value: Next) => void) | undefined
): readonly [Value, (value: Next) => void] {
  const [internal, setInternal] = React.useState(defaultValue);
  const isControlled = controlled !== undefined;
  const set = React.useCallback((next: Next) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  }, [isControlled, onChange]);
  return [isControlled ? controlled : internal, set];
}

export { useControllableState };
