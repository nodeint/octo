import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Control } from '@workspace/ds/control';
import { Text } from '@workspace/ds/text';

import { Captioned, Framed, Matrix } from '../support/matrix';

const VARIANTS = ['primary', 'base', 'outline', 'ghost', 'subtle', 'destructive', 'glass'] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const PADDINGS = ['xs', 'sm', 'md', 'lg'] as const;
const GAPS = ['0', ...SIZES] as const;
const RADII = ['0', 'xs', 'sm', 'md', 'lg', 'pill'] as const;
const FLUSHES = ['x', 'start', 'end'] as const;
const ALIGN_SELVES = ['start', 'center', 'end', 'stretch', 'baseline'] as const;
const MARGINS = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
const HIDDEN = [
  'tone', 'emphasis', 'px', 'py', 'pt', 'pb', 'ps', 'pe', 'm', 'mx', 'my', 'mt', 'mb', 'ms', 'me', 'bleed', 'borderWidth', 'borderType', 'radiusTop',
  'radiusBottom', 'radiusStart', 'radiusEnd', 'radiusTopStart', 'radiusTopEnd', 'radiusBottomStart',
  'radiusBottomEnd', 'shadow', 'z', 'position', 'overflow', 'overflowX', 'overflowY', 'flex', 'className', 'style',
  'render',
] as const;

const meta = {
  title: 'Components/Control',
  component: Control.Action,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS, description: 'The paint of one button preset. Default `primary`.' },
    size: { control: 'inline-radio', options: SIZES, description: 'A preset of height, inset, gap, radius and text step. A box prop wins over its part.' },
    p: { control: 'select', options: PADDINGS, description: 'Padding on every side, a step of `--control-inset-*`.' },
    gap: { control: 'select', options: GAPS, description: 'Space between children, a step of `--control-gap-*`.' },
    height: { control: 'select', options: SIZES, description: 'Height, a step of `--control-h-*`, or `full`.' },
    radius: { control: 'select', options: RADII, description: 'Corner radius, a step of `--control-radius-*`, or `pill` for fully rounded ends.' },
    bordered: { control: 'boolean', description: 'Draws the border in the paint\'s border color.' },
    flush: { control: 'select', options: FLUSHES, description: 'Pulls the action out by its inline padding on one side, or both with `x`.' },
    alignSelf: { control: 'select', options: [undefined, ...ALIGN_SELVES], description: 'The cross axis placement in a flex or grid container. See the `AlignSelves` story.' },
    ...Object.fromEntries(HIDDEN.map((name) => [name, { table: { disable: true } }])),
  },
  parameters: {
    docs: {
      description: {
        component:
          'A pressable `div` laid out like `Box` but sized from the control and action scales, with the hover, pressed, focus and disabled paint of a button. '
          + 'Use it for a custom row or card that acts as a control. Use `Button` for a plain button and `Box` for a surface that does nothing. '
          + 'A `div` is not focusable: add `role`, `tabIndex` and key handlers, or swap the element with `render`.',
      },
    },
  },
} satisfies Meta<typeof Control.Action>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { variant: 'base', size: 'md', children: 'Press me' },
  parameters: { docs: { description: { story: 'The default action. Use the controls to change its paint and its scales.' } } },
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Every button preset; `outline` draws its border, and unset is `primary`.' } } },
  render: () => (
    <Box style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {VARIANTS.map((variant) => (
        <Captioned key={variant} caption={variant}>
          <Control.Action variant={variant} p="md" radius="md">Control</Control.Action>
        </Captioned>
      ))}
      <Captioned caption="unset">
        <Control.Action p="md" radius="md">Control</Control.Action>
      </Captioned>
    </Box>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first; each sets height, inset, gap and radius together.' } } },
  render: () => (
    <Box style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Control.Action variant="base" size={size}>Control</Control.Action>
        </Captioned>
      ))}
    </Box>
  ),
};

export const Fields: Story = {
  parameters: { docs: { description: { story: 'A text field of each size, from `Control.Field`: it paints the field emphasis and reads the same size set as an action.' } } },
  render: () => (
    <Box style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Control.Field<'input'> render={<input />} size={size} width="hug" placeholder={size} aria-label={size} />
        </Captioned>
      ))}
    </Box>
  ),
};

export const SizeOverrides: Story = {
  parameters: { docs: { description: { story: 'A box prop wins over its part of the size: here `px` and `radius` replace the `md` inset and radius.' } } },
  render: () => (
    <Box style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Captioned caption="md"><Control.Action variant="base" size="md">Control</Control.Action></Captioned>
      <Captioned caption="md, px lg, radius 0">
        <Control.Action variant="base" size="md" px="lg" radius="0">Control</Control.Action>
      </Captioned>
      <Captioned caption="md, bordered">
        <Control.Action variant="base" size="md" bordered>Control</Control.Action>
      </Captioned>
    </Box>
  ),
};

