// Deviations from the shadcn page: the RTL example uses a `dir="rtl"` wrapper instead of the shadcn translation
// helper, and the Size example uses this component's `md` size where shadcn names it `default`.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '@workspace/ds/field';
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
    <Field.Root orientation="horizontal">
      <Field.Header>
        <Field.Label htmlFor="switch-focus-mode">Share across devices</Field.Label>
        <Field.Description>Focus is shared across devices, and turns off when you leave the app.</Field.Description>
      </Field.Header>
      <SwitchControl id="switch-focus-mode" />
    </Field.Root>
  ),
};

export const ChoiceCard: Story = {
  render: () => (
    <Field.Group>
      <Field.ChoiceCard htmlFor="switch-share">
        <Field.Root orientation="horizontal">
          <Field.Header>
            <Field.Title>Share across devices</Field.Title>
            <Field.Description>Focus is shared across devices, and turns off when you leave the app.</Field.Description>
          </Field.Header>
          <SwitchControl id="switch-share" />
        </Field.Root>
      </Field.ChoiceCard>
      <Field.ChoiceCard htmlFor="switch-notifications">
        <Field.Root orientation="horizontal">
          <Field.Header>
            <Field.Title>Enable notifications</Field.Title>
            <Field.Description>Receive notifications when focus mode is enabled or disabled.</Field.Description>
          </Field.Header>
          <SwitchControl id="switch-notifications" defaultChecked />
        </Field.Root>
      </Field.ChoiceCard>
    </Field.Group>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field.Root orientation="horizontal" data-disabled>
      <SwitchControl id="switch-disabled" disabled />
      <Field.Label htmlFor="switch-disabled">Disabled</Field.Label>
    </Field.Root>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root orientation="horizontal" data-invalid>
      <Field.Header>
        <Field.Label htmlFor="switch-terms">Accept terms and conditions</Field.Label>
        <Field.Description>You must accept the terms and conditions to continue.</Field.Description>
      </Field.Header>
      <SwitchControl id="switch-terms" aria-invalid />
    </Field.Root>
  ),
};

export const InvalidChecked: Story = {
  parameters: { docs: { description: { story: 'A checked switch that is invalid fills its track with the destructive color.' } } },
  render: () => (
    <Field.Root orientation="horizontal" data-invalid>
      <SwitchControl id="switch-invalid-checked" defaultChecked aria-invalid />
      <Field.Label htmlFor="switch-invalid-checked">Accept terms and conditions</Field.Label>
    </Field.Root>
  ),
};

export const Size: Story = {
  render: () => (
    <Field.Group>
      <Field.Root orientation="horizontal">
        <SwitchControl id="switch-size-sm" size="sm" />
        <Field.Label htmlFor="switch-size-sm">Small</Field.Label>
      </Field.Root>
      <Field.Root orientation="horizontal">
        <SwitchControl id="switch-size-md" size="md" />
        <Field.Label htmlFor="switch-size-md">Default</Field.Label>
      </Field.Root>
    </Field.Group>
  ),
};

export const Rtl: Story = {
  render: () => (
    <Field.Root orientation="horizontal" dir="rtl">
      <Field.Header>
        <Field.Label htmlFor="switch-focus-mode-rtl" dir="rtl">
          المشاركة عبر الأجهزة
        </Field.Label>
        <Field.Description dir="rtl">يتم مشاركة التركيز عبر الأجهزة، ويتم إيقاف تشغيله عند مغادرة التطبيق.</Field.Description>
      </Field.Header>
      <SwitchControl id="switch-focus-mode-rtl" dir="rtl" />
    </Field.Root>
  ),
};
