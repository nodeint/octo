import type { Row } from '@tanstack/react-table';
import { Box } from '@workspace/ds/box';
import { Card } from '@workspace/ds/card';
import { Checkbox } from '@workspace/ds/checkbox';
import type { DataTableFeatures } from '@workspace/ds/data-table';
import { Flex } from '@workspace/ds/flex';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { TextButton } from '@workspace/ds/text-button';

import type { User } from '../../model/user';
import { formatRelative } from '../../model/user-time';
import { type UserCommand, UserContextMenu } from '../../shared/user-actions';
import { RoleBadge, StatusBadge } from '../../shared/user-badges';
import { Highlighted, UserAvatar } from '../../shared/user-identity';

type UserCardProps = Readonly<{
  row: Row<DataTableFeatures, User>
  search: string
  now: number
  onCommand: (command: UserCommand, user: User) => void
}>;

/** One user as a card; a right click on it opens the same actions as the row menu of the table. */
export function UserCard({ row, search, now, onCommand }: UserCardProps): React.JSX.Element {
  const user = row.original;
  return (
    <UserContextMenu user={user} onCommand={onCommand}>
      <Card.Root>
        <Card.Header>
          <Box alignSelf='start'>
            <UserAvatar name={user.name} size="lg" />
          </Box>
          <Card.HeaderContent gap="md">
            <Stack gap="0">
              <Card.Title>
                <TextButton onClick={() => onCommand('view', user)}><Highlighted text={user.name} query={search} /></TextButton>
              </Card.Title>
              <Card.Description><Highlighted text={user.email} query={search} /></Card.Description>
            </Stack>
            <Flex gap="sm" align="center" wrap="wrap">
              <RoleBadge role={user.role} />
              <StatusBadge status={user.status} />
            </Flex>
          </Card.HeaderContent>
          <Card.HeaderAction orientation="vertical" align='center'>
            <Checkbox.Root
              aria-label={`Select ${user.name}`}
              checked={row.getIsSelected()}
              onCheckedChange={(checked) => row.toggleSelected(checked)}
            />
          </Card.HeaderAction>
        </Card.Header>
        <Card.Content>
        </Card.Content>
        <Card.Footer>
          <Text variant="body-sm" emphasis="subtle">
            {user.lastActiveAt === null ? 'Never signed in' : `Active ${formatRelative(user.lastActiveAt, now)}`}
          </Text>
        </Card.Footer>
      </Card.Root>
    </UserContextMenu>
  );
}
