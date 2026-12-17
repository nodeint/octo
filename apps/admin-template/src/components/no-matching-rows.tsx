import { Button } from '@workspace/ds/button';
import { Empty } from '@workspace/ds/empty';
import { Icon } from '@workspace/ds/icon';

type NoMatchingRowsProps = Readonly<{
  /** "No users match". */
  title: string
  onClear: () => void
}>;

/** What a list shows when its filters keep no row. */
export function NoMatchingRows({ title, onClear }: NoMatchingRowsProps): React.JSX.Element {
  return (
    <Empty.Root bordered={false} width="full" py="2xl">
      <Empty.Media size="md"><Icon name="search" /></Empty.Media>
      <Empty.Header>
        <Empty.Title>{title}</Empty.Title>
        <Empty.Description>Try a different search, or remove a filter.</Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <Button variant="outline" onClick={onClear}>Clear filters</Button>
      </Empty.Content>
    </Empty.Root>
  );
}
