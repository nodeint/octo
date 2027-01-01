import { APPEARANCE_AXES, APPEARANCE_SWATCHES, type AppearanceKey } from '@workspace/ds/appearance';
import { Select } from '@workspace/ds/select';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { useTheme } from '@workspace/ds/theme-provider';

import { AXIS_SETTINGS, listOptions, toStored, UNSET } from '../model';
import { ChoiceGroup } from './choice-group';
import { HuePicker } from './hue-picker';
import { StepSlider } from './step-slider';

const SELECT_KEYS: ReadonlySet<AppearanceKey> = new Set(['font', 'headingFont', 'monoFont']);

/** The label and control of one appearance axis. */
export function AxisControl({ axisKey }: Readonly<{ axisKey: AppearanceKey }>): React.JSX.Element {
  const { appearance, setAppearance } = useTheme();
  const axis = APPEARANCE_AXES.find((candidate) => candidate.key === axisKey);
  if (axis === undefined) {
    throw new Error(`[AxisControl] Unknown appearance axis "${axisKey}".`);
  }
  const setting = AXIS_SETTINGS[axisKey];
  const defaultValue = 'defaultValue' in axis ? axis.defaultValue : undefined;
  const value = appearance[axisKey] ?? defaultValue ?? UNSET;
  const options = listOptions(axis.values, setting, defaultValue);

  function pick(option: string): void {
    setAppearance({ [axisKey]: toStored(option, defaultValue) });
  }

  function renderControl(): React.JSX.Element {
    if (axisKey === 'primary' || axisKey === 'base') {
      return (
        <HuePicker
          aria-label={setting.label}
          swatches={APPEARANCE_SWATCHES[axisKey]}
          value={value}
          onValueChange={pick}
        />
      );
    }
    if (SELECT_KEYS.has(axisKey)) {
      return (
        <Select aria-label={setting.label} width="full" options={options} value={value} onValueChange={pick} />
      );
    }
    return <ChoiceGroup aria-label={setting.label} options={options} value={value} onValueChange={pick} />;
  }

  if (setting.control === 'slider') {
    return <StepSlider label={setting.label} options={options} value={value} onValueChange={pick} />;
  }

  return (
    <Stack gap="sm">
      <Text variant="body">{setting.label}</Text>
      {renderControl()}
    </Stack>
  );
}