export const Paddings: Story = {
  parameters: { docs: { description: { story: 'Every padding step, read from `--control-inset-*`.' } } },
  render: () => (
    <Box style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {PADDINGS.map((p) => (
        <Captioned key={p} caption={p}>
          <Control.Action variant="base" p={p} radius="md">Control</Control.Action>
        </Captioned>
      ))}
    </Box>
  ),
};

export const Margins: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Margin steps around the action, read from `--space-*`, as on `Box`. A margin prop on a side wins over `flush` on that side.',
      },
    },
  },
  render: () => (
    <Box style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
      {MARGINS.map((m) => (
        <Captioned key={m} caption={`m="${m}"`}>
          <Box bordered>
            <Control.Action variant="base" size="sm" m={m}>Control</Control.Action>
          </Box>
        </Captioned>
      ))}
      <Captioned caption='flush="x" ms="md"'>
        <Box bordered>
          <Control.Action variant="base" size="md" flush="x" ms="md">Control</Control.Action>
        </Box>
      </Captioned>
    </Box>
  ),
};

export const Gaps: Story = {
  parameters: { docs: { description: { story: 'Every gap between children, read from `--control-gap-*`.' } } },
  render: () => (
    <Box style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {GAPS.map((gap) => (
        <Captioned key={gap} caption={gap}>
          <Control.Action variant="base" p="md" radius="md" gap={gap}><Text>One</Text><Text>Two</Text></Control.Action>
        </Captioned>
      ))}
    </Box>
  ),
};

export const Heights: Story = {
  parameters: { docs: { description: { story: 'Every height step, read from `--control-h-*`.' } } },
  render: () => (
    <Box style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
      {SIZES.map((height) => (
        <Captioned key={height} caption={height}>
          <Control.Action variant="base" px="md" radius="md" height={height}>Control</Control.Action>
        </Captioned>
      ))}
    </Box>
  ),
};

export const Radii: Story = {
  parameters: { docs: { description: { story: 'Every corner radius: the steps read from `--control-radius-*`, and `pill`, which rounds the ends fully.' } } },
  render: () => (
    <Box style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {RADII.map((radius) => (
        <Captioned key={radius} caption={radius}>
          <Control.Action variant="base" p="md" radius={radius}>Control</Control.Action>
        </Captioned>
      ))}
    </Box>
  ),
};

export const Flushes: Story = {
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        story: '`flush` pulls the action out by its own inline padding, so the label on that side lines up with the text above it; `x` does both sides.',
      },
    },
  },
  render: () => (
    <Box style={{ display: 'grid', gap: '1rem' }}>
      {([undefined, ...FLUSHES] as const).map((flush) => (
        <Framed key={flush ?? 'unset'} caption={flush ?? 'unset'}>
          <Box style={{ display: 'grid', gridTemplateColumns: 'auto auto', justifyContent: 'space-between', justifyItems: 'start', rowGap: '0.5rem' }}>
            <Text>Text start</Text>
            <Text style={{ justifySelf: 'end' }}>Text end</Text>
            {flush === 'end'
              ? <Text />
              : <Control.Action variant="base" size="md" flush={flush}>Control</Control.Action>}
            {flush !== 'start' && (
              <Control.Action variant="base" size="md" flush={flush} style={{ justifySelf: 'end' }}>Control</Control.Action>
            )}
          </Box>
        </Framed>
      ))}
    </Box>
  ),
};

const BORDER_ROWS = ['base', 'outline'] as const;
const BORDER_COLUMNS = ['unset', 'true', 'false'] as const;

export const Borders: Story = {
  parameters: { docs: { description: { story: 'Unset draws no border except `outline`; `true` draws one and `false` removes the preset\'s.' } } },
  render: () => (
    <Matrix rows={BORDER_ROWS} columns={BORDER_COLUMNS}>
      {(variant, bordered) => (
        <Control.Action
          variant={variant}
          bordered={bordered === 'unset' ? undefined : bordered === 'true'}
          p="md"
          radius="md"
        >
          Action
        </Control.Action>
      )}
    </Matrix>
  ),
};

export const AlignSelves: Story = {
  parameters: {
    docs: { description: { story: '`alignSelf` places one item on the cross axis of its flex container, over the container\'s alignment.' } },
  },
  render: () => (
    <Box style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', height: '8rem' }}>
      {ALIGN_SELVES.map((alignSelf) => (
        <Control.Action key={alignSelf} alignSelf={alignSelf} variant="base" p="md" radius="md">{alignSelf}</Control.Action>
      ))}
    </Box>
  ),
};

export const States: Story = {
  parameters: { docs: { description: { story: 'The rest, pressed (`aria-pressed`) and disabled (`aria-disabled`) states.' } } },
  render: () => (
    <Box style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Captioned caption="rest"><Control.Action variant="base" p="md" radius="md">Control</Control.Action></Captioned>
      <Captioned caption="pressed">
        <Control.Action variant="base" p="md" radius="md" aria-pressed="true">Control</Control.Action>
      </Captioned>
      <Captioned caption="disabled">
        <Control.Action variant="base" p="md" radius="md" aria-disabled="true">Control</Control.Action>
      </Captioned>
    </Box>
  ),
};
