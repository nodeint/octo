import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Grid, GRID_COLUMN_COUNTS } from '@workspace/ds/grid';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { hiddenBoxArgTypes } from '../support/argtypes';

function Cell({ children }: { children?: React.ReactNode }): React.JSX.Element {
  return (
    <Box
      radius="sm"
      variant="secondary"
      bordered
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '2.5rem', fontSize: '0.75rem' }}
    >
      {children}
    </Box>
  );
}

const { two, three, four, five, six } = GRID_COLUMN_COUNTS;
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
