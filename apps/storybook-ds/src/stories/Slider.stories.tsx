// Deviations from the shadcn page: Vertical is omitted, and so is the `orientation` control. The Slider styles define
// only a horizontal track, and `orientation="vertical"` still renders horizontally. Range and Multiple Thumbs are
// omitted because `Slider` accepts a single `number` and renders one thumb, so the Controlled example uses one value.
// The RTL example sets `dir="rtl"` on the slider instead of using the shadcn translation helper.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Flex } from '@workspace/ds/flex';
import { Label } from '@workspace/ds/label';
import { Slider } from '@workspace/ds/slider';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';

const INITIAL_TEMPERATURE = 0.3;

const meta = {
  title: 'Components/Slider',
  component: Slider,
  tags: ['autodocs'],
  argTypes: {
    min: { control: 'number', description: 'The lowest value the thumb can take.' },
    max: { control: 'number', description: 'The highest value the thumb can take.' },
    step: { control: 'number', description: 'The increment between values.' },
    disabled: { control: 'boolean', description: 'Blocks interaction and dims the slider.' },
    dir: { control: 'inline-radio', options: ['ltr', 'rtl'], description: 'The reading direction, which places the thumb and reverses the arrow keys.' },
    marks: { control: 'object', description: 'Ticks under the track, each with a `value` and an optional `label`.' },
    getAriaValueText: { control: false, description: 'Builds the `aria-valuetext` of the thumb from its value.' },
    className: { table: { disable: true } },
    style: { table: { disable: true } },
    ref: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component: 'A horizontal control that picks one number from a range by dragging a thumb or using the arrow '
          + 'keys. Use it for approximate values, such as a temperature or volume; use Input when the exact value '
          + 'matters.',
      },
    },
  },
} satisfies Meta<typeof Slider>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { defaultValue: 33, max: 100, step: 1 },
  parameters: { docs: { description: { story: 'A slider from 0 to 100. Use the controls to change its range and state.' } } },
};

export const Focused: Story = {
  args: { defaultValue: 33, max: 100, step: 1 },
  parameters: {
    docs: { description: { story: 'Focus lands on the range input inside the thumb; the thumb still shows the focus ring.' } },
  },
  play: ({ canvasElement }) => {
    const options: FocusOptions & { focusVisible: boolean } = { focusVisible: true };
    canvasElement.querySelector('input')?.focus(options);
  },
};

export const Disabled: Story = {
  args: { defaultValue: 50, max: 100, step: 1, disabled: true },
  parameters: { docs: { description: { story: 'A disabled slider ignores input and is dimmed.' } } },
};

export const Marks: Story = {
  args: {
    defaultValue: 50,
    max: 100,
    step: 10,
    marks: [
      { value: 0, label: '0' },
      { value: 25, label: '25' },
      { value: 50, label: '50' },
      { value: 75, label: '75' },
      { value: 100, label: '100' },
    ],
  },
  parameters: { docs: { description: { story: 'Ticks with labels sit under the track at their values; a mark without a label is a bare tick.' } } },
};

export const Controlled: Story = {
  parameters: { docs: { description: { story: 'The caller owns the value and shows it next to a label.' } } },
  render: function ControlledStory() {
    const [value, setValue] = React.useState(INITIAL_TEMPERATURE);

    return (
      <Stack gap="md">
        <Flex.Root justify="space-between" align="center" gap="md">
          <Label htmlFor="slider-demo-temperature">Temperature</Label>
          <Text variant="description">{value}</Text>
        </Flex.Root>
        <Slider
          id="slider-demo-temperature"
          value={value}
          onValueChange={(next) => {
            setValue(next);
          }}
          min={0}
          max={1}
          step={0.1}
        />
      </Stack>
    );
  },
};

export const Rtl: Story = {
  args: {
    defaultValue: 75,
    max: 100,
    step: 1,
    dir: 'rtl',
    marks: [{ value: 0, label: '0' }, { value: 50 }, { value: 100, label: '100' }],
  },
  parameters: { docs: { description: { story: 'With `dir="rtl"` the thumb starts at the right and the arrow keys reverse.' } } },
};
