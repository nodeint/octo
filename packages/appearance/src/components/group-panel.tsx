import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { useTheme } from '@workspace/ds/theme-provider';

import { findRadius, RADIUS_OPTIONS, toRadiusChange } from '../model';
import { AXIS_SETTINGS, type GroupId, listGroupKeys } from '../model';
import { AxisControl } from './axis-control';
import { ChoiceGroup } from './choice-group';
import { GroupPreview } from './group-preview';
import { TypeSections } from './type-sections';

/** The controls of one group of axes, with its preview. */
export function GroupPanel({ group }: Readonly<{ group: GroupId }>): React.JSX.Element {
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
      {group === 'type' ? <TypeSections /> : keys.map((key) => <AxisControl key={key} axisKey={key} />)}
    </Stack>
  );
}
