import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from '@workspace/ds/icon';
import { Toggle } from '@workspace/ds/toggle';
import { expect, userEvent } from 'storybook/test';

import { Matrix } from '../support/matrix';

const VARIANTS = ['primary', 'contrast', 'secondary', 'outline', 'ghost', 'subtle', 'destructive'] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const SHAPES = ['default', 'icon'] as const;

const meta = {
  title: 'Components/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS, description: 'The action preset that paints the toggle. Default `subtle`.' },
    emphasis: { control: false, description: 'Another way to set the paint: `ghost`. Pass it or `variant`, never both.' },
    pressedVariant: { control: 'select', options: VARIANTS, description: 'The paint while pressed, over `variant` or `emphasis`. A `ToggleGroup` paints over it. Unset by default.' },
    size: { control: 'inline-radio', options: SIZES, description: 'One step of the control scale. Default `md`.' },
    shape: { control: 'inline-radio', options: SHAPES, description: '`icon` is a square toggle that holds only a glyph. Default `default`.' },
    fillIcon: { control: 'boolean', description: 'Fill the glyph while pressed. A stroke icon stays an outline otherwise.' },
    disabled: { control: 'boolean', description: 'Blocks interaction and dims the toggle.' },
    pressed: { control: false, description: 'Controlled pressed state.' },
    defaultPressed: { control: 'boolean', description: 'Initial pressed state when uncontrolled.' },
    value: { control: false, description: 'The value inside a `ToggleGroup`.' },
    className: { table: { disable: true } },
    children: { table: { disable: true } },
  },
  args: { variant: 'outline', size: 'md' },
  parameters: {
    docs: {
      description: {
        component: [
          'A two-state button that stays pressed until pressed again.',
          'Use it for an option that is on or off; use `Button` for an action and `Switch` for a setting in a form.',
          '',
          '- Give an icon-only toggle an `aria-label`.',
          '- Put related toggles in a `ToggleGroup`.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Toggle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A bookmark toggle. Use the controls to change its variant, size and shape.' } } },
  args: { 'aria-label': 'Toggle bookmark', fillIcon: true },
  render: (args) => (
    <Toggle {...args}>
      <Icon name="star" />
      Bookmark
    </Toggle>
  ),
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Every variant, off and pressed.' } } },
  render: () => (
    <Matrix rows={['off', 'pressed']} columns={VARIANTS}>
      {(row, variant) => (
        <Toggle variant={variant} defaultPressed={row === 'pressed'} aria-label={`${variant} ${row}`}>
          Italic
        </Toggle>
      )}
    </Matrix>
  ),
};

export const PressedVariants: Story = {
  parameters: { docs: { description: { story: 'With `pressedVariant` an outline toggle takes another paint while pressed.' } } },
  render: () => (
    <Matrix rows={['off', 'pressed']} columns={VARIANTS}>
      {(row, pressedVariant) => (
        <Toggle variant="outline" pressedVariant={pressedVariant} defaultPressed={row === 'pressed'} aria-label={`${pressedVariant} ${row}`}>
          Italic
        </Toggle>
      )}
    </Matrix>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first.' } } },
  render: () => (
    <Matrix rows={['outline']} columns={SIZES}>
      {(_row, size) => <Toggle variant="outline" size={size} aria-label={`Toggle ${size}`}>{size}</Toggle>}
    </Matrix>
  ),
};

export const Shapes: Story = {
  parameters: { docs: { description: { story: 'The default shape fits its label; the icon shape is a square that holds a glyph.' } } },
  render: () => (
    <Matrix rows={['outline']} columns={SHAPES}>
      {(_row, shape) => (
        <Toggle variant="outline" shape={shape} aria-label={`Toggle ${shape}`}>
          <Icon name="type" />
          {shape === 'default' ? 'Italic' : null}
        </Toggle>
      )}
    </Matrix>
  ),
};

export const FillIcon: Story = {
  parameters: { docs: { description: { story: 'With `fillIcon` the glyph fills while pressed; without it a stroke icon stays an outline.' } } },
  render: () => (
    <Matrix rows={['pressed']} columns={['fillIcon', 'default']}>
      {(_row, column) => (
        <Toggle variant="outline" defaultPressed fillIcon={column === 'fillIcon'} aria-label={`Toggle ${column}`}>
          <Icon name="star" />
          Bookmark
        </Toggle>
      )}
    </Matrix>
  ),
};

export const States: Story = {
  parameters: { docs: { description: { story: 'Disabled toggles, off and pressed, in every variant.' } } },
  render: () => (
    <Matrix rows={['off', 'pressed']} columns={VARIANTS}>
      {(row, variant) => (
        <Toggle variant={variant} disabled defaultPressed={row === 'pressed'} aria-label={`Disabled ${variant} ${row}`}>
          Disabled
        </Toggle>
      )}
    </Matrix>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'The glyph and label swap sides under `dir="rtl"`.' } } },
  args: { 'aria-label': 'Toggle bookmark', size: 'sm', fillIcon: true, dir: 'rtl' },
  render: (args) => (
    <Toggle {...args}>
      <Icon name="star" />
      إشارة مرجعية
    </Toggle>
  ),
};

export const ClickTogglesPressed: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A click flips `aria-pressed`, and a second click flips it back.' } } },
  args: { 'aria-label': 'Toggle italic', children: 'Italic' },
  play: async ({ canvas }) => {
    const toggle = canvas.getByRole('button', { name: 'Toggle italic' });
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  },
};

export const ClickAppliesPressedVariant: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'An uncontrolled toggle stays pressed after a click and shows its `pressedVariant`.' } } },
  args: { 'aria-label': 'Toggle pin', children: 'Pinned', pressedVariant: 'primary' },
  play: async ({ canvas }) => {
    const toggle = canvas.getByRole('button', { name: 'Toggle pin' });
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  },
};
