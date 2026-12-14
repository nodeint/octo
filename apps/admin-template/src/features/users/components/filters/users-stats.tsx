import { Card } from '@workspace/ds/card';
import { Grid } from '@workspace/ds/grid';
import { Text } from '@workspace/ds/text';
import { TextButton } from '@workspace/ds/text-button';

import { STATUS_LABELS, type UserStatus } from '../../model/user';
import type { UserCounts } from '../../model/user-query';

type StatKey = UserStatus | 'all';

const STATS: readonly { key: StatKey, label: string, description: string }[] = [
  { key: 'all', label: 'Total users', description: 'Everyone with an account' },
  { key: 'active', label: STATUS_LABELS.active, description: 'Signed in at least once' },
  { key: 'invited', label: STATUS_LABELS.invited, description: 'Waiting to accept' },
  { key: 'disabled', label: STATUS_LABELS.disabled, description: 'Blocked from signing in' },
];

function toActionLabel(stat: { key: StatKey, label: string }, isSelected: boolean): string {
  if (isSelected) {
    return 'Showing';
  }
  return stat.key === 'all' ? 'Show all' : `Show ${stat.label.toLowerCase()}`;
}

type UsersStatsProps = {
  counts: UserCounts
  selected: UserStatus | null
  onSelect: (status: UserStatus | null) => void
};

/** One tile per status; the button under each filters the list. */
export function UsersStats({ counts, selected, onSelect }: UsersStatsProps): React.JSX.Element {
  return (
    <Grid columns={{ base: 1, sm: 2, lg: 4 }} gap="md">
      {STATS.map((stat) => {
        const status = stat.key === 'all' ? null : stat.key;
        const isSelected = selected === status;
        return (
          <Card.Root key={stat.key} size="sm">
            <Card.Header>
              <Card.HeaderContent>
                <Card.Title>{stat.label}</Card.Title>
                <Card.Description>{stat.description}</Card.Description>
              </Card.HeaderContent>
            </Card.Header>
            <Card.Content>
              <Text variant="title-lg" numeric>{counts[stat.key]}</Text>
            </Card.Content>
            <Card.Footer>
              <TextButton aria-pressed={isSelected} onClick={() => onSelect(status)}>
                {toActionLabel(stat, isSelected)}
              </TextButton>
            </Card.Footer>
          </Card.Root>
        );
      })}
    </Grid>
  );
}
