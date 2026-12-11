'use client';

import { useTimeout } from '@base-ui/utils/useTimeout';
import * as React from 'react';

const COPIED_FEEDBACK_MS = 2000;

type CopyValueOptions = {
  readonly onValueCopied?: () => void;
  readonly onCopyError?: (error: unknown) => void;
};

type CopyValue = {
  /** True for a short while after a successful copy. */
  readonly isCopied: boolean;
  /** Writes the value to the clipboard; an empty value is ignored. */
  readonly copyValue: (value: string | undefined) => Promise<void>;
};

export function useCopyValue({ onValueCopied, onCopyError }: CopyValueOptions): CopyValue {
  const [isCopied, setCopied] = React.useState(false);
  const feedbackTimeout = useTimeout();

  const copyValue = async (value: string | undefined): Promise<void> => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
    } catch (error) {
      if (!onCopyError) throw error;
      onCopyError(error);
      return;
    }

    setCopied(true);
    feedbackTimeout.start(COPIED_FEEDBACK_MS, () => setCopied(false));
    onValueCopied?.();
  };

  return { isCopied, copyValue };
}
