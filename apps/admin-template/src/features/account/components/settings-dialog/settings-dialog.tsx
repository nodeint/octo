import { Dialog } from '@workspace/ds/dialog';
import { Flex } from '@workspace/ds/flex';
import { Float } from '@workspace/ds/float';
import { Icon } from '@workspace/ds/icon';
import { useMediaQuery } from '@workspace/ds/media-query';
import { Panel } from '@workspace/ds/panel';
import { Sidebar } from '@workspace/ds/sidebar';
import { Stack } from '@workspace/ds/stack';
import { Tabs } from '@workspace/ds/tabs';
import { Text } from '@workspace/ds/text';
import * as React from 'react';

import type { User } from '../../../users/model/user';
import { useSettingsDialog } from '../../hooks/use-settings-dialog';
import { SETTINGS_SECTION_IDS, type SettingsSectionId } from '../../model/settings-location';
import { SETTINGS_SECTIONS } from './settings-sections';

const MOBILE_QUERY = '(width < 40rem)';

/** The account settings of the signed-in user, open whenever the URL hash names one of its sections. */
export function SettingsDialog({ user }: { user: User }): React.JSX.Element {
  const { section, select, close } = useSettingsDialog();
  const isMobile = useMediaQuery(MOBILE_QUERY);
  // A closed dialog keeps its last section, so the content does not change while it animates out.
  const [shownSection, setShownSection] = React.useState<SettingsSectionId>('profile');
  if (section !== null && section !== shownSection) {
    setShownSection(section);
  }

  return (
    <Dialog.Root open={section !== null} onOpenChange={(isOpen) => (isOpen ? undefined : close())}>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup
          size={isMobile ? 'full' : 'xl'}
          scroll="inside"
          // The sidebar reaches the edges of the popup, so on desktop each column pads itself.
          render={isMobile ? undefined : <Panel.Root tone="base" emphasis="surface-elevate" px="0" py="0" />}
        >
          {isMobile
            ? <MobileSettings user={user} section={shownSection} onSelect={select} />
            : <DesktopSettings user={user} section={shownSection} onSelect={select} />}
          <Float placement="top-end" inside offset="sm">
            <Dialog.CloseButton><Icon name="x" /></Dialog.CloseButton>
          </Float>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

type SettingsViewProps = Readonly<{
  user: User
  section: SettingsSectionId
  onSelect: (section: SettingsSectionId) => void
}>;

function DesktopSettings({ user, section, onSelect }: SettingsViewProps): React.JSX.Element {
  const { label, Content } = SETTINGS_SECTIONS[section];
  return (
    <Flex flex="fill" align="stretch" overflow="hidden">
      <Sidebar.Provider>
        <Sidebar.Root label="Account settings" shadow="none" width='md' p="lg" gap="sm">
          <Sidebar.Header>
            <Sidebar.HeaderContent>
              <Dialog.Title
                render={<Text variant="title-md" />}
              >Account</Dialog.Title>
              <Dialog.Description>Manage your account settings.</Dialog.Description>
            </Sidebar.HeaderContent>
          </Sidebar.Header>
          <Sidebar.Content>
            <Sidebar.Menu aria-label="Account settings">
              {SETTINGS_SECTION_IDS.map((id) => (
                <Sidebar.MenuItem key={id} selected={id === section}>
                  <Sidebar.Button>
                    <Sidebar.MenuIcon name={SETTINGS_SECTIONS[id].icon} />
                    <Sidebar.ButtonTrigger
                      aria-current={id === section ? 'page' : undefined}
                      onClick={() => onSelect(id)}
                    >
                      <Sidebar.ButtonLabel>{SETTINGS_SECTIONS[id].label}</Sidebar.ButtonLabel>
                    </Sidebar.ButtonTrigger>
                  </Sidebar.Button>
                </Sidebar.MenuItem>
              ))}
            </Sidebar.Menu>
          </Sidebar.Content>
        </Sidebar.Root>
      </Sidebar.Provider>
      <Panel.Root flex="fill" radius="0" bordered={false} shadow="none" tone="base" emphasis="surface-elevate" p="lg" gap="md">
        <Panel.Header>
          <Panel.HeaderContent>
            <Panel.HeaderTitle>{label}</Panel.HeaderTitle>
          </Panel.HeaderContent>
        </Panel.Header>
        <Panel.ScrollArea key={section}>
          <Content user={user} />
        </Panel.ScrollArea>
      </Panel.Root>
    </Flex>
  );
}

function MobileSettings({ user, section, onSelect }: SettingsViewProps): React.JSX.Element {
  return (
    <>
      <Dialog.Header>
        <Dialog.HeaderContent>
          <Dialog.Title>Account</Dialog.Title>
          <Dialog.Description>Manage your account settings.</Dialog.Description>
        </Dialog.HeaderContent>
      </Dialog.Header>
      <Panel.ScrollArea>
        <Tabs.Root value={section} onValueChange={(value: SettingsSectionId) => onSelect(value)}>
          {/* Inside the root, not its `render`: the root's `data-orientation` would override the stack's. */}
          <Stack gap="lg" width="full">
            <Tabs.List fullWidth>
              <Tabs.Indicator />
              {SETTINGS_SECTION_IDS.map((id) => (
                <Tabs.Tab key={id} value={id}>{SETTINGS_SECTIONS[id].label}</Tabs.Tab>
              ))}
            </Tabs.List>
            {SETTINGS_SECTION_IDS.map((id) => {
              const { Content } = SETTINGS_SECTIONS[id];
              return (
                <Tabs.Panel key={id} value={id}>
                  <Content user={user} />
                </Tabs.Panel>
              );
            })}
          </Stack>
        </Tabs.Root>
      </Panel.ScrollArea>
    </>
  );
}
