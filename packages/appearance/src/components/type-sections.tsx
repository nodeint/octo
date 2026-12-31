import { Button } from '@workspace/ds';
import { Accordion } from '@workspace/ds/accordion';
import { Guide } from '@workspace/ds/guide';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { AXIS_SETTINGS, listSectionKeys, TYPE_SECTIONS, type TypeSectionId } from '../model';
import { AxisControl } from './axis-control';

/** The Type group: one accordion section each for heading, content and mono axes. */
export function TypeSections(): React.JSX.Element {
  return (
    <Accordion.Root
      multiple
      defaultValue={['content']}
      gap="md"
    >
      {TYPE_SECTIONS.map((section) => (
        <TypeSection key={section.id} id={section.id} label={section.label} />
      ))}
    </Accordion.Root>
  );
}

function TypeSection({ id, label }: Readonly<{ id: TypeSectionId, label: string }>): React.JSX.Element {
  return (
    <Accordion.Item
      value={id}
      gap="xs"
    >
      <Accordion.Header>
        <Accordion.Trigger
          render={<Button variant="base" size="sm"/>}
        >
          <Guide.Anchor>
            <Accordion.Icon />
          </Guide.Anchor>
          <Text variant="label">
            {label}
          </Text>
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Panel>
        <Accordion.Guide>
          <Stack gap="lg" py="md">
            {listSectionKeys(id, AXIS_SETTINGS).map((key) => <AxisControl key={key} axisKey={key} />)}
          </Stack>
        </Accordion.Guide>
      </Accordion.Panel>
    </Accordion.Item>
  );
}
