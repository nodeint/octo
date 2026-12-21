import { Avatar } from '@workspace/ds/avatar';
import { Card } from '@workspace/ds/card';
import { Flex } from '@workspace/ds/flex';
import { Grid } from '@workspace/ds/grid';
import { Item } from '@workspace/ds/item';
import { LinkButton } from '@workspace/ds/link-button';
import { Skeleton } from '@workspace/ds/skeleton';

type ListCardProps = Readonly<{
  title: string
  description: string
  span: Grid.Span | Grid.ResponsiveSpan
  /** The most rows the list shows. Used with `rowRem` to hold the list's height. */
  rows?: number
  /**
   * The height, in rem, of the tallest row. When set with `rows`, the list keeps room for that many in every state.
   * Leave it out to let the card be as tall as its content.
   */
  rowRem?: number
  /** The rows. Put them in {@link ListRows}. */
  children: React.ReactNode
  /** Links under the list. */
  footer?: React.ReactNode
}>;

/** A card around a list of rows, in the grid. With `rows` and `rowRem` it holds the height of a full list. */
export function ListCard(props: ListCardProps): React.JSX.Element {
  const { title, description, span, rows, rowRem, children, footer } = props;
  const minHeight = rows === undefined || rowRem === undefined ? undefined : `${rows * rowRem}rem`;
  return (
    <Grid.Item span={span} render={<Card.Root size="md" />}>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>{title}</Card.Title>
          <Card.Description>{description}</Card.Description>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content flex="1" bleed={['x', 'bottom']} style={{ minHeight }}>{children}</Card.Content>
      {footer === undefined ? null : <Card.Footer>{footer}</Card.Footer>}
    </Grid.Item>
  );
}

const CHARS_TITLE = 14;
const CHARS_DESCRIPTION = 20;

/** A row with the shape of a ready one: a mark, a title and a line under it. */
function RowSkeleton(): React.JSX.Element {
  return (
    <Item.Root>
      <Avatar.Root><Skeleton shape="circle" /></Avatar.Root>
      <Item.Content>
        <Item.Title><Skeleton shape="text" chars={CHARS_TITLE} /></Item.Title>
        <Item.Description><Skeleton shape="text" chars={CHARS_DESCRIPTION} /></Item.Description>
      </Item.Content>
    </Item.Root>
  );
}

type RowsProps = Readonly<{ label: string, children: React.ReactNode }>;

/** Rows in one list with no border of their own, since the card has one. */
export function ListRows({ label, children }: RowsProps): React.JSX.Element {
  return <Item.Group radius='0' bordered={false} aria-label={label}>{children}</Item.Group>;
}

/** What a list says when it has no rows. It is as tall as one row; the fillers hold the rest of the height. */
export function ListEmptyText({ label, children }: { label: string, children: React.ReactNode }): React.JSX.Element {
  return (
    <ListRows label={label}>
      <Item.Root>
        <Item.Content>
          <Item.Title aria-hidden>{'\u00a0'}</Item.Title>
          <Item.Description>{children}</Item.Description>
        </Item.Content>
      </Item.Root>
    </ListRows>
  );
}

function FooterSkeleton({ lines }: { lines: number }): React.JSX.Element {
  return (
    <Flex direction="column" align="flex-start" gap="xs">
      {Array.from({ length: lines }, (_, index) => (
        <LinkButton key={index} aria-disabled="true"><Skeleton shape="text" chars={CHARS_TITLE} /></LinkButton>
      ))}
    </Flex>
  );
}

type ListCardSkeletonProps = Readonly<{
  title: string
  description: string
  span: Grid.Span | Grid.ResponsiveSpan
  rows: number
  rowRem?: number
  /** Lines of links under the list, so the card is as tall as it will be. */
  footerLines?: number
}>;

/** The card before its data arrives, with the rows and the footer it will have. */
export function ListCardSkeleton(props: ListCardSkeletonProps): React.JSX.Element {
  const { title, description, span, rows, rowRem, footerLines = 0 } = props;
  return (
    <ListCard
      title={title}
      description={description}
      span={span}
      rows={rows}
      rowRem={rowRem}
      footer={footerLines === 0 ? undefined : <FooterSkeleton lines={footerLines} />}
    >
      <ListRows label={`${title}, loading`}>
        {Array.from({ length: rows }, (_, index) => <RowSkeleton key={index} />)}
      </ListRows>
    </ListCard>
  );
}
