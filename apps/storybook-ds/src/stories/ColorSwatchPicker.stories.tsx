import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { ColorSwatchPicker } from '@workspace/ds/color-swatch-picker';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { expect, fn, type Mock, userEvent } from 'storybook/test';

import { Captioned } from '../support/matrix';
import { browserPointer } from '../support/pointer';

const SIZES = ['sm', 'md', 'lg'] as const;
const RADII = ['0', 'xs', 'sm', 'md', 'lg', 'adaptive', 'pill'] as const;
const LAYOUTS = ['grid', 'stack'] as const;

const COLORS = [
  { color: '#0090ff', colorName: 'Ocean' },
  { color: '#e54d2e', colorName: 'Tomato' },
  { color: '#30a46c', colorName: 'Grass' },
  { color: '#ffc53d', colorName: 'Amber' },
] as const;

/** Colors at the extremes of the mark contrast: light, dark, saturated and translucent. */
const CONTRAST_COLORS = [
  { caption: 'white', color: '#ffffff' },
  { caption: 'black', color: '#000000' },
  { caption: 'yellow', color: '#ffe629' },
  { caption: 'blue', color: '#0090ff' },
  { caption: 'violet', color: '#6e56cf' },
  { caption: 'black, 20%', color: '#00000033' },
  { caption: 'blue, 60%', color: '#0090ff99' },
] as const;

const WRAPPING_COLORS = [
  '#e5484d', '#e54d2e', '#f76b15', '#ffc53d', '#ffe629', '#bdee63', '#46a758', '#30a46c', '#12a594', '#00a2c7',
  '#0090ff', '#3e63dd', '#5b5bd6', '#6e56cf', '#8e4ec6', '#ab4aba', '#d6409f', '#e93d82',
] as const;

function swatches(): React.JSX.Element[] {
  return COLORS.map((item) => <ColorSwatchPicker.Item key={item.color} {...item} />);
}

type PickedColor = Parameters<NonNullable<React.ComponentProps<typeof ColorSwatchPicker.Root>['onChange']>>[0];

/** The `onChange` of a behavior check, typed so a `play` can read the color it received. */
const colorSpy = (): Mock<(color: PickedColor) => void> => fn();

const pressSpy = colorSpy();
const keyboardSpy = colorSpy();

