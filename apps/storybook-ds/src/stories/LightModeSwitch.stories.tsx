import type { Meta, StoryObj } from '@storybook/react-vite';
import { LightModeSwitch } from '@workspace/ds/light-mode-switch';
import { expect, fn, userEvent } from 'storybook/test';

import { Matrix } from '../support/matrix';

const VARIANTS = ['toggle', 'select'] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

const meta = {
  title: 'Components/LightModeSwitch',
  component: LightModeSwitch,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS, description: '`toggle` flips between light and dark. `select` opens a menu that also offers system. Default `toggle`.' },
    size: { control: 'inline-radio', options: SIZES, description: 'One step of the control scale.' },
    disabled: { control: 'boolean', description: 'Blocks interaction and dims the control.' },
    value: { control: false, description: 'The controlled mode: `light` or `dark`, plus `system` for the select.' },
    defaultValue: { control: false, description: 'The initial mode when uncontrolled. Default `light` for the toggle, `system` for the select.' },
    onValueChange: { control: false, description: 'Runs with the new mode. Apply it to the theme yourself.' },
    className: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'A control to pick light, dark or system mode. It only shows and reports the choice:',
          'it does not store it and does not change the page, so apply `onValueChange` to the theme yourself.',
          'Use `Switch` for an on or off setting in a form.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof LightModeSwitch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'The toggle. Use the controls to change its variant and size.' } } },
  args: { variant: 'toggle', size: 'md' },
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'The toggle and the menu.' } } },
  render: () => (
    <Matrix rows={['mode']} columns={VARIANTS}>
      {(_row, variant) => <LightModeSwitch variant={variant} />}
    </Matrix>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size of the toggle, smallest first.' } } },
  render: () => (
    <Matrix rows={['toggle']} columns={SIZES}>
      {(_row, size) => <LightModeSwitch size={size} />}
    </Matrix>
  ),
};

export const States: Story = {
  parameters: { docs: { description: { story: 'The toggle in each mode, and disabled.' } } },
  render: () => (
    <Matrix rows={['toggle']} columns={['light', 'dark', 'disabled'] as const}>
      {(_row, state) => (
        state === 'disabled'
          ? <LightModeSwitch disabled />
          : <LightModeSwitch defaultValue={state} />
      )}
    </Matrix>
  ),
};

export const MenuModes: Story = {
  parameters: { docs: { description: { story: 'The menu trigger in each mode.' } } },
  render: () => (
    <Matrix rows={['select']} columns={['light', 'dark', 'system'] as const}>
      {(_row, mode) => <LightModeSwitch variant="select" defaultValue={mode} />}
    </Matrix>
  ),
};

export const ToggleReportsMode: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Pressing the toggle reports the other mode.' } } },
  args: { onValueChange: fn() },
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Dark mode' }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith('dark');
    await userEvent.click(canvas.getByRole('button', { name: 'Dark mode' }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith('light');
  },
};
