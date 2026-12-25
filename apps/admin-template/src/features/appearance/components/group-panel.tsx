import { Button } from '@workspace/ds/button';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { useTheme } from '@workspace/ds/theme-provider';

import { findRadius, RADIUS_OPTIONS, toRadiusChange } from '../model/radius';
import { AXIS_SETTINGS, clearAxes, type GroupId, hasChanges, listGroupKeys } from '../model/settings';
import { AxisControl } from './axis-control';
import { ChoiceGroup } from './choice-group';
import { GroupPreview } from './group-preview';

/** The controls of one group of axes, with its preview and reset. */
export function GroupPanel({ group, label }: Readonly<{ group: GroupId, label: string }>): React.JSX.Element {
  const { appearance, setAppearance } = useTheme();
  const keys = listGroupKeys(group, AXIS_SETTINGS);

  return (
    <Stack gap="lg">
      <GroupPreview group={group} />
      {group === 'shape' && (
        <Stack gap="sm">
          <Text variant="body">Radius preset</Text>
          <ChoiceGroup
            aria-label="Radius preset"
            options={RADIUS_OPTIONS}
            value={findRadius(appearance)}
            onValueChange={(radius) => setAppearance(toRadiusChange(radius))}
          />
        </Stack>
      )}
      {keys.map((key) => <AxisControl key={key} axisKey={key} />)}
      <Button
        variant="ghost"
        size="sm"
        disabled={!hasChanges(appearance, keys)}
        onClick={() => setAppearance(clearAxes(keys))}
      >
        {`Reset ${label.toLowerCase()}`}
      </Button>
    </Stack>
  );
}
