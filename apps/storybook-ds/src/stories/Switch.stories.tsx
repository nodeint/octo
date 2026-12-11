// Deviations from the shadcn page: the RTL example uses a `dir="rtl"` wrapper instead of the shadcn translation
// helper, and the Size example uses this component's `md` size where shadcn names it `default`.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field, FieldChoiceCard, FieldDescription, FieldGroup, FieldHeader, FieldLabel, FieldTitle } from '@workspace/ds/field';
import { Switch } from '@workspace/ds/switch';

import { SwitchControl } from '../support/choice';

const meta = {
  title: 'Components/Switch',
  component: Switch.Root,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    checked: { control: 'boolean' },
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
  },
  parameters: { storyWidth: 'md' },
} satisfies Meta<typeof Switch.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { 'aria-label': 'Toggle' },
  render: (args) => (
    <Switch.Root {...args}>
      <Switch.Thumb />
    </Switch.Root>
  ),
};

export const Description: Story = {
  render: () => (
    <Field orientation="horizontal">
      <FieldHeader>
        <FieldLabel htmlFor="switch-focus-mode">Share across devices</FieldLabel>
        <FieldDescription>Focus is shared across devices, and turns off when you leave the app.</FieldDescription>
      </FieldHeader>
      <SwitchControl id="switch-focus-mode" />
    </Field>
  ),
};

export const ChoiceCard: Story = {
  render: () => (
    <FieldGroup>
      <FieldChoiceCard htmlFor="switch-share">
        <Field orientation="horizontal">
          <FieldHeader>
            <FieldTitle>Share across devices</FieldTitle>
            <FieldDescription>Focus is shared across devices, and turns off when you leave the app.</FieldDescription>
          </FieldHeader>
          <SwitchControl id="switch-share" />
        </Field>
      </FieldChoiceCard>
      <FieldChoiceCard htmlFor="switch-notifications">
        <Field orientation="horizontal">
          <FieldHeader>
            <FieldTitle>Enable notifications</FieldTitle>
            <FieldDescription>Receive notifications when focus mode is enabled or disabled.</FieldDescription>
          </FieldHeader>
          <SwitchControl id="switch-notifications" defaultChecked />
        </Field>
      </FieldChoiceCard>
    </FieldGroup>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field orientation="horizontal" data-disabled>
      <SwitchControl id="switch-disabled" disabled />
      <FieldLabel htmlFor="switch-disabled">Disabled</FieldLabel>
    </Field>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field orientation="horizontal" data-invalid>
      <FieldHeader>
        <FieldLabel htmlFor="switch-terms">Accept terms and conditions</FieldLabel>
        <FieldDescription>You must accept the terms and conditions to continue.</FieldDescription>
      </FieldHeader>
      <SwitchControl id="switch-terms" aria-invalid />
    </Field>
  ),
};

export const InvalidChecked: Story = {
  parameters: { docs: { description: { story: 'A checked switch that is invalid fills its track with the destructive color.' } } },
  render: () => (
    <Field orientation="horizontal" data-invalid>
      <SwitchControl id="switch-invalid-checked" defaultChecked aria-invalid />
      <FieldLabel htmlFor="switch-invalid-checked">Accept terms and conditions</FieldLabel>
    </Field>
  ),
};

export const Size: Story = {
  render: () => (
    <FieldGroup>
      <Field orientation="horizontal">
        <SwitchControl id="switch-size-sm" size="sm" />
        <FieldLabel htmlFor="switch-size-sm">Small</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <SwitchControl id="switch-size-md" size="md" />
        <FieldLabel htmlFor="switch-size-md">Default</FieldLabel>
      </Field>
    </FieldGroup>
  ),
};

export const Rtl: Story = {
  render: () => (
    <Field orientation="horizontal" dir="rtl">
      <FieldHeader>
        <FieldLabel htmlFor="switch-focus-mode-rtl" dir="rtl">
          المشاركة عبر الأجهزة
        </FieldLabel>
        <FieldDescription dir="rtl">يتم مشاركة التركيز عبر الأجهزة، ويتم إيقاف تشغيله عند مغادرة التطبيق.</FieldDescription>
      </FieldHeader>
      <SwitchControl id="switch-focus-mode-rtl" dir="rtl" />
    </Field>
  ),
};
