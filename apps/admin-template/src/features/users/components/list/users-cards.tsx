import { Box } from '@workspace/ds/box';
import { Card } from '@workspace/ds/card';
import { Checkbox } from '@workspace/ds/checkbox';
import { Flex } from '@workspace/ds/flex';
import { Grid } from '@workspace/ds/grid';
import { Text } from '@workspace/ds/text';
import { TextButton } from '@workspace/ds/text-button';

import type { User } from '../../model/user';
import { formatRelative } from '../../model/user-time';
import { UserActionsMenu, type UserCommand, UserContextMenu } from '../../shared/user-actions';
import { RoleBadge, StatusBadge } from '../../shared/user-badges';
import { Highlighted, UserAvatar } from '../../shared/user-identity';

type UsersCardsProps = {
  rows: readonly User[]
  search: string
  now: number
  selectedIds: ReadonlySet<string>
  onToggleSelected: (id: string, isSelected: boolean) => void
  onCommand: (command: UserCommand, user: User) => void
};

/** The users as a grid of cards; a right click on a card opens the same actions as its menu. */
export function UsersCards(props: UsersCardsProps): React.JSX.Element {
  const { rows, search, now, selectedIds, onToggleSelected, onCommand } = props;
  return (
    <Grid columns={{ base: 1, sm: 2, lg: 3 }} gap="md">
      {rows.map((user) => (
        <UserContextMenu key={user.id} user={user} onCommand={onCommand}>
          <Box>
            <Card.Root>
              <Card.Header>
                <Flex gap="md" align="center">
                  <Checkbox.Root
                    aria-label={`Select ${user.name}`}
                    checked={selectedIds.has(user.id)}
                    onCheckedChange={(checked) => onToggleSelected(user.id, checked)}
                  />
                  <UserAvatar name={user.name} size="lg" />
                </Flex>
                <Card.HeaderContent>
                  <Card.Title>
                    <TextButton onClick={() => onCommand('view', user)}><Highlighted text={user.name} query={search} /></TextButton>
                  </Card.Title>
                  <Card.Description><Highlighted text={user.email} query={search} /></Card.Description>
                </Card.HeaderContent>
                <Card.HeaderAction>
                  <UserActionsMenu user={user} onCommand={onCommand} />
                </Card.HeaderAction>
              </Card.Header>
              <Card.Content>
                <Flex gap="sm" align="center" wrap="wrap">
                  <RoleBadge role={user.role} />
                  <StatusBadge status={user.status} />
                </Flex>
              </Card.Content>
              <Card.Footer>
                <Text variant="body-sm" emphasis="subtle">
                  {user.lastActiveAt === null ? 'Never signed in' : `Active ${formatRelative(user.lastActiveAt, now)}`}
                </Text>
              </Card.Footer>
            </Card.Root>
          </Box>
        </UserContextMenu>
      ))}
    </Grid>
  );
}
