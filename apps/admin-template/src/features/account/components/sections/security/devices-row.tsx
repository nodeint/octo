import { Badge } from '@workspace/ds/badge';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { Media } from '@workspace/ds/media';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import type { ActiveDevice } from '../../../../users/model/user';
import { RowMenu } from '../shared/row-menu';
import { SectionRow, SectionValue } from '../shared/section-row';
import { formatTime } from './format-time';
import type { SecurityEdit } from './security-editor';

type DevicesRowProps = Readonly<{
  devices: readonly ActiveDevice[]
  isMobile: boolean
  onEdit: (edit: SecurityEdit) => void
}>;

export function DevicesRow({ devices, isMobile, onEdit }: DevicesRowProps): React.JSX.Element {
  return (
    <SectionRow label="Active devices" isMobile={isMobile}>
      {devices.map((device) => (
        <SectionValue
          key={device.id}
          action={device.isCurrent
            ? undefined
            : (
              <RowMenu label={`Actions for ${device.name}`}>
                <DropdownMenu.Item variant="destructive" onClick={() => onEdit({ kind: 'sign-out-device', device })}>
                  Sign out of device
                </DropdownMenu.Item>
              </RowMenu>
            )}
        >
          <Media aria-hidden alignSelf="start">
            <Icon name="laptop" />
          </Media>
          <Stack gap="0" flex="1" minWidth="0">
            <Stack orientation="horizontal" align="center" gap="sm">
              <Text variant="body">{device.name}</Text>
              {device.isCurrent && <Badge variant="outline">This device</Badge>}
            </Stack>
            <Text variant="body-sm" emphasis="muted" overflow="break">{device.client}</Text>
            <Text variant="body-sm" emphasis="muted" overflow="break">{device.location}</Text>
            <Text variant="body-sm" emphasis="muted">{formatTime(device.lastActiveAt)}</Text>
          </Stack>
        </SectionValue>
      ))}
    </SectionRow>
  );
}
