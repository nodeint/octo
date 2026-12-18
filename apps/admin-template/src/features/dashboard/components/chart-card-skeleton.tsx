import { Card } from '@workspace/ds/card';
import type { Chart } from '@workspace/ds/chart';
import { Grid } from '@workspace/ds/grid';
import { Skeleton } from '@workspace/ds/skeleton';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

type ChartCardSkeletonProps = Readonly<{
  title: string
  /** The height of the chart it stands for, so nothing jumps when the data arrives. */
  height: Chart.Root.Height
  span: Grid.Span | Grid.ResponsiveSpan
  /** The text under the title. It does not depend on the data, so the skeleton wraps like the card. */
  description: string
  /** Controls that work before the data arrives. */
  action?: React.ReactNode
  /** Rows of the list under the chart, for a card that has one. */
  listRows?: number
}>;

export function ChartCardSkeleton(props: ChartCardSkeletonProps): React.JSX.Element {
  const { title, height, span, description, action, listRows = 0 } = props;
  return (
    <Grid.Item span={span} render={<Card.Root size="md" />}>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>{title}</Card.Title>
          <Card.Description>{description}</Card.Description>
        </Card.HeaderContent>
        {action === undefined ? null : <Card.HeaderAction>{action}</Card.HeaderAction>}
      </Card.Header>
      <Card.Content>
        <Stack gap="md">
          <Skeleton height={height} />
          {listRows === 0
            ? null
            : (
                <Stack gap="xs">
                  {Array.from({ length: listRows }, (_, index) => (
                    <Text key={index} variant="body-sm"><Skeleton shape="text" chars={24} /></Text>
                  ))}
                </Stack>
              )}
        </Stack>
      </Card.Content>
    </Grid.Item>
  );
}
