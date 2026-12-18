import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Grid } from '@workspace/ds/grid';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { hiddenBoxArgTypes } from '../support/argtypes';

function Cell({ children, ...props }: Box.Props): React.JSX.Element {
  return (
    <Box
      {...props}
      radius="sm"
      variant="secondary"
      bordered
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '2.5rem', fontSize: '0.75rem' }}
    >
      {children}
    </Box>
  );
}

const { two, three, four, five, six } = Grid.COLUMN_COUNTS;
const COLUMN_OPTIONS = [1, two, three, four, five, six] as const;
const SIX = six;
const THREE = three;
const EIGHT = 8;
const GAPS = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'] as const;

function cells(count: number): React.JSX.Element[] {
  return Array.from({ length: count }, (_, i) => <Cell key={i}>{i + 1}</Cell>);
}

const meta = {
  title: 'Components/Grid',
  component: Grid,
  tags: ['autodocs'],
  argTypes: {
    ...hiddenBoxArgTypes,
    columns: {
      control: 'select',
      options: COLUMN_OPTIONS,
      description: 'Equal columns, or an object with a column count per breakpoint (`base`, `sm`, `md`, `lg`).',
    },
    gap: { control: 'select', options: GAPS, description: 'The space between cells. Default `md`.' },
  },
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        component:
          'A grid of equal columns, built on Box so every Box prop applies. Use it for card or tile layouts. '
          + 'Use Flex or Stack when the children size themselves along one axis.',
      },
    },
  },
} satisfies Meta<typeof Grid>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { columns: THREE, gap: 'md' },
  parameters: { docs: { description: { story: 'Six cells in a grid, with controls for the columns and gap.' } } },
  render: (args) => <Grid {...args}>{cells(SIX)}</Grid>,
};

export const Columns: Story = {
  parameters: { docs: { description: { story: 'Every column count from 1 to 6, captioned with its count.' } } },
  render: () => (
    <Stack gap="lg">
      {COLUMN_OPTIONS.map((columns) => (
        <Stack key={columns} gap="sm">
          <Text variant="caption">{`columns={${columns}}`}</Text>
          <Grid columns={columns}>{cells(columns)}</Grid>
        </Stack>
      ))}
    </Stack>
  ),
};

export const Gaps: Story = {
  parameters: { docs: { description: { story: 'Every gap step, smallest first, captioned with its name.' } } },
  render: () => (
    <Stack gap="lg">
      {GAPS.map((gap) => (
        <Stack key={gap} gap="sm">
          <Text variant="caption">{`gap="${gap}"`}</Text>
          <Grid columns={THREE} gap={gap}>{cells(THREE)}</Grid>
        </Stack>
      ))}
    </Stack>
  ),
};

export const Responsive: Story = {
  parameters: {
    docs: { description: { story: 'Pass an object to set a column count per breakpoint (`base`, `sm`, `md`, `lg`).' } },
  },
  render: () => <Grid columns={{ base: 1, sm: 2, md: THREE, lg: 4 }}>{cells(EIGHT)}</Grid>,
};

const SPANS = [1, two, three, four, five, six, 'full'] as const;

export const Spans: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Every `Grid.Item` span, 1 to 6 and `full`, in a six column grid, then the default span and a Box prop.',
      },
    },
  },
  render: () => (
    <Stack gap="lg">
      {SPANS.map((span) => (
        <Stack key={span} gap="sm">
          <Text variant="caption">{`span={${typeof span === 'number' ? span : `'${span}'`}}`}</Text>
          <Grid columns={SIX}>
            <Grid.Item span={span} render={<Cell />}>{span}</Grid.Item>
            {span === 'full' ? null : cells(SIX - span)}
          </Grid>
        </Stack>
      ))}
      <Stack gap="sm">
        <Text variant="caption">default span with render, then span 2 with Box props</Text>
        <Grid columns={THREE}>
          <Grid.Item render={<Cell />}>default</Grid.Item>
          <Grid.Item span={2} radius="sm" variant="secondary" bordered>Box props</Grid.Item>
        </Grid>
      </Stack>
    </Stack>
  ),
};

export const ResponsiveSpans: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A span per breakpoint: the first item spans 1 column at `base`, 2 at `sm`, 3 at `md` and the full row at `lg`.',
      },
    },
  },
  render: () => (
    <Grid columns={{ base: 1, sm: 2, md: THREE, lg: SIX }}>
      <Grid.Item span={{ base: 1, sm: 2, md: THREE, lg: 'full' }} render={<Cell />}>
        base 1, sm 2, md 3, lg full
      </Grid.Item>
      {cells(SIX)}
    </Grid>
  ),
};
