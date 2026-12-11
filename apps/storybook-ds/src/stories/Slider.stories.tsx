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

type SliderMark = {
  /** Where the tick sits, on the same scale as `min` and `max`. */
  value: number;
  /** Text under the tick. Omit it for a bare tick. */
  label?: React.ReactNode;
};

type SliderDemoProps = Slider.Root.Props & {
  /** Ticks under the track, each with an optional label. They are decorative and do not snap the thumb: use `step`. */
  marks?: readonly SliderMark[];
  /** Builds the `aria-valuetext` of the thumb from its value. */
  getAriaValueText?: Slider.Thumb.Props['getAriaValueText'];
};

/** The usual assembly: control, track with its indicator, optional marks, and the thumb. */
function SliderDemo({ marks, getAriaValueText, ...props }: SliderDemoProps): React.JSX.Element {
  return (
    <Slider.Root {...props}>
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          {marks?.length ? (
            <Slider.Marks>
              {marks.map((mark) => (
                <Slider.Mark key={mark.value} value={mark.value}>
                  <Slider.MarkTick />
                  {mark.label === undefined ? null : <Slider.MarkLabel>{mark.label}</Slider.MarkLabel>}
                </Slider.Mark>
              ))}
            </Slider.Marks>
          ) : null}
          <Slider.Thumb getAriaValueText={getAriaValueText} />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}

const meta = {
  title: 'Components/Slider',
  component: Slider.Root,
  tags: ['autodocs'],
  argTypes: {
    min: { control: 'number', description: 'The lowest value the thumb can take.' },
    max: { control: 'number', description: 'The highest value the thumb can take.' },
    step: { control: 'number', description: 'The increment between values.' },
    disabled: { control: 'boolean', description: 'Blocks interaction and dims the slider.' },
    dir: { control: 'inline-radio', options: ['ltr', 'rtl'], description: 'The reading direction, which places the thumb and reverses the arrow keys.' },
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
} satisfies Meta<typeof Slider.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { defaultValue: 33, max: 100, step: 1 },
  render: (args) => <SliderDemo {...args} />,
  parameters: { docs: { description: { story: 'A slider from 0 to 100. Use the controls to change its range and state.' } } },
};

export const Focused: Story = {
  args: { defaultValue: 33, max: 100, step: 1 },
  render: (args) => <SliderDemo {...args} />,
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
  render: (args) => <SliderDemo {...args} />,
  parameters: { docs: { description: { story: 'A disabled slider ignores input and is dimmed.' } } },
};

export const Marks: Story = {
  args: {
    defaultValue: 50,
    max: 100,
    step: 10,
  },
  render: (args) => (
    <SliderDemo
      {...args}
      marks={[
      { value: 0, label: '0' },
      { value: 25, label: '25' },
      { value: 50, label: '50' },
      { value: 75, label: '75' },
      { value: 100, label: '100' },
    ]}
    />
  ),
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
        <SliderDemo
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
  },
  render: (args) => <SliderDemo {...args} marks={[{ value: 0, label: '0' }, { value: 50 }, { value: 100, label: '100' }]} />,
  parameters: { docs: { description: { story: 'With `dir="rtl"` the thumb starts at the right and the arrow keys reverse.' } } },
};
