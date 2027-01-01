import { Stack } from '@workspace/ds/stack';

import { AXIS_SETTINGS, type GroupId, listGroupKeys } from '../model';
import { AxisControl } from './axis-control';
import { GroupPreview } from './group-preview';
import { ShapeSections } from './shape-sections';
import { TypeSections } from './type-sections';

/** The controls of one group of axes, with its preview. */
export function GroupPanel({ group }: Readonly<{ group: GroupId }>): React.JSX.Element {
  const keys = listGroupKeys(group, AXIS_SETTINGS);

  return (
    <Stack gap="lg">
      <GroupPreview group={group} />
      {group === 'type' && <TypeSections />}
      {group === 'shape' && <ShapeSections />}
      {group !== 'type' && group !== 'shape' && keys.map((key) => <AxisControl key={key} axisKey={key} />)}
    </Stack>
  );
}
