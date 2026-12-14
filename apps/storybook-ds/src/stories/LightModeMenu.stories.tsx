import type { Meta, StoryObj } from '@storybook/react-vite';
import { LightModeMenu } from '@workspace/ds/light-mode-menu';

import { Matrix } from '../support/matrix';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

const meta = {
  title: 'Components/LightModeMenu',
  component: LightModeMenu,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: SIZES, description: 'One step of the control scale.' },
    disabled: { control: 'boolean', description: 'Blocks interaction and dims the control.' },
    value: { control: false, description: 'The controlled mode: `light`, `dark` or `system`.' },
    defaultValue: { control: false, description: 'The initial mode when uncontrolled. Default `system`.' },
    onValueChange: { control: false, description: 'Runs with the new mode. Apply it to the theme yourself.' },
    className: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'A menu to pick light, dark or system mode. It only shows and reports the choice:',
          'it does not store it and does not change the page, so apply `onValueChange` to the theme yourself.',
          'Use `LightModeToggle` to flip between light and dark only.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof LightModeMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { size: 'md' },
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first.' } } },
  render: () => (
    <Matrix rows={['menu']} columns={SIZES}>
      {(_row, size) => <LightModeMenu size={size} />}
    </Matrix>
  ),
};

export const Modes: Story = {
  parameters: { docs: { description: { story: 'The trigger in each mode.' } } },
  render: () => (
    <Matrix rows={['menu']} columns={['light', 'dark', 'system'] as const}>
      {(_row, mode) => <LightModeMenu defaultValue={mode} />}
    </Matrix>
  ),
};
