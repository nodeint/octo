import { Button } from '@workspace/ds/button';
import { Dialog } from '@workspace/ds/dialog';
import { Field } from '@workspace/ds/field';
import { Spinner } from '@workspace/ds/spinner';
import * as React from 'react';

import { FormDialogFrame } from '../../../components/form-dialog-frame';
import type { Plan } from '../../plans/model/plan';
import { formatMoney } from '../../plans/model/plan-money';
import { OptionSelect, type SelectOption } from '../../users/shared/option-select';
import type { SubscriptionTarget } from '../hooks/use-subscription-dialogs';
import type { BillingField } from '../model/billing-action';
import { BILLING_INTERVAL_LABELS, type BillingInterval, type Subscription } from '../model/subscription';

const INTERVAL_OPTIONS: readonly SelectOption<BillingInterval>[] = [
  { label: BILLING_INTERVAL_LABELS.month, value: 'month' },
  { label: BILLING_INTERVAL_LABELS.year, value: 'year' },
];

type ChangePlanDialogProps = Readonly<{
  subscription: SubscriptionTarget | null
  /** The plans that can be chosen; an archived plan is not among them (D8). */
  plans: readonly Plan[]
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  errors: Readonly<Partial<Record<BillingField, string>>>
  isSubmitting: boolean
  onSubmit: (values: Pick<Subscription, 'planId' | 'interval'>) => void
}>;

/** Moves a subscription to another plan or interval. Its fields start over each time the dialog opens. */
export function ChangePlanDialog(props: ChangePlanDialogProps): React.JSX.Element {
  const { isOpen, onOpenChange, ...body } = props;
  return (
    <FormDialogFrame isOpen={isOpen} onOpenChange={onOpenChange}>
      <ChangePlanBody {...body} />
    </FormDialogFrame>
  );
}

type Values = Pick<Subscription, 'planId' | 'interval'>;

/** The subscription's own plan when it can still be chosen, otherwise the first plan that can. */
function startValues(subscription: SubscriptionTarget | null, plans: readonly Plan[]): Values {
  const current = plans.find((plan) => plan.id === subscription?.planId);
  return { planId: current?.id ?? plans.at(0)?.id ?? '', interval: subscription?.interval ?? 'month' };
}

function ChangePlanBody(props: Omit<ChangePlanDialogProps, 'isOpen' | 'onOpenChange'>): React.JSX.Element {
  const { subscription, plans, errors, isSubmitting, onSubmit } = props;
  const [values, setValues] = React.useState(() => startValues(subscription, plans));
  const planOptions = plans.map((plan) => ({
    label: `${plan.name} (${formatMoney(plan.monthlyPrice)}/mo)`,
    value: plan.id,
  }));

  return (
    <>
      <Dialog.Header>
        <Dialog.HeaderContent>
          <Dialog.Title>Change plan</Dialog.Title>
          <Dialog.Description>
            {`Choose the plan and billing interval of ${subscription?.orgName ?? 'this organization'}.`}
          </Dialog.Description>
        </Dialog.HeaderContent>
      </Dialog.Header>
      <Dialog.Body>
        <Field.Group>
          <Field.Root invalid={errors.planId !== undefined}>
            <Field.Label htmlFor="change-plan-plan">Plan</Field.Label>
            <OptionSelect
              id="change-plan-plan"
              options={planOptions}
              value={values.planId}
              width="full"
              onValueChange={(planId) => setValues({ ...values, planId })}
            />
            <Field.Error>{errors.planId}</Field.Error>
          </Field.Root>
          <Field.Root invalid={errors.interval !== undefined}>
            <Field.Label htmlFor="change-plan-interval">Billing interval</Field.Label>
            <OptionSelect
              id="change-plan-interval"
              options={INTERVAL_OPTIONS}
              value={values.interval}
              width="full"
              onValueChange={(interval) => setValues({ ...values, interval })}
            />
            <Field.Error>{errors.interval}</Field.Error>
          </Field.Root>
        </Field.Group>
      </Dialog.Body>
      <Dialog.Footer>
        <Dialog.Close>Cancel</Dialog.Close>
        <Button disabled={isSubmitting} onClick={() => onSubmit(values)}>
          {isSubmitting ? <Spinner /> : null}
          Change plan
        </Button>
      </Dialog.Footer>
    </>
  );
}
