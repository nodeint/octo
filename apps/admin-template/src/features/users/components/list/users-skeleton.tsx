import { Flex } from '@workspace/ds/flex';
import { Skeleton } from '@workspace/ds/skeleton';
import { Stack } from '@workspace/ds/stack';

const PLACEHOLDER_ROWS = Array.from({ length: 8 }, (_, index) => index);

/** Stands in for the cards while the first page of users loads; the table has its own placeholder rows. */
export function UsersSkeleton(): React.JSX.Element {
  return (
    <Stack gap="md" aria-busy="true" aria-label="Loading users">
      {PLACEHOLDER_ROWS.map((row) => (
        <Flex key={row} gap="md" align="center">
          <Skeleton shape="circle" size="lg" />
          <Stack gap="xs" flex="1">
            <Skeleton size="sm" style={{ width: '30%' }} />
            <Skeleton size="sm" style={{ width: '45%' }} />
          </Stack>
          <Skeleton size="md" style={{ width: '5rem' }} />
        </Flex>
      ))}
    </Stack>
  );
}
