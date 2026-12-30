import { Button } from '@workspace/ds/button';
import { ControlGroup } from '@workspace/ds/control-group';
import { Dialog } from '@workspace/ds/dialog';
import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { InputGroup } from '@workspace/ds/input-group';
import { Spinner } from '@workspace/ds/spinner';
import { Textarea } from '@workspace/ds/textarea';
import * as React from 'react';

import { FormDialogFrame } from '../../../components/form-dialog-frame';
import type { Plan } from '../model/plan';
import { toPriceText } from '../model/plan-money';
import type { PlanErrors, PlanInput } from '../model/plan-rules';

type PlanFormDialogProps = Readonly<{
  /** The plan being edited, or `null` to create one. */
  plan: Plan | null
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  errors: PlanErrors
  isSubmitting: boolean
  onSubmit: (values: PlanInput) => void
}>;

/** The create and edit form in a dialog. Its fields start over each time the dialog opens. */
export function PlanFormDialog(props: PlanFormDialogProps): React.JSX.Element {
  const { plan, isOpen, onOpenChange, errors, isSubmitting, onSubmit } = props;
  return (
    <FormDialogFrame isOpen={isOpen} onOpenChange={onOpenChange}>
      <PlanFormBody plan={plan} errors={errors} isSubmitting={isSubmitting} onSubmit={onSubmit} />
    </FormDialogFrame>
  );
}

type PlanFieldsProps = Readonly<{
  errors: PlanErrors
  values: PlanInput
  onChange: (values: PlanInput) => void
}>;

function PriceField(props: Readonly<{
  id: string
  label: string
  value: string
  error: string | undefined
  onValueChange: (value: string) => void
}>): React.JSX.Element {
  const { id, label, value, error, onValueChange } = props;
  return (
    <Field.Root invalid={error !== undefined}>
      <Field.Label htmlFor={id}>{label}</Field.Label>
      <InputGroup.Root>
        <ControlGroup.Text>$</ControlGroup.Text>
        <Input id={id} inputMode="decimal" value={value} onValueChange={onValueChange} placeholder="0.00" autoComplete="off" />
      </InputGroup.Root>
      <Field.Error>{error}</Field.Error>
    </Field.Root>
  );
}

function PlanFields({ errors, values, onChange }: PlanFieldsProps): React.JSX.Element {
  return (
    <Field.Group>
      <Field.Root invalid={errors.name !== undefined}>
        <Field.Label htmlFor="plan-form-name">Name</Field.Label>
        <Input
          id="plan-form-name"
          value={values.name}
          onValueChange={(name) => onChange({ ...values, name })}
          placeholder="Starter"
          autoComplete="off"
        />
        <Field.Error>{errors.name}</Field.Error>
      </Field.Root>
      <Field.Root invalid={errors.description !== undefined}>
        <Field.Label htmlFor="plan-form-description">Description</Field.Label>
        <Textarea
          id="plan-form-description"
          value={values.description}
          onChange={(event) => onChange({ ...values, description: event.target.value })}
          rows={2}
        />
        <Field.Error>{errors.description}</Field.Error>
      </Field.Root>
      <PriceField
        id="plan-form-monthly"
        label="Monthly price"
        value={values.monthlyPrice}
        error={errors.monthlyPrice}
        onValueChange={(monthlyPrice) => onChange({ ...values, monthlyPrice })}
      />
      <PriceField
        id="plan-form-yearly"
        label="Yearly price"
        value={values.yearlyPrice}
        error={errors.yearlyPrice}
        onValueChange={(yearlyPrice) => onChange({ ...values, yearlyPrice })}
      />
      <Field.Root invalid={errors.seatLimit !== undefined}>
        <Field.Label htmlFor="plan-form-seats">Seat limit</Field.Label>
        <Input
          id="plan-form-seats"
          inputMode="numeric"
          value={values.seatLimit}
          onValueChange={(seatLimit) => onChange({ ...values, seatLimit })}
          placeholder="Unlimited"
          autoComplete="off"
        />
        <Field.Description>Leave empty for unlimited seats.</Field.Description>
        <Field.Error>{errors.seatLimit}</Field.Error>
      </Field.Root>
      <Field.Root invalid={errors.features !== undefined}>
        <Field.Label htmlFor="plan-form-features">Features</Field.Label>
        <Textarea
          id="plan-form-features"
          value={values.features}
          onChange={(event) => onChange({ ...values, features: event.target.value })}
          rows={4}
        />
        <Field.Description>One feature per line.</Field.Description>
        <Field.Error>{errors.features}</Field.Error>
      </Field.Root>
    </Field.Group>
  );
}

function toFormValues(plan: Plan | null): PlanInput {
  return {
    name: plan?.name ?? '',
    description: plan?.description ?? '',
    monthlyPrice: plan === null ? '' : toPriceText(plan.monthlyPrice),
    yearlyPrice: plan === null ? '' : toPriceText(plan.yearlyPrice),
    seatLimit: plan?.seatLimit === null || plan === null ? '' : String(plan.seatLimit),
    features: plan?.features.join('\n') ?? '',
  };
}

function PlanFormBody({ plan, errors, isSubmitting, onSubmit }: Omit<PlanFormDialogProps, 'isOpen' | 'onOpenChange'>): React.JSX.Element {
  const isEditing = plan !== null;
  const [values, setValues] = React.useState<PlanInput>(() => toFormValues(plan));

  return (
    <>
      <Dialog.Header>
        <Dialog.HeaderContent>
          <Dialog.Title>{isEditing ? 'Edit plan' : 'New plan'}</Dialog.Title>
          <Dialog.Description>
            {isEditing ? 'Change what this plan costs and includes.' : 'Set the price and what the plan includes.'}
          </Dialog.Description>
        </Dialog.HeaderContent>
      </Dialog.Header>
      <Dialog.Body>
        <PlanFields errors={errors} values={values} onChange={setValues} />
      </Dialog.Body>
      <Dialog.Footer>
        <Dialog.Close>Cancel</Dialog.Close>
        <Button disabled={isSubmitting} onClick={() => onSubmit(values)}>
          {isSubmitting ? <Spinner /> : null}
          {isEditing ? 'Save changes' : 'Create plan'}
        </Button>
      </Dialog.Footer>
    </>
  );
}