const meta = {
  title: 'Components/ColorSwatchPicker',
  component: ColorSwatchPicker.Root,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: SIZES, description: 'The height and side of every swatch.' },
    radius: { control: 'select', options: RADII, description: 'The corner radius; unset follows `size`.' },
    layout: { control: 'inline-radio', options: LAYOUTS, description: 'A wrapping row or a column.' },
    value: { control: false, description: 'The selected color, a string or a `Color`. Pair with `onChange`.' },
    defaultValue: { control: false, description: 'The color selected at first. Without it and `value`, black.' },
    onChange: { control: false, description: 'Runs with the `Color` of the picked swatch.' },
    children: { control: false, description: 'The `ColorSwatchPicker.Item` swatches.' },
    className: { control: false, description: 'A class for your own layout.' },
  },
  parameters: {
    storyWidth: 'sm',
    docs: {
      description: {
        component: 'Picks one color from a set of swatches. Use `RadioGroup` for a choice that is not a color. '
          + 'Name the picker with `aria-label`; without one it is "Color swatches". '
          + 'Colors are hex, `rgb(r,g,b)` or `hsl(h,s%,l%)` strings; CSS variables and named colors throw. '
          + 'Each color appears once in a picker. Typeahead matches the generated color name, not `colorName`.',
      },
    },
  },
} satisfies Meta<typeof ColorSwatchPicker.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { 'aria-label': 'Label color', 'defaultValue': '#0090ff', 'size': 'md', 'layout': 'grid' },
  render: (args) => <ColorSwatchPicker.Root {...args}>{swatches()}</ColorSwatchPicker.Root>,
  parameters: { docs: { description: { story: 'Four named colors with one selected. Use the controls to change the picker.' } } },
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first, with the heights of an `Action`.' } } },
  render: () => (
    <Stack gap="md">
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <ColorSwatchPicker.Root aria-label={`Size ${size}`} size={size} defaultValue="#0090ff">
            {swatches()}
          </ColorSwatchPicker.Root>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Radii: Story = {
  parameters: { docs: { description: { story: 'Every corner radius; `pill` makes circles.' } } },
  render: () => (
    <Stack gap="md">
      {RADII.map((radius) => (
        <Captioned key={radius} caption={radius}>
          <ColorSwatchPicker.Root aria-label={`Radius ${radius}`} radius={radius} defaultValue="#0090ff">
            {swatches()}
          </ColorSwatchPicker.Root>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Layouts: Story = {
  parameters: { docs: { description: { story: '`grid` is a wrapping row and `stack` is a column.' } } },
  render: () => (
    <Stack gap="md">
      {LAYOUTS.map((layout) => (
        <Captioned key={layout} caption={layout}>
          <ColorSwatchPicker.Root aria-label={`Layout ${layout}`} layout={layout} defaultValue="#0090ff">
            {swatches()}
          </ColorSwatchPicker.Root>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Selected: Story = {
  parameters: { docs: { description: { story: 'The check is white or black, whichever contrasts with the color.' } } },
  render: () => (
    <Box style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
      {CONTRAST_COLORS.map(({ caption, color }) => (
        <Captioned key={color} caption={caption}>
          <ColorSwatchPicker.Root aria-label={caption} defaultValue={color}>
            <ColorSwatchPicker.Item color={color} />
          </ColorSwatchPicker.Root>
        </Captioned>
      ))}
    </Box>
  ),
};

export const Disabled: Story = {
  parameters: { docs: { description: { story: 'A disabled swatch is dimmed and cannot be selected.' } } },
  render: () => (
    <ColorSwatchPicker.Root aria-label="Label color" defaultValue="#0090ff">
      <ColorSwatchPicker.Item color="#0090ff" colorName="Ocean" />
      <ColorSwatchPicker.Item color="#e54d2e" colorName="Tomato" isDisabled />
      <ColorSwatchPicker.Item color="#30a46c" colorName="Grass" />
    </ColorSwatchPicker.Root>
  ),
};

export const FocusVisible: Story = {
  parameters: {
    docs: { description: { story: 'Keyboard focus draws the focus ring, shown under Vitest because it needs a real Tab.' } },
  },
  render: () => (
    <ColorSwatchPicker.Root aria-label="Label color" defaultValue="#0090ff">{swatches()}</ColorSwatchPicker.Root>
  ),
  play: async ({ canvas }) => {
    const option = canvas.getByRole('option', { name: 'Ocean' });
    const pointer = await browserPointer();
    if (!pointer) return;
    await pointer.tab();
    await expect(option).toHaveFocus();
  },
};

export const WithoutValue: Story = {
  parameters: {
    docs: { description: { story: 'Without a value the value is black: a black swatch shows as selected, and otherwise none does.' } },
  },
  render: () => (
    <Stack gap="md">
      <Captioned caption="with a black swatch">
        <ColorSwatchPicker.Root aria-label="With black">
          <ColorSwatchPicker.Item color="#000000" />
          {swatches()}
        </ColorSwatchPicker.Root>
      </Captioned>
      <Captioned caption="without a black swatch">
        <ColorSwatchPicker.Root aria-label="Without black">{swatches()}</ColorSwatchPicker.Root>
      </Captioned>
    </Stack>
  ),
};

export const Wrapping: Story = {
  parameters: { docs: { description: { story: 'A long grid wraps onto further rows.' } } },
  render: () => (
    <ColorSwatchPicker.Root aria-label="All hues" defaultValue="#0090ff">
      {WRAPPING_COLORS.map((color) => <ColorSwatchPicker.Item key={color} color={color} />)}
    </ColorSwatchPicker.Root>
  ),
};

export const PressSelects: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'A press selects the swatch and passes its color to `onChange`; under Vitest the press is a real click.' } },
  },
  args: { 'aria-label': 'Label color', 'defaultValue': '#0090ff', 'onChange': pressSpy },
  render: (args) => <ColorSwatchPicker.Root {...args}>{swatches()}</ColorSwatchPicker.Root>,
  play: async ({ canvas, args }) => {
    const option = canvas.getByRole('option', { name: 'Tomato' });
    // A real click hits the fill that covers the option. Outside Vitest there is none, so fall back to a synthetic one.
    const pointer = await browserPointer();
    await (pointer ?? userEvent).click(option);
    // The real pointer would otherwise stay here and paint hover in the screenshots of later stories.
    await pointer?.hover(document.body, { position: { x: 0, y: 0 } });
    await expect(option).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('option', { name: 'Ocean' })).toHaveAttribute('aria-selected', 'false');
    await expect(args.onChange).toHaveBeenCalledTimes(1);
    await expect(pressSpy.mock.lastCall?.[0].toString('hexa')).toBe('#E54D2EFF');
  },
};

export const KeyboardSelects: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'Arrow keys move focus; Enter or Space selects the focused swatch.' } } },
  args: { 'aria-label': 'Label color', 'defaultValue': '#0090ff', 'onChange': keyboardSpy },
  render: (args) => <ColorSwatchPicker.Root {...args}>{swatches()}</ColorSwatchPicker.Root>,
  play: async ({ canvas, args }) => {
    const tomato = canvas.getByRole('option', { name: 'Tomato' });
    const grass = canvas.getByRole('option', { name: 'Grass' });
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}');
    await expect(tomato).toHaveFocus();
    await expect(args.onChange).not.toHaveBeenCalled();
    await userEvent.keyboard('{Enter}');
    await expect(tomato).toHaveAttribute('aria-selected', 'true');
    await expect(keyboardSpy.mock.lastCall?.[0].toString('hexa')).toBe('#E54D2EFF');
    await userEvent.keyboard('{ArrowRight}');
    await userEvent.keyboard(' ');
    await expect(grass).toHaveAttribute('aria-selected', 'true');
    await expect(keyboardSpy.mock.lastCall?.[0].toString('hexa')).toBe('#30A46CFF');
  },
};

function ControlledPicker(): React.JSX.Element {
  const [value, setValue] = React.useState('#0090FFFF');
  return (
    <Stack gap="sm">
      <ColorSwatchPicker.Root aria-label="Label color" value={value} onChange={(color) => { setValue(color.toString('hexa')); }}>
        {swatches()}
      </ColorSwatchPicker.Root>
      <Text>{value}</Text>
      <Button variant="outline" onClick={() => { setValue('#FFC53DFF'); }}>Set amber</Button>
    </Stack>
  );
}

export const ControlledValue: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A controlled picker follows its `value`, from a press or from outside.' } } },
  render: () => <ControlledPicker />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('option', { name: 'Tomato' }));
    await expect(canvas.getByText('#E54D2EFF')).toBeInTheDocument();
    const setAmber = canvas.getByRole('button', { name: 'Set amber' });
    await userEvent.click(setAmber);
    // Drop focus so the focus ring does not depend on the input mode of the stories that ran before.
    setAmber.blur();
    await expect(canvas.getByRole('option', { name: 'Amber' })).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('option', { name: 'Tomato' })).toHaveAttribute('aria-selected', 'false');
  },
};

export const DisabledIgnoresPress: Story = {
  tags: ['!autodocs'],
  parameters: { docs: { description: { story: 'A press on a disabled swatch changes nothing, and arrow keys skip it.' } } },
  args: { 'aria-label': 'Label color', 'defaultValue': '#0090ff', 'onChange': fn() },
  render: (args) => (
    <ColorSwatchPicker.Root {...args}>
      <ColorSwatchPicker.Item color="#0090ff" colorName="Ocean" />
      <ColorSwatchPicker.Item color="#e54d2e" colorName="Tomato" isDisabled />
      <ColorSwatchPicker.Item color="#30a46c" colorName="Grass" />
    </ColorSwatchPicker.Root>
  ),
  play: async ({ canvas, args }) => {
    const tomato = canvas.getByRole('option', { name: 'Tomato' });
    // The swatch takes no pointer events, so skip the check that would refuse to press it.
    await userEvent.setup({ pointerEventsCheck: 0 }).click(tomato);
    await expect(tomato).toHaveAttribute('aria-selected', 'false');
    await expect(args.onChange).not.toHaveBeenCalled();
    canvas.getByRole('option', { name: 'Ocean' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('option', { name: 'Grass' })).toHaveFocus();
  },
};
