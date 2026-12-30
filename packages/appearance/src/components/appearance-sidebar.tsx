import { Button } from '@workspace/ds/button';
import { Dot } from '@workspace/ds/dot';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { LightModeToggle } from '@workspace/ds/light-mode-toggle';
import { Scrollable } from '@workspace/ds/scrollable';
import { Separator } from '@workspace/ds/separator';
import { Sidebar } from '@workspace/ds/sidebar';
import { Tabs } from '@workspace/ds/tabs';
import { useTheme } from '@workspace/ds/theme-provider';
import * as React from 'react';

import { AXIS_SETTINGS, clearAxes, type GroupId, GROUPS, hasChanges, listGroupKeys } from '../model';
import { GroupPanel } from './group-panel';
import { ControlGroup } from '@workspace/ds';

/** The right sidebar that changes the look of the app. Its `Sidebar.Provider` owns whether it is open. */
export function AppearanceSidebar(): React.JSX.Element {
  const { resolved, setMode, appearance, setAppearance, resetAppearance } = useTheme();
  const [groupId, setGroupId] = React.useState<GroupId>(GROUPS[0].id);
  const activeGroup = GROUPS.find((group) => group.id === groupId) ?? GROUPS[0];
  const activeKeys = listGroupKeys(activeGroup.id, AXIS_SETTINGS);

  return (
    <Sidebar.Root
      side="right"
      label="Customize appearance"
      glass
    >
      <Sidebar.Header>
        <Sidebar.HeaderContent>
          <Sidebar.HeaderTitle>Customize</Sidebar.HeaderTitle>
        </Sidebar.HeaderContent>
        <Sidebar.HeaderAction>
          <ControlGroup.Root layout="separated" size="sm">
            <LightModeToggle value={resolved} onValueChange={setMode} />
            <ControlGroup.Separator orientation="vertical" />
            <Button variant="ghost" shape="icon" aria-label="Reset all" onClick={resetAppearance}>
              <Icon name="rotate-ccw" />
            </Button>
            <Sidebar.Trigger variant="subtle" aria-label="Close customize panel"><Icon name="x" /></Sidebar.Trigger>
          </ControlGroup.Root>
        </Sidebar.HeaderAction>
      </Sidebar.Header>
      <Tabs.Root
        value={groupId}
        onValueChange={setGroupId}
        render={<Flex direction="column" align="stretch" grow="1" basis="0" overflow="hidden" />}
      >
        <Tabs.ListFrame layout="line" size="sm">
          <Scrollable.Arrow edge="start"><Icon name="chevron-left" size="sm" /></Scrollable.Arrow>
          <Scrollable.Viewport
            render={(
              <Tabs.List layout="line" size="sm">
                <Tabs.Indicator />
                {GROUPS.map((group) => (
                  <Tabs.Tab key={group.id} value={group.id}>
                    {group.label}
                    {hasChanges(appearance, listGroupKeys(group.id, AXIS_SETTINGS)) && (
                      <Dot size="xs" role="img" aria-label="Changed" />
                    )}
                  </Tabs.Tab>
                ))}
              </Tabs.List>
            )}
          />
          <Scrollable.Arrow edge="end"><Icon name="chevron-right" size="sm" /></Scrollable.Arrow>
        </Tabs.ListFrame>
        <Sidebar.Content>
          {GROUPS.map((group) => (
            <Tabs.Panel key={group.id} value={group.id}>
              <GroupPanel group={group.id} />
            </Tabs.Panel>
          ))}
        </Sidebar.Content>
      </Tabs.Root>
      <Sidebar.Footer>
        <Button
          variant="outline"
          flex="1"
          disabled={!hasChanges(appearance, activeKeys)}
          onClick={() => setAppearance(clearAxes(activeKeys))}
        >
          {`Reset ${activeGroup.label.toLowerCase()}`}
        </Button>
      </Sidebar.Footer>
      <Sidebar.Rail />
    </Sidebar.Root>
  );
}
