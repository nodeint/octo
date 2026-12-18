import { Stack } from '@workspace/ds/stack';
import { Toggle } from '@workspace/ds/toggle';
import { ToggleGroup } from '@workspace/ds/toggle-group';
import { useLocation } from 'react-router';

import type { UtcDay } from '../../../lib/utc-day';
import { type DashboardRange, isPresetKey, PRESET_KEYS, PRESET_LABELS, type PresetKey, presetRange } from '../model/range';
import { RangePicker } from './range-picker';

type RangeControlsProps = Readonly<{
  range: DashboardRange
  today: UtcDay
  onSelect: (range: DashboardRange) => void
}>;

/** The presets and the custom span picker. The range and the day come from the loader, which parsed the URL once. */
export function RangeControls({ range, today, onSelect }: RangeControlsProps): React.JSX.Element {
  // A navigation replaces the draft even when it lands on the same dates (a custom span equal to a preset).
  const { key: navigationKey } = useLocation();
  return (
    <Stack orientation="horizontal" gap="sm" wrap align="center">
      <ToggleGroup<PresetKey>
        aria-label="Range"
        variant="outline"
        value={range.key === 'custom' ? [] : [range.key]}
        onValueChange={([next]: readonly unknown[]) => {
          // Pressing the selected preset reports no value, so it does nothing.
          if (isPresetKey(next) && next !== range.key) {
            onSelect(presetRange(next, today));
          }
        }}
      >
        {PRESET_KEYS.map((key) => <Toggle key={key} value={key}>{PRESET_LABELS[key]}</Toggle>)}
      </ToggleGroup>
      <RangePicker key={`${navigationKey}:${range.from}:${range.to}`} range={range} today={today} onSelect={onSelect} />
    </Stack>
  );
}
