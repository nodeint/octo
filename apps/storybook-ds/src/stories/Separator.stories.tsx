import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Separator } from '@workspace/ds/separator';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { Framed, Matrix } from '../support/matrix';

const ORIENTATIONS = ['horizontal', 'vertical'] as const;
const THICKNESSES = ['thin', 'thick'] as const;
const LINE_STYLES = ['solid', 'dashed', 'dotted'] as const;

/** A vertical separator stretches to the height of its row. */
const row = { display: 'flex', alignItems: 'stretch', gap: '1rem' } as const;

const meta = {
  title: 'Components/Separator',
  component: Separator,
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: ORIENTATIONS,
      description: 'The direction of the line. A vertical separator stretches to the height of its flex row. Default `horizontal`.',
    },
    thickness: {
      control: 'inline-radio',
      options: THICKNESSES,
      description: 'How thick the line is: `thin` is the surface border width, `thick` is twice that. Default `thin`.',
    },
    lineStyle: {
      control: 'inline-radio',
      options: LINE_STYLES,
      description: 'How the line is drawn. Default `solid`.',
    },
    className: { table: { disable: true } },
  },
  args: { orientation: 'horizontal', thickness: 'thin', lineStyle: 'solid' },
  parameters: {
    docs: {
      description: {
        component:
          'A line that divides content into groups. Use it between sections or inline items; '
          + 'use `Stack` or `Flex` gaps alone when the groups are already clear without a line.',
      },
    },
  },
} satisfies Meta<typeof Separator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: { storyWidth: 'md', docs: { description: { story: 'A horizontal separator between two paragraphs. Use the controls to change its orientation, thickness and line style.' } } },
  render: (args) => (
    <Stack gap="md">
      <Text>Above the line</Text>
      <Separator {...args} />
      <Text>Below the line</Text>
    </Stack>
  ),
};

export const Orientations: Story = {
  parameters: { storyWidth: 'md', docs: { description: { story: 'A horizontal separator between rows and a vertical one between inline items.' } } },
  render: () => (
    <Stack gap="xl">
      <Framed caption="horizontal">
        <Stack gap="md" style={{ width: '100%' }}>
          <Text>Profile</Text>
          <Separator orientation="horizontal" />
          <Text>Billing</Text>
        </Stack>
      </Framed>
      <Framed caption="vertical">
        <Box style={row}>
          <Text>Profile</Text>
          <Separator orientation="vertical" />
          <Text>Billing</Text>
        </Box>
      </Framed>
    </Stack>
  ),
};

export const Thicknesses: Story = {
  parameters: { storyWidth: 'md', docs: { description: { story: 'Both thicknesses, horizontal and vertical.' } } },
  render: () => (
    <Matrix rows={ORIENTATIONS} columns={THICKNESSES}>
      {(orientation, thickness) => (
        <Box style={orientation === 'vertical' ? { ...row, width: '4rem' } : { width: '6rem' }}>
          <Separator orientation={orientation} thickness={thickness} />
        </Box>
      )}
    </Matrix>
  ),
};

export const LineStyles: Story = {
  parameters: { storyWidth: 'md', docs: { description: { story: 'Every line style at both thicknesses, horizontal.' } } },
  render: () => (
    <Matrix rows={LINE_STYLES} columns={THICKNESSES}>
      {(lineStyle, thickness) => (
        <Box style={{ width: '6rem' }}>
          <Separator lineStyle={lineStyle} thickness={thickness} />
        </Box>
      )}
    </Matrix>
  ),
};

export const InlineItems: Story = {
  parameters: { storyWidth: 'md', docs: { description: { story: 'Vertical separators dividing a row of inline links.' } } },
  render: () => (
    <Box style={row}>
      <Text>Docs</Text>
      <Separator orientation="vertical" />
      <Text>Source</Text>
      <Separator orientation="vertical" />
      <Text>Blog</Text>
    </Box>
  ),
};
