import { Card } from '@workspace/ds/card';
import { Flex } from '@workspace/ds/flex';
import { Skeleton } from '@workspace/ds/skeleton';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

/** Stands in for one `UserCard` while the first page of users loads. */
export function UserCardSkeleton(): React.JSX.Element {
  return (
    <Card.Root>
      <Card.Header>
        <Skeleton shape="circle" size="lg" alignSelf="start" />
        <Card.HeaderContent gap="md">
          <Stack gap="0">
            <Card.Title><Skeleton shape="text" chars={12} /></Card.Title>
            <Card.Description><Skeleton shape="text" chars={20} /></Card.Description>
          </Stack>
          <Flex gap="sm" align="center">
            <Skeleton size="xs" style={{ width: '4rem' }} />
            <Skeleton size="xs" style={{ width: '4rem' }} />
          </Flex>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content>
      </Card.Content>
      <Card.Footer>
        <Text variant="body-sm"><Skeleton shape="text" chars={14} /></Text>
      </Card.Footer>
    </Card.Root>
  );
}
