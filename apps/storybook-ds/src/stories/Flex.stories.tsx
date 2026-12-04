import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Flex, Spacer } from '@workspace/ds/flex';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import type * as React from 'react';

import { hiddenBoxArgTypes } from '../support/argtypes';
import { Captioned } from '../support/matrix';

const DIRECTIONS = ['row', 'column', 'row-reverse', 'column-reverse'] as const;
const ALIGNS = ['flex-start', 'center', 'flex-end', 'stretch', 'baseline'] as const;
const JUSTIFIES = ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'] as const;
const WRAPS = ['nowrap', 'wrap', 'wrap-reverse'] as const;
const GAPS = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'] as const;

/** A tinted block that stands in for content. */
function Block({ style, ...props }: React.ComponentProps<'div'>): React.JSX.Element {
  return (
    <Box
      radius="sm"
      variant="secondary"
      bordered
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: '2.5rem',
        height: '2.5rem',
        fontSize: '0.75rem',
        ...style,
      }}
      {...props}
    />
  );
}

const meta = {
  title: 'Components/Flex',
  component: Flex,
  tags: ['autodocs'],
  argTypes: {
    ...hiddenBoxArgTypes,
    direction: {
      control: 'inline-radio',
      options: DIRECTIONS,
      description: 'The main axis. Default `row`.',
    },
    align: { control: 'select', options: ALIGNS, description: 'Alignment of the children along the cross axis.' },
    justify: { control: 'select', options: JUSTIFIES, description: 'Alignment of the children along the main axis.' },
    wrap: {
      control: 'inline-radio',
      options: WRAPS,
      description: 'Whether the children wrap when they overflow.',
    },
    gap: { control: 'select', options: GAPS, description: 'The space between children.' },
    inline: { control: 'boolean', description: 'Render `inline-flex` instead of `flex`.' },
    basis: { control: 'text', description: '`flex-basis` of the container itself, as any CSS length.' },
    grow: { control: 'number', description: '`flex-grow` of the container itself, when it is a flex item.' },
    shrink: { control: 'number', description: '`flex-shrink` of the container itself, when it is a flex item.' },
  },
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        component:
          'A flex container, built on Box so every Box prop applies. Use it when you need full control of direction, '
          + 'alignment, justification and wrapping. Use Stack for a plain row or column of children.',
      },
    },
  },
} satisfies Meta<typeof Flex>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { gap: 'lg', grow: 1 },
  parameters: {
    docs: {
      description: {
        story: 'Three blocks in a row inside a flex parent, with controls for the flex layout and for how the container sizes itself.',
      },
    },
  },
  render: (args) => (
    <div style={{ display: 'flex', width: '100%' }}>
      <Flex {...args}>
        <Block style={{ flex: 1 }} />
        <Block style={{ flex: 1 }} />
        <Block style={{ flex: 1 }} />
      </Flex>
    </div>
  ),
};
export const Directions: Story = {
  parameters: { docs: { description: { story: 'Every `direction`: the main axis and the order of the children.' } } },
  render: () => (
    <Flex gap="2xl" wrap="wrap">
      {DIRECTIONS.map((direction) => (
        <Captioned key={direction} caption={`direction="${direction}"`}>
          <Flex gap="sm" direction={direction}>
            <Block>1</Block>
            <Block>2</Block>
            <Block>3</Block>
          </Flex>
        </Captioned>
      ))}
    </Flex>
  ),
};

export const Alignments: Story = {
  parameters: { docs: { description: { story: 'Every `align` value: alignment along the cross axis.' } } },
  render: () => (
    <Flex direction="column" gap="lg">
      {ALIGNS.map((align) => (
        <Stack key={align} gap="sm">
          <Text variant="caption">{`align="${align}"`}</Text>
          <Flex gap="lg" align={align} style={{ height: '3.5rem' }}>
            <Block style={{ height: 'auto', minHeight: '1rem' }} />
            <Block style={{ height: 'auto', minHeight: '2rem' }} />
            <Block style={{ height: 'auto', minHeight: '2.5rem' }} />
          </Flex>
        </Stack>
      ))}
    </Flex>
  ),
};

