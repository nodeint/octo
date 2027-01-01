import { Button } from '@workspace/ds';
import { Accordion } from '@workspace/ds/accordion';
import { Guide } from '@workspace/ds/guide';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { AXIS_SETTINGS, listSectionKeys, type SectionId } from '../model';
import { AxisControl } from './axis-control';

/** One accordion section per group of axes. `defaultOpen` names the sections open at first. */
export function AxisSections<Id extends SectionId>({ sections, defaultOpen }: Readonly<{
  sections: readonly Readonly<{ id: Id, label: string }>[]
  defaultOpen: readonly Id[]
}>): React.JSX.Element {
  return (
    <Accordion.Root
      multiple
      defaultValue={[...defaultOpen]}
      gap="md"
    >
      {sections.map((section) => (
        <AxisSection key={section.id} id={section.id} label={section.label} />
      ))}
    </Accordion.Root>
  );
}

function AxisSection({ id, label }: Readonly<{ id: SectionId, label: string }>): React.JSX.Element {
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
