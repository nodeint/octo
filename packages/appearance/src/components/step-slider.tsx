import { Flex } from '@workspace/ds/flex';
import { Slider } from '@workspace/ds/slider';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import type { Option } from '../model';

/**
 * A slider over options in order: the thumb takes the index of an option, and the readout beside the label names it.
 * `value` is the value of the option; `onValueChange` receives the value of the option picked.
 */
export function StepSlider({ label, options, value, onValueChange }: Readonly<{
  label: string
  options: readonly Option[]
  value: string
  onValueChange: (value: string) => void
}>): React.JSX.Element {
  const index = Math.max(0, options.findIndex((option) => option.value === value));
  const current = options[index];

  return (
    <Stack gap="sm">
      <Flex justify="space-between" align="center">
        <Text variant="body">{label}</Text>
        <Text variant="label-sm">{current.label}</Text>
      </Flex>
      <Slider.Root
        min={0}
        max={options.length - 1}
        step={1}
        value={index}
        onValueChange={(next) => onValueChange(options[next].value)}
      >
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Marks>
              {options.map((option, step) => (
                <Slider.Mark key={option.value} value={step}>
                  <Slider.MarkTick />
                </Slider.Mark>
              ))}
            </Slider.Marks>
            <Slider.Thumb aria-label={label} getAriaValueText={() => current.label} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    </Stack>
  );
}
