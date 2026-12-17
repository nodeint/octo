import type { FetcherWithComponents } from 'react-router';

import type { AccountActionResult } from '../../../model/account-action';
import { useAccountSubmit } from '../shared/use-account-submit';

export const PROFILE_ACTION_PATH = '/admin/account/profile';

/** A fetcher for the profile action that toasts each outcome no field can show, and reports success. */
export function useProfileSubmit(onSucceeded?: () => void): FetcherWithComponents<AccountActionResult> {
  return useAccountSubmit(onSucceeded);
}
