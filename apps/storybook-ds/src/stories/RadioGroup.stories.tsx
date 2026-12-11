// Deviation from the shadcn page: the RTL example uses a `dir="rtl"` wrapper instead of the shadcn translation helper.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '@workspace/ds/field';
import { Label } from '@workspace/ds/label';
import { RadioGroup } from '@workspace/ds/radio-group';

import { RadioControl } from '../support/choice';

const DENSITIES = [
  { value: 'default', label: 'Default', description: 'Standard spacing for most use cases.' },
  { value: 'comfortable', label: 'Comfortable', description: 'More space between elements.' },
  { value: 'compact', label: 'Compact', description: 'Minimal spacing for dense layouts.' },
] as const;

const PLANS = [
  { value: 'plus', title: 'Plus', description: 'For individuals and small teams.' },
  { value: 'pro', title: 'Pro', description: 'For growing businesses.' },
  { value: 'enterprise', title: 'Enterprise', description: 'For large teams and enterprises.' },
] as const;

const BILLING = [
  { value: 'monthly', label: 'Monthly ($9.99/month)' },
  { value: 'yearly', label: 'Yearly ($99.99/year)' },
  { value: 'lifetime', label: 'Lifetime ($299.99)' },
] as const;

const NOTIFICATIONS = [
  { value: 'email', label: 'Email only' },
  { value: 'sms', label: 'SMS only' },
  { value: 'both', label: 'Both Email & SMS' },
] as const;

const RTL_DENSITIES = [
  { value: 'default', label: 'افتراضي', description: 'تباعد قياسي لمعظم حالات الاستخدام.' },
  { value: 'comfortable', label: 'مريح', description: 'مساحة أكبر بين العناصر.' },
  { value: 'compact', label: 'مضغوط', description: 'تباعد أدنى للتخطيطات الكثيفة.' },
] as const;

const meta = {
  title: 'Components/RadioGroup',
  component: RadioGroup.Root,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    readOnly: { control: 'boolean' },
  },
  parameters: { storyWidth: 'md' },
} satisfies Meta<typeof RadioGroup.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { defaultValue: 'option-one' },
  render: (args) => (
    <RadioGroup.Root {...args}>
      <Field.Root orientation="horizontal">
        <RadioControl value="option-one" id="radio-demo-1" />
        <Label htmlFor="radio-demo-1">Option One</Label>
      </Field.Root>
      <Field.Root orientation="horizontal">
        <RadioControl value="option-two" id="radio-demo-2" />
        <Label htmlFor="radio-demo-2">Option Two</Label>
      </Field.Root>
    </RadioGroup.Root>
  ),
};

export const Description: Story = {
  render: () => (
    <RadioGroup.Root defaultValue="comfortable">
      {DENSITIES.map((item) => (
        <Field.Root key={item.value} orientation="horizontal">
          <RadioControl value={item.value} id={`radio-desc-${item.value}`} />
          <Field.Header>
            <Field.Label htmlFor={`radio-desc-${item.value}`}>{item.label}</Field.Label>
            <Field.Description>{item.description}</Field.Description>
          </Field.Header>
        </Field.Root>
      ))}
    </RadioGroup.Root>
  ),
};

export const ChoiceCard: Story = {
  render: () => (
    <RadioGroup.Root defaultValue="plus">
      {PLANS.map((plan) => (
        <Field.ChoiceCard key={plan.value} htmlFor={`radio-plan-${plan.value}`}>
          <Field.Root orientation="horizontal">
            <Field.Header>
              <Field.Title>{plan.title}</Field.Title>
              <Field.Description>{plan.description}</Field.Description>
            </Field.Header>
            <RadioControl value={plan.value} id={`radio-plan-${plan.value}`} />
          </Field.Root>
        </Field.ChoiceCard>
      ))}
    </RadioGroup.Root>
  ),
};

export const Fieldset: Story = {
  render: () => (
    <Field.Set>
      <Field.SetHeader>
        <Field.SetTitle variant="label">Subscription Plan</Field.SetTitle>
        <Field.SetDescription>Yearly and lifetime plans offer significant savings.</Field.SetDescription>
      </Field.SetHeader>
      <RadioGroup.Root defaultValue="monthly">
        {BILLING.map((item) => (
          <Field.Root key={item.value} orientation="horizontal">
            <RadioControl value={item.value} id={`radio-plan-billing-${item.value}`} />
            <Field.Label htmlFor={`radio-plan-billing-${item.value}`}>{item.label}</Field.Label>
          </Field.Root>
        ))}
      </RadioGroup.Root>
    </Field.Set>
  ),
};

export const Disabled: Story = {
  render: () => (
    <RadioGroup.Root defaultValue="option2">
      <Field.Root orientation="horizontal" data-disabled>
        <RadioControl value="option1" id="radio-disabled-1" disabled />
        <Field.Label htmlFor="radio-disabled-1">Disabled</Field.Label>
      </Field.Root>
      <Field.Root orientation="horizontal">
        <RadioControl value="option2" id="radio-disabled-2" />
        <Field.Label htmlFor="radio-disabled-2">Option 2</Field.Label>
      </Field.Root>
      <Field.Root orientation="horizontal">
        <RadioControl value="option3" id="radio-disabled-3" />
        <Field.Label htmlFor="radio-disabled-3">Option 3</Field.Label>
      </Field.Root>
    </RadioGroup.Root>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Set>
      <Field.SetHeader>
        <Field.SetTitle variant="label">Notification Preferences</Field.SetTitle>
        <Field.SetDescription>Choose how you want to receive notifications.</Field.SetDescription>
      </Field.SetHeader>
      <RadioGroup.Root defaultValue="email">
        {NOTIFICATIONS.map((item) => (
          <Field.Root key={item.value} orientation="horizontal" data-invalid>
            <RadioControl value={item.value} id={`radio-invalid-${item.value}`} aria-invalid />
            <Field.Label htmlFor={`radio-invalid-${item.value}`}>{item.label}</Field.Label>
          </Field.Root>
        ))}
      </RadioGroup.Root>
    </Field.Set>
  ),
};

export const Rtl: Story = {
  render: () => (
    <RadioGroup.Root defaultValue="comfortable" dir="rtl">
      {RTL_DENSITIES.map((item) => (
        <Field.Root key={item.value} orientation="horizontal">
          <RadioControl value={item.value} id={`radio-rtl-${item.value}`} dir="rtl" />
          <Field.Header>
            <Field.Label htmlFor={`radio-rtl-${item.value}`} dir="rtl">
              {item.label}
            </Field.Label>
            <Field.Description dir="rtl">{item.description}</Field.Description>
          </Field.Header>
        </Field.Root>
      ))}
    </RadioGroup.Root>
  ),
};
