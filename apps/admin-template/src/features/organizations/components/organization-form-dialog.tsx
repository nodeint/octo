import { Button } from '@workspace/ds/button';
import { Dialog } from '@workspace/ds/dialog';
import { Field } from '@workspace/ds/field';
import { Input } from '@workspace/ds/input';
import { Spinner } from '@workspace/ds/spinner';
import * as React from 'react';

import { FormDialogFrame } from '../../../components/form-dialog-frame';
import type { Plan } from '../../plans/model/plan';
import { OptionSelect } from '../../users/shared/option-select';
import type { Organization } from '../model/organization';
import type { OrganizationErrors, OrganizationInput } from '../model/organization-rules';

type OrganizationFormDialogProps = Readonly<{
  /** The organization being edited, or `null` to create one. */
  organization: Organization | null
  /** The plans a new organization can start on. */
  plans: readonly Plan[]
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  errors: OrganizationErrors
  isSubmitting: boolean
  onSubmit: (values: OrganizationInput) => void
}>;

/** The create and edit form in a dialog. Its fields start over each time the dialog opens. */
export function OrganizationFormDialog(props: OrganizationFormDialogProps): React.JSX.Element {
  const { isOpen, onOpenChange, ...body } = props;
  return (
    <FormDialogFrame isOpen={isOpen} onOpenChange={onOpenChange}>
      <OrganizationFormBody {...body} />
    </FormDialogFrame>
  );
}

type TextFieldProps = Readonly<{
  id: string
  label: string
  value: string
  error: string | undefined
  placeholder: string
  onValueChange: (value: string) => void
  type?: 'email'
}>;

function TextField({ id, label, value, error, placeholder, onValueChange, type }: TextFieldProps): React.JSX.Element {
  return (
    <Field.Root invalid={error !== undefined}>
      <Field.Label htmlFor={id}>{label}</Field.Label>
      <Input id={id} type={type} value={value} onValueChange={onValueChange} placeholder={placeholder} autoComplete="off" />
      <Field.Error>{error}</Field.Error>
    </Field.Root>
  );
}

type FieldsProps = Readonly<{
  isEditing: boolean
  plans: readonly Plan[]
  errors: OrganizationErrors
  values: OrganizationInput
  onChange: (values: OrganizationInput) => void
}>;

function OrganizationFields({ isEditing, plans, errors, values, onChange }: FieldsProps): React.JSX.Element {
  const planOptions = plans.map((plan) => ({ label: plan.name, value: plan.id }));
  return (
    <Field.Group>
      <TextField
        id="organization-form-name"
        label="Name"
        value={values.name}
        error={errors.name}
        placeholder="Acme Labs"
        onValueChange={(name) => onChange({ ...values, name })}
      />
      <TextField
        id="organization-form-slug"
        label="Slug"
        value={values.slug}
        error={errors.slug}
        placeholder="acme-labs"
        onValueChange={(slug) => onChange({ ...values, slug })}
      />
      <TextField
        id="organization-form-owner"
        label="Owner email"
        type="email"
        value={values.ownerEmail}
        error={errors.ownerEmail}
        placeholder="owner@acme.test"
        onValueChange={(ownerEmail) => onChange({ ...values, ownerEmail })}
      />
      {isEditing
        ? null
        : (
            <Field.Root invalid={errors.planId !== undefined}>
              <Field.Label htmlFor="organization-form-plan">Starting plan</Field.Label>
              <OptionSelect
                id="organization-form-plan"
                options={planOptions}
                value={values.planId}
                onValueChange={(planId) => onChange({ ...values, planId })}
                width="full"
              />
              <Field.Description>The organization starts a trial on this plan.</Field.Description>
              <Field.Error>{errors.planId}</Field.Error>
            </Field.Root>
          )}
    </Field.Group>
  );
}

function OrganizationFormBody(props: Omit<OrganizationFormDialogProps, 'isOpen' | 'onOpenChange'>): React.JSX.Element {
  const { organization, plans, errors, isSubmitting, onSubmit } = props;
  const isEditing = organization !== null;
  const [values, setValues] = React.useState<OrganizationInput>(() => ({
    name: organization?.name ?? '',
    slug: organization?.slug ?? '',
    ownerEmail: organization?.ownerEmail ?? '',
    planId: plans.at(0)?.id ?? '',
  }));

  return (
    <>
      <Dialog.Header>
        <Dialog.HeaderContent>
          <Dialog.Title>{isEditing ? 'Edit organization' : 'New organization'}</Dialog.Title>
          <Dialog.Description>
            {isEditing ? 'Change how this organization is named and who owns it.' : 'Add a tenant and choose its plan.'}
          </Dialog.Description>
        </Dialog.HeaderContent>
      </Dialog.Header>
      <Dialog.Body>
        <OrganizationFields isEditing={isEditing} plans={plans} errors={errors} values={values} onChange={setValues} />
      </Dialog.Body>
      <Dialog.Footer>
        <Dialog.Close>Cancel</Dialog.Close>
        <Button disabled={isSubmitting} onClick={() => onSubmit(values)}>
          {isSubmitting ? <Spinner /> : null}
          {isEditing ? 'Save changes' : 'Create organization'}
        </Button>
      </Dialog.Footer>
    </>
  );
}
