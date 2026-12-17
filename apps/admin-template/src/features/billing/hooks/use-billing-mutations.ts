import * as React from 'react';

import { type ActionFetcher, type ActionFetcherOptions, useActionFetcher } from '../../../lib/use-action-fetcher';
import type { BillingField, BillingIntent } from '../model/billing-action';
import type { BillingInterval } from '../model/subscription';

export type BillingMutations = ActionFetcher<BillingField> & Readonly<{
  changePlan: (subscriptionId: string, planId: string, interval: BillingInterval) => void
  cancel: (subscriptionId: string) => void
}>;

/** Sends changes to the route action and reports each outcome as a toast, or as errors on the open form. */
export function useBillingMutations(options: ActionFetcherOptions): BillingMutations {
  const fetcher = useActionFetcher<BillingIntent, BillingField>(options);
  const { submit } = fetcher;

  const changePlan = React.useCallback((id: string, planId: string, interval: BillingInterval) => {
    submit({ intent: 'change-plan', id, planId, interval });
  }, [submit]);

  const cancel = React.useCallback((id: string) => submit({ intent: 'cancel', id }), [submit]);

  return { ...fetcher, changePlan, cancel };
}
