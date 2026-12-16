import { Toast } from '@workspace/ds/toast';
import * as React from 'react';
import { type FetcherWithComponents, useFetcher } from 'react-router';

import type { ProfileActionResult } from '../../../model/profile';

export const PROFILE_ACTION_PATH = '/admin/account/profile';

/** A fetcher for the profile action that toasts each outcome no field can show, and reports success. */
export function useProfileSubmit(onSucceeded?: () => void): FetcherWithComponents<ProfileActionResult> {
  const fetcher = useFetcher<ProfileActionResult>();
  const toast = Toast.useToastManager();

  const announce = React.useEffectEvent((result: ProfileActionResult) => {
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
