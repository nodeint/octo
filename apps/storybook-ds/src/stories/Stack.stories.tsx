import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { hiddenBoxArgTypes } from '../support/argtypes';
import { Captioned, Matrix } from '../support/matrix';

const ALIGNS = ['start', 'center', 'end'] as const;
const ORIENTATIONS = ['vertical', 'horizontal'] as const;
const GAPS = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'] as const;

function Block(
  { children, width, height = '2rem' }: { children?: React.ReactNode; width?: string; height?: string },
): React.JSX.Element {
  return (
    <Box
      radius="sm"
      variant="secondary"
      bordered
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width, height, fontSize: '0.75rem' }}
    >
      {children}
    </Box>
  );
}

const meta = {
  title: 'Components/Stack',
  component: Stack,
  tags: ['autodocs'],
  argTypes: {
    ...hiddenBoxArgTypes,
    orientation: {
      control: 'inline-radio',
      options: ORIENTATIONS,
      description: 'The axis the children run along. Default `vertical`.',
    },
    gap: { control: 'select', options: GAPS, description: 'The space between children. Default `md`.' },
    wrap: { control: 'boolean', description: 'Lets children wrap onto the next line when they do not fit.' },
    align: {
      control: 'inline-radio',
      options: [undefined, ...ALIGNS],
      description: 'Alignment along the cross axis. Defaults to stretch when vertical and center when horizontal.',
    },
    variant: {
      control: 'select',
      options: [undefined, 'primary', 'secondary', 'destructive', 'outline', 'plain', 'subtle', 'success', 'warning', 'info'],
      description: 'A Box paint preset.',
    },
    radius: { control: 'select', options: [undefined, 'xs', 'sm', 'md', 'lg'], description: 'A Box corner radius.' },
    bordered: { control: 'boolean', description: 'A Box border.' },
    borderWidth: {
      control: 'inline-radio',
      options: [undefined, '0', 'thin', 'thick'],
      description: 'A Box border width.',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A row or column of children with one gap, built on Box. Use it for most simple layouts. '
          + 'Use Flex for full control of justification, or Grid for equal columns.',
      },
    },
  },
} satisfies Meta<typeof Stack>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { gap: 'md' },
  parameters: { storyWidth: 'md', docs: { description: { story: 'Three blocks stacked vertically, with controls for the stack.' } } },
  render: (args) => (
    <Stack {...args}>
      <Block>1</Block>
      <Block>2</Block>
      <Block>3</Block>
    </Stack>
  ),
};

export const Orientations: Story = {
  parameters: { docs: { description: { story: 'The two orientations: `vertical` (default) and `horizontal`.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="2xl" align="start">
      {ORIENTATIONS.map((orientation) => (
        <Captioned key={orientation} caption={`orientation="${orientation}"`}>
          <Stack orientation={orientation} gap="md">
            <Block width="4rem">1</Block>
            <Block width="4rem">2</Block>
            <Block width="4rem">3</Block>
          </Stack>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Alignments: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Every `align` value in both orientations, where children center on the cross axis unless `align` says otherwise.',
      },
    },
  },
  render: () => (
    <Matrix rows={ORIENTATIONS} columns={ALIGNS}>
      {(orientation, align) => (
        <Stack orientation={orientation} align={align}>
          <Block width="4rem">{align}</Block>
          <Block width="6rem" height={orientation === 'vertical' ? '2rem' : '3.5rem'} />
          <Block width="2rem" height={orientation === 'vertical' ? '2rem' : '1.5rem'} />
        </Stack>
      )}
    </Matrix>
  ),
};

export const Gaps: Story = {
  parameters: {
    docs: { description: { story: 'Every gap step, smallest first, in both orientations.' } },
  },
  render: () => (
    <Stack gap="xl">
      {ORIENTATIONS.map((orientation) => (
        <Stack key={orientation} gap="sm">
          <Text variant="caption">{orientation}</Text>
          <div
            style={{
              display: 'flex',
              flexDirection: orientation === 'vertical' ? 'row' : 'column',
              gap: '1.5rem',
              alignItems: 'flex-start',
            }}
          >
            {GAPS.map((gap) => (
              <Stack key={gap} orientation={orientation} gap={gap}>
                <Block width="2.5rem">{gap}</Block>
                <Block width="2.5rem" />
                <Block width="2.5rem" />
              </Stack>
            ))}
          </div>
        </Stack>
      ))}
    </Stack>
  ),
};

export const Wrapping: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'Children wrap onto the next line when `wrap` is set and they do not fit the width.' } },
  },
  render: () => (
    <Stack gap="xl">
      {[true, false].map((wrap) => (
        <Captioned key={String(wrap)} caption={wrap ? 'wrap' : 'wrap unset: the blocks shrink to stay on one line'}>
          <Stack orientation="horizontal" wrap={wrap} style={{ width: '24rem' }}>
            {Array.from({ length: 4 }, (_, i) => (
              <Block key={i} width="7rem">{i + 1}</Block>
            ))}
          </Stack>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Nesting: Story = {
  parameters: {
    docs: { description: { story: 'Stacks nest: a vertical stack of vertical groups, and a vertical stack of horizontal rows.' } },
  },
  render: () => (
    <Stack gap="xl">
      <Stack gap="xl">
        <Stack gap="sm">
          <Block>a</Block>
          <Block>b</Block>
        </Stack>
        <Stack gap="sm">
          <Block>c</Block>
          <Block>d</Block>
        </Stack>
      </Stack>
      <Stack gap="lg">
        <Stack orientation="horizontal" gap="sm">
          <Block width="4rem">a</Block>
          <Block width="4rem">b</Block>
        </Stack>
        <Stack orientation="horizontal" gap="sm">
          <Block width="4rem">c</Block>
          <Block width="4rem">d</Block>
        </Stack>
      </Stack>
    </Stack>
  ),
};
