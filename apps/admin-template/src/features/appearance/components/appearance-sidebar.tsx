import { APPEARANCE_AXES, APPEARANCE_SWATCHES, type AppearanceKey } from '@workspace/ds/appearance';
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { Sidebar } from '@workspace/ds/sidebar';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { type ThemeProvider, useTheme } from '@workspace/ds/theme-provider';

import { OptionSelect } from '../../users/shared/option-select';
import { findRadius, RADIUS_OPTIONS, toRadiusChange } from '../model/radius';
import { ChoiceGroup } from './choice-group';
import { HuePicker } from './hue-picker';

const MODE_OPTIONS = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
] as const satisfies readonly { value: ThemeProvider.Mode, label: string }[];

/** `default` stands for the axis without a value. */
const DENSITY_OPTIONS = [
  { value: 'compact', label: 'Compact' },
  { value: 'default', label: 'Default' },
  { value: 'airy', label: 'Airy' },
] as const;

const SIZE_OPTIONS = [
  { value: 'small', label: 'Small' },
  { value: 'default', label: 'Default' },
  { value: 'large', label: 'Large' },
] as const;

const FONT_OPTIONS = [
  { value: 'default', label: 'Inter' },
  { value: 'system-ui', label: 'System' },
  { value: 'georgia', label: 'Georgia' },
  { value: 'menlo', label: 'Menlo' },
] as const;

/** The value that leaves an axis out of the stored appearance: it looks the same as the default. */
function toStored(key: AppearanceKey, value: string): string | undefined {
  const axis = APPEARANCE_AXES.find((candidate) => candidate.key === key);
  const fallback = axis !== undefined && 'defaultValue' in axis ? axis.defaultValue : 'default';
  return value === fallback ? undefined : value;
}

/** The option a stored value presses; `default` when the axis has none. */
function findOption<Value extends string>(
  options: readonly Readonly<{ value: Value }>[],
  stored = 'default',
): Value | null {
  return options.find((option) => option.value === stored)?.value ?? null;
}

/** The right sidebar that changes the look of the app. Its `Sidebar.Provider` owns whether it is open. */
export function AppearanceSidebar(): React.JSX.Element {
  const { mode, setMode, appearance, setAppearance, resetAppearance } = useTheme();

  function pick(key: AppearanceKey, value: string): void {
    setAppearance({ [key]: toStored(key, value) });
  }

  return (
    <Sidebar.Root side="right" label="Customize appearance">
      <Sidebar.Header>
        <Sidebar.HeaderContent><Sidebar.HeaderTitle>Customize</Sidebar.HeaderTitle></Sidebar.HeaderContent>
        <Sidebar.HeaderAction>
          <Sidebar.Trigger aria-label="Close customize panel"><Icon name="x" /></Sidebar.Trigger>
        </Sidebar.HeaderAction>
      </Sidebar.Header>
      <Sidebar.Content>
        <Stack gap="lg">
          <Setting label="Mode">
            <ChoiceGroup aria-label="Mode" options={MODE_OPTIONS} value={mode} onValueChange={(next) => setMode(next)} />
          </Setting>
          <Setting label="Primary color">
            <HuePicker
              aria-label="Primary color"
              swatches={APPEARANCE_SWATCHES.primary}
              value={appearance.primary ?? 'teal'}
              onValueChange={(hue) => pick('primary', hue)}
            />
          </Setting>
          <Setting label="Base color">
            <HuePicker
              aria-label="Base color"
              swatches={APPEARANCE_SWATCHES.base}
              value={appearance.base ?? 'gray'}
              onValueChange={(hue) => pick('base', hue)}
            />
          </Setting>
          <Setting label="Radius">
            <ChoiceGroup
              aria-label="Radius"
              options={RADIUS_OPTIONS}
              value={findRadius(appearance)}
              onValueChange={(radius) => setAppearance(toRadiusChange(radius))}
            />
          </Setting>
          <Setting label="Density">
            <ChoiceGroup
              aria-label="Density"
              options={DENSITY_OPTIONS}
              value={findOption(DENSITY_OPTIONS, appearance.space)}
              onValueChange={(density) => pick('space', density)}
            />
          </Setting>
          <Setting label="Font">
            <OptionSelect
              aria-label="Font"
              width="full"
              options={FONT_OPTIONS}
              value={findOption(FONT_OPTIONS, appearance.font) ?? 'default'}
              onValueChange={(font) => pick('font', font)}
            />
          </Setting>
          <Setting label="Text size">
            <ChoiceGroup
              aria-label="Text size"
              options={SIZE_OPTIONS}
              value={findOption(SIZE_OPTIONS, appearance.size)}
              onValueChange={(size) => pick('size', size)}
            />
          </Setting>
        </Stack>
      </Sidebar.Content>
      <Sidebar.Footer>
        <Button variant="outline" flex="1" onClick={resetAppearance}>Reset</Button>
      </Sidebar.Footer>
    </Sidebar.Root>
  );
}

function Setting({ label, children }: Readonly<{ label: string, children: React.ReactNode }>): React.JSX.Element {
  return (
    <Stack gap="sm">
      <Text variant="body">{label}</Text>
      {children}
    </Stack>
  );
}