export const Justifications: Story = {
  parameters: { docs: { description: { story: 'Every `justify` value: alignment along the main axis.' } } },
  render: () => (
    <Flex direction="column" gap="lg">
      {JUSTIFIES.map((justify) => (
        <Stack key={justify} gap="sm">
          <Text variant="caption">{`justify="${justify}"`}</Text>
          <Flex gap="lg" justify={justify}>
            <Block style={{ width: '5rem' }} />
            <Block style={{ width: '5rem' }} />
            <Block style={{ width: '5rem' }} />
          </Flex>
        </Stack>
      ))}
    </Flex>
  ),
};

export const Wraps: Story = {
  parameters: { docs: { description: { story: 'Every `wrap` value, when the children overflow the parent.' } } },
  render: () => (
    <Flex direction="column" gap="lg">
      {WRAPS.map((wrap) => (
        <Stack key={wrap} gap="sm">
          <Text variant="caption">{`wrap="${wrap}"`}</Text>
          <Flex gap="lg" wrap={wrap} style={{ maxWidth: '31rem' }}>
            <Block style={{ width: '12.5rem' }}>1</Block>
            <Block style={{ width: '12.5rem' }}>2</Block>
            <Block style={{ width: '12.5rem' }}>3</Block>
          </Flex>
        </Stack>
      ))}
    </Flex>
  ),
};

export const Gaps: Story = {
  parameters: { docs: { description: { story: 'Every gap step, smallest first.' } } },
  render: () => (
    <Flex direction="column" gap="lg">
      {GAPS.map((gap) => (
        <Stack key={gap} gap="sm">
          <Text variant="caption">{`gap="${gap}"`}</Text>
          <Flex gap={gap}>
            <Block />
            <Block />
            <Block />
          </Flex>
        </Stack>
      ))}
    </Flex>
  ),
};

export const ItemSizing: Story = {
  parameters: {
    docs: { description: { story: '`basis`, `grow` and `shrink` size the container itself when it sits inside another flex container.' } },
  },
  render: () => (
    <Stack gap="lg">
      {([
        ['grow={1}', { grow: 1 }],
        ['grow={2}', { grow: 2 }],
        ['basis="8rem" grow={0}', { basis: '8rem', grow: 0 }],
        ['basis="20rem" shrink={0}', { basis: '20rem', shrink: 0 }],
      ] as const).map(([caption, sizing]) => (
        <Captioned key={caption} caption={caption}>
          <div style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
            <Flex {...sizing}><Block style={{ flex: 1 }}>item</Block></Flex>
            <Flex grow={1}><Block style={{ flex: 1 }}>grow=1</Block></Flex>
          </div>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Inline: Story = {
  parameters: {
    docs: { description: { story: 'The default flex fills its line; `inline` shrinks to its content and sits in the text flow.' } },
  },
  render: () => (
    <Flex direction="column" gap="lg">
      <Captioned caption="inline unset: block-level">
        <Flex gap="sm" style={{ width: '100%' }}>
          <Block>1</Block>
          <Block>2</Block>
        </Flex>
      </Captioned>
      <Captioned caption="inline: inline-flex">
        <Text>
          Text before <Flex inline gap="sm"><Block>1</Block><Block>2</Block></Flex> text after
        </Text>
      </Captioned>
    </Flex>
  ),
};

export const Order: Story = {
  parameters: {
    docs: { description: { story: 'Set `order` on a child to change where it sits in the flex.' } },
  },
  render: () => (
    <Flex gap="lg">
      <Block style={{ order: 1 }}>1</Block>
      <Block style={{ order: 3 }}>2</Block>
      <Block style={{ order: 2 }}>3</Block>
    </Flex>
  ),
};

export const AutoMargin: Story = {
  parameters: {
    docs: { description: { story: 'An auto margin on a flex item pushes it away from its siblings.' } },
  },
  render: () => (
    <Flex gap="lg" justify="space-between">
      <Block style={{ width: '6rem' }} />
      <Block style={{ width: '6rem', marginInlineEnd: 'auto' }} />
      <Block style={{ width: '6rem' }} />
    </Flex>
  ),
};

export const WithSpacer: Story = {
  parameters: {
    docs: {
      description: {
        story: '`Spacer` grows to fill the space that is left, pushing the items to opposite ends.',
      },
    },
  },
  render: () => (
    <Flex>
      <Block style={{ padding: '0 1rem' }}>Box 1</Block>
      <Spacer />
      <Block style={{ padding: '0 1rem' }}>Box 2</Block>
    </Flex>
  ),
};
