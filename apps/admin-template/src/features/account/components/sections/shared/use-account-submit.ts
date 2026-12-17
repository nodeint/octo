import { Toast } from '@workspace/ds/toast';
import * as React from 'react';
import { type FetcherWithComponents, useFetcher } from 'react-router';

import type { AccountActionResult } from '../../../model/account-action';

/** A fetcher for an account action that toasts each outcome no field can show, and reports success. */
export function useAccountSubmit(onSucceeded?: () => void): FetcherWithComponents<AccountActionResult> {
  const fetcher = useFetcher<AccountActionResult>();
  const toast = Toast.useToastManager();

  const announce = React.useEffectEvent((result: AccountActionResult) => {
    if (result.ok) {
      toast.add({ type: 'success', title: result.message });
      onSucceeded?.();
      return;
    }
    if (Object.keys(result.fieldErrors).length === 0) {
      toast.add({ type: 'error', title: result.message });
    }
  });

  React.useEffect(() => {
    if (fetcher.data !== undefined) {
      announce(fetcher.data);
    }
  }, [fetcher.data]);

  return fetcher;
}
