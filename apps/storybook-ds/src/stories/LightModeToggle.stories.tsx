import type { Meta, StoryObj } from '@storybook/react-vite';
import { LightModeToggle } from '@workspace/ds/light-mode-toggle';
import { expect, fn, userEvent } from 'storybook/test';

import { Matrix } from '../support/matrix';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

const meta = {
  title: 'Components/LightModeToggle',
  component: LightModeToggle,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: SIZES, description: 'One step of the control scale.' },
    disabled: { control: 'boolean', description: 'Blocks interaction and dims the control.' },
    value: { control: false, description: 'The controlled mode: `light` or `dark`.' },
    defaultValue: { control: false, description: 'The initial mode when uncontrolled. Default `light`.' },
    onValueChange: { control: false, description: 'Runs with the new mode. Apply it to the theme yourself.' },
    className: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'A button that flips between light and dark. It only shows and reports the choice:',
          'it does not store it and does not change the page, so apply `onValueChange` to the theme yourself.',
          'Use `LightModeMenu` to also offer system. Use `Switch` for an on or off setting in a form.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof LightModeToggle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { size: 'md' },
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first.' } } },
  render: () => (
    <Matrix rows={['toggle']} columns={SIZES}>
      {(_row, size) => <LightModeToggle size={size} />}
    </Matrix>
  ),
};

export const States: Story = {
  parameters: { docs: { description: { story: 'Each mode, and disabled.' } } },
  render: () => (
    <Matrix rows={['toggle']} columns={['light', 'dark', 'disabled'] as const}>
      {(_row, state) => (
        state === 'disabled'
          ? <LightModeToggle disabled />
          : <LightModeToggle defaultValue={state} />
      )}
    </Matrix>
  ),
};

export const ReportsMode: Story = {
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
