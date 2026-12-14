import { Box } from '@workspace/ds/box';
import { Card } from '@workspace/ds/card';
import { Dot } from '@workspace/ds/dot';
import { Grid } from '@workspace/ds/grid';
import { Header } from '@workspace/ds/header';
import { Text } from '@workspace/ds/text';

import { STATUS_LABELS } from '../../model/user';
import type { UserCounts } from '../../model/user-query';
import { STATUS_TONES,type StatusKey } from '../../shared/user-status';

const STATS: readonly { key: StatusKey, label: string, description: string }[] = [
  { key: 'all', label: 'Total users', description: 'Everyone with an account' },
  { key: 'active', label: STATUS_LABELS.active, description: 'Signed in at least once' },
  { key: 'invited', label: STATUS_LABELS.invited, description: 'Waiting to accept' },
  { key: 'disabled', label: STATUS_LABELS.disabled, description: 'Blocked from signing in' },
];

type UsersStatsProps = {
  counts: UserCounts
};

/** One tile per status. */
export function UsersStats({ counts }: UsersStatsProps): React.JSX.Element {
  return (
    <Grid columns={{ base: 1, sm: 2, lg: 4 }} gap="md">
      {STATS.map((stat) => {
        return (
          <Card.Root key={stat.key} size="md">
            <Card.Header>
              <Header.Icon>
                <Dot tone={STATUS_TONES[stat.key]} />
              </Header.Icon>
              <Card.HeaderContent>
                <Card.Title>{stat.label}</Card.Title>
                <Card.Description>{stat.description}</Card.Description>
                <Box>
                  <Text variant="title-lg" numeric>{counts[stat.key]}</Text>
                </Box>
              </Card.HeaderContent>
            </Card.Header>
          </Card.Root>
        );
      })}
    </Grid>
  );
}
