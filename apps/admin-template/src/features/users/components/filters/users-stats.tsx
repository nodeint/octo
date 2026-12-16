import { Box } from '@workspace/ds/box';
import { Card } from '@workspace/ds/card';
import { Dot } from '@workspace/ds/dot';
import { Flex } from '@workspace/ds/flex';
import { Grid } from '@workspace/ds/grid';
import { Header } from '@workspace/ds/header';
import { Skeleton } from '@workspace/ds/skeleton';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { STATUS_LABELS } from '../../model/user';
import type { UserCounts } from '../../model/user-query';
import { STATUS_TONES,type StatusKey } from '../../shared/user-status';

const STATS: readonly { key: StatusKey, label: string, shortLabel?: string, description: string }[] = [
  { key: 'all', label: 'Total users', shortLabel: 'Total', description: 'Everyone with an account' },
  { key: 'active', label: STATUS_LABELS.active, description: 'Signed in at least once' },
  { key: 'invited', label: STATUS_LABELS.invited, description: 'Waiting to accept' },
  { key: 'disabled', label: STATUS_LABELS.disabled, description: 'Blocked from signing in' },
];

/** A narrow cell fits about five digits, so larger counts are abbreviated. */
const COMPACT_COUNT = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });

type UsersStatsProps = {
  /** `null` until the first load finishes. */
  counts: UserCounts | null
};

/** Every status in one row, so a narrow viewport keeps its height for the list. */
function UsersStatsStrip({ counts }: Pick<UsersStatsProps, 'counts'>): React.JSX.Element {
  return (
    <Card.Root size="md" py="sm" hideFrom="sm">
      <Grid columns={4} gap={0} py="sm" aria-busy={counts === null}>
        {STATS.map((stat, index) => {
          return (
            <Stack key={stat.key} gap="xxs" align="center" px="xxs" bordered={index > 0 && 'start'}>
              <Text variant="title-md" numeric>
                {counts === null ? <Skeleton shape="text" chars={2} /> : COMPACT_COUNT.format(counts[stat.key])}
              </Text>
              <Flex align="center" gap="xs" maxWidth="full">
                <Dot tone={STATUS_TONES[stat.key]} />
                <Text variant="caption" overflow="truncate">{stat.shortLabel ?? stat.label}</Text>
              </Flex>
            </Stack>
          );
        })}
      </Grid>
    </Card.Root>
  );
}

function UsersStatsTiles({ counts }: UsersStatsProps): React.JSX.Element {
  return (
    <Grid columns={{ base: 2, lg: 4 }} gap="md" hideBelow="sm" aria-busy={counts === null}>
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
                  <Text variant="title-lg" numeric>{counts === null ? <Skeleton shape="text" chars={2} /> : counts[stat.key]}</Text>
                </Box>
              </Card.HeaderContent>
            </Card.Header>
          </Card.Root>
        );
      })}
    </Grid>
  );
}

/**
 * One tile per status, or one compact row on a narrow viewport. Both are rendered and CSS shows one, so the server
 * markup is right before the viewport is known.
 */
export function UsersStats({ counts }: UsersStatsProps): React.JSX.Element {
  return (
    <>
      <UsersStatsStrip counts={counts} />
      <UsersStatsTiles counts={counts} />
    </>
  );
}
