import * as React from 'react';

import type { FormFields } from '../../../lib/form-data';
import { type FormTarget, useFormTarget } from '../../../lib/use-form-target';
import type { Subscription } from '../model/subscription';
import { type BillingMutations, useBillingMutations } from './use-billing-mutations';

/** A subscription and the name of the organization it belongs to, which the dialogs name. */
export type SubscriptionTarget = Subscription & Readonly<{ orgName: string }>;

export type SubscriptionDialogs = Readonly<{
  mutations: BillingMutations
  changeForm: FormTarget<SubscriptionTarget>
  cancelForm: FormTarget<SubscriptionTarget>
  startChange: (subscription: SubscriptionTarget) => void
  startCancel: (subscription: SubscriptionTarget) => void
  submitChange: (values: Pick<Subscription, 'planId' | 'interval'>) => void
  confirmCancel: () => void
}>;

/**
 * Which change-plan or cancel dialog is open, and the submissions that follow. `/admin/billing` and the Billing tab of
 * an organization both use it, so each change takes one path (AC6). `baseFields` go with every submission.
 */
export function useSubscriptionDialogs(baseFields?: FormFields): SubscriptionDialogs {
  const changeForm = useFormTarget<SubscriptionTarget>();
  const cancelForm = useFormTarget<SubscriptionTarget>();
  const { close: closeChange, open: openChange } = changeForm;
  const { close: closeCancel, open: openCancel } = cancelForm;
  const onSucceeded = React.useCallback(() => {
    closeChange();
    closeCancel();
  }, [closeChange, closeCancel]);
  const mutations = useBillingMutations({ onSucceeded, baseFields });
  const { isSubmitting, setFormErrors, changePlan, cancel } = mutations;

  // One change at a time: a result closes whichever dialog is open when it arrives, so it must not outlive its own.
  const startChange = React.useCallback((subscription: SubscriptionTarget) => {
    if (!isSubmitting) {
      setFormErrors({});
      openChange(subscription);
    }
  }, [isSubmitting, setFormErrors, openChange]);

  const startCancel = React.useCallback((subscription: SubscriptionTarget) => {
    if (!isSubmitting) {
      openCancel(subscription);
    }
  }, [isSubmitting, openCancel]);

  const {target} = changeForm;
  const submitChange = (values: Pick<Subscription, 'planId' | 'interval'>): void => {
    if (target !== null) {
      changePlan(target.id, values.planId, values.interval);
    }
  };

  const cancelTarget = cancelForm.target;
  const confirmCancel = (): void => {
    if (cancelTarget !== null) {
      cancel(cancelTarget.id);
    }
  };

  return { mutations, changeForm, cancelForm, startChange, startCancel, submitChange, confirmCancel };
}
