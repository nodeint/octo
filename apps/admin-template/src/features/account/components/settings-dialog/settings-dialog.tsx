import { Dialog } from '@workspace/ds/dialog';
import { Float } from '@workspace/ds/float';
import { Icon } from '@workspace/ds/icon';
import { useMediaQuery } from '@workspace/ds/media-query';
import { Panel } from '@workspace/ds/panel';
import { Stack } from '@workspace/ds/stack';
import { Tabs } from '@workspace/ds/tabs';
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
        <Dialog.Popup size={isMobile ? 'full' : 'lg'} scroll="inside">
          <Dialog.Header>
            <Dialog.HeaderContent>
              <Dialog.Title>Account</Dialog.Title>
              <Dialog.Description>Manage your account settings.</Dialog.Description>
            </Dialog.HeaderContent>
          </Dialog.Header>
          <Panel.ScrollArea>
            <SettingsTabs user={user} section={shownSection} onSelect={select} isMobile={isMobile} />
          </Panel.ScrollArea>
          <Float placement="top-end" inside offset="sm">
            <Dialog.CloseButton><Icon name="x" /></Dialog.CloseButton>
          </Float>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

type SettingsTabsProps = Readonly<{
  user: User
  section: SettingsSectionId
  onSelect: (section: SettingsSectionId) => void
  isMobile: boolean
}>;

function SettingsTabs({ user, section, onSelect, isMobile }: SettingsTabsProps): React.JSX.Element {
  const orientation = isMobile ? 'horizontal' : 'vertical';
  return (
    <Tabs.Root orientation={orientation} value={section} onValueChange={(value: SettingsSectionId) => onSelect(value)}>
      {/* Inside the root, not its `render`: the root's `data-orientation` would override the stack's. */}
      <Stack orientation={isMobile ? 'vertical' : 'horizontal'} gap="lg" width="full" align={isMobile ? undefined : 'start'}>
        <Tabs.List fullWidth={isMobile}>
          <Tabs.Indicator />
          {SETTINGS_SECTION_IDS.map((id) => (
            <Tabs.Tab key={id} value={id}>
              {isMobile ? null : <Icon name={SETTINGS_SECTIONS[id].icon} />}
              {SETTINGS_SECTIONS[id].label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        <Stack flex={isMobile ? undefined : '1'} width="full">
          {SETTINGS_SECTION_IDS.map((id) => {
            const { Content } = SETTINGS_SECTIONS[id];
            return (
              <Tabs.Panel key={id} value={id}>
                <Content user={user} />
              </Tabs.Panel>
            );
          })}
        </Stack>
      </Stack>
    </Tabs.Root>
  );
}
