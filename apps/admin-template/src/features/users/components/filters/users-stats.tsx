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
  isNarrow: boolean
};

/** As tall as a line of the text it stands in, so the tiles keep their height when the counts arrive. */
function CountSkeleton(): React.JSX.Element {
  return <Skeleton shape="text" render={<span />} style={{ display: 'inline-block', width: '2.5ch' }} />;
}

/** Every status in one row, so a narrow viewport keeps its height for the list. */
function UsersStatsStrip({ counts }: Pick<UsersStatsProps, 'counts'>): React.JSX.Element {
  return (
    <Card.Root size="md" py="sm">
      <Grid columns={4} gap={0} py="sm">
        {STATS.map((stat, index) => {
          return (
            <Stack key={stat.key} gap="xxs" align="center" px="xxs" bordered={index > 0 && 'start'}>
              <Text variant="title-md" numeric>
                {counts === null ? <CountSkeleton /> : COMPACT_COUNT.format(counts[stat.key])}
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

/** One tile per status, or one compact row on a narrow viewport. */
export function UsersStats({ counts, isNarrow }: UsersStatsProps): React.JSX.Element {
  if (isNarrow) {
    return <UsersStatsStrip counts={counts} />;
  }

  return (
    <Grid columns={{ base: 2, lg: 4 }} gap="md">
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
                  <Text variant="title-lg" numeric>{counts === null ? <CountSkeleton /> : counts[stat.key]}</Text>
                </Box>
              </Card.HeaderContent>
            </Card.Header>
          </Card.Root>
        );
      })}
    </Grid>
  );
}
