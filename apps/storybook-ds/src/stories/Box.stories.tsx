import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box, type BoxProps, Stack } from '@workspace/ds/components';

import { storyWidthDecorator } from '../story-width';

const PADDING_PROPS = ['p', 'px', 'py', 'pt', 'pb', 'ps', 'pe', 'bleed'] as const;

const RADII = ['0', 'xs', 'sm', 'md', 'lg'] as const;
const PADDINGS = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
const GAPS = ['xxs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const;
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', 'full'] as const;
const SWATCH_TONES = ['blue', 'emerald', 'violet', 'rose', 'orange'] as const;

const TONES = ['base', 'primary', 'destructive', 'success', 'warning', 'info'] as const;
const EMPHASES = ['solid', 'solid-subtle', 'ghost', 'ghost-subtle', 'ghost-muted'] as const;
const VARIANTS = [
  'primary',
  'secondary',
  'destructive',
  'outline',
  'plain',
  'subtle',
  'success',
  'warning',
  'info',
] as const;

/**
 * A labelled Box. It pads with `p="sm"` only when the caller sets no padding prop or `bleed`: an axis or side
 * overrides `p` and resets `--inset`, so a default would change the caller's padding.
 */
function Sample({ label, children, ...props }: BoxProps & { label?: string }): React.JSX.Element {
  const hasPadding = PADDING_PROPS.some((name) => props[name] !== undefined);
  return (
    <Box {...(hasPadding ? {} : { p: 'sm' })} {...props}>
      {children ?? <span>{label}</span>}
    </Box>
  );
}

const meta = {
  title: 'Components/Box',
  component: Box,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: [undefined, ...VARIANTS] },
    tone: { control: 'select', options: [undefined, ...TONES, ...SWATCH_TONES] },
    emphasis: { control: 'select', options: [undefined, ...EMPHASES] },
    width: { control: 'select', options: [undefined, ...SIZES] },
    height: { control: 'select', options: [undefined, ...SIZES] },
    radius: { control: 'select', options: [undefined, ...RADII] },
    radiusTop: { control: 'select', options: [undefined, ...RADII] },
    radiusBottom: { control: 'select', options: [undefined, ...RADII] },
    radiusStart: { control: 'select', options: [undefined, ...RADII] },
    radiusEnd: { control: 'select', options: [undefined, ...RADII] },
    radiusTopStart: { control: 'select', options: [undefined, ...RADII] },
    radiusTopEnd: { control: 'select', options: [undefined, ...RADII] },
    radiusBottomStart: { control: 'select', options: [undefined, ...RADII] },
    radiusBottomEnd: { control: 'select', options: [undefined, ...RADII] },
    bordered: { control: 'select', options: [undefined, true, 'top', 'right', 'bottom', 'left'] },
    borderWidth: { control: 'inline-radio', options: [undefined, '0', 'thin', 'thick'] },
    borderType: { control: 'inline-radio', options: [undefined, 'solid', 'dashed', 'dotted'] },
    shadow: { control: 'inline-radio', options: [undefined, 'none', 'sm', 'md', 'lg'] },
    gap: { control: 'select', options: [undefined, ...GAPS] },
    p: { control: 'select', options: [undefined, ...PADDINGS, 'inset'] },
    px: { control: 'select', options: [undefined, ...PADDINGS, '0', 'inset'] },
    py: { control: 'select', options: [undefined, ...PADDINGS, '0', 'inset'] },
    pt: { control: 'select', options: [undefined, ...PADDINGS, '0', 'inset'] },
    pb: { control: 'select', options: [undefined, ...PADDINGS, '0', 'inset'] },
    ps: { control: 'select', options: [undefined, ...PADDINGS, '0', 'inset'] },
    pe: { control: 'select', options: [undefined, ...PADDINGS, '0', 'inset'] },
    bleed: { control: 'inline-radio', options: [undefined, 'x', 'y', 'all', 'top', 'bottom', 'start', 'end'] },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component:
          '`gap` applies only to a flex or grid box, so a plain Box ignores it. Use Stack or Grid to space children.',
      },
    },
  },
  decorators: [storyWidthDecorator],
} satisfies Meta<typeof Box>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { variant: 'outline', bordered: true, radius: 'md', shadow: 'sm', p: 'md' },
  render: (args) => <Sample {...args} label="A box with paint, radius and shadow." />,
};

export const Paint: Story = {
  parameters: {
    docs: { description: { story: '`variant` picks one approved pair of tone and emphasis, as on Badge. Without `variant`, `tone` and `emphasis` the box is not painted. A paint sets colors only; add `bordered` to draw a border in the paint\'s border color.' } },
  },
  render: () => (
    <Stack>
      <Sample radius="md" label="unpainted" bordered />
      {VARIANTS.map((variant) => <Sample key={variant} variant={variant} radius="md" label={variant} />)}
    </Stack>
  ),
};

export const ToneAndEmphasis: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        story:
          '`tone` with `emphasis` paints a box. Every emphasis takes every tone: the semantic tones are shown here, and the 21 swatch tones take the same emphases.',
      },
    },
  },
  render: () => (
    <Stack gap="xs">
      {TONES.map((tone) => (
        <Stack key={tone} orientation="horizontal" gap="xs">
          {EMPHASES.map((emphasis) => (
            <Sample
              key={emphasis}
              tone={tone}
              emphasis={emphasis}
              radius="sm"
              style={{ flex: 1, fontSize: '0.625rem' }}
            >
              <span>{tone}<br />{emphasis}</span>
            </Sample>
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};

export const SwatchTones: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        story:
          'Beyond the semantic tones, every swatch tone (a subset is shown) takes every emphasis.',
      },
    },
  },
  render: () => (
    <Stack gap="xs">
      {SWATCH_TONES.map((tone) => (
        <Stack key={tone} orientation="horizontal" gap="xs">
          {EMPHASES.map((emphasis) => (
            <Sample key={emphasis} tone={tone} emphasis={emphasis} radius="sm" style={{ flex: 1, fontSize: '0.625rem' }}>
              <span>{tone}<br />{emphasis}</span>
            </Sample>
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};

export const Radius: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`radius` rounds every corner. `radiusTop`, `radiusBottom`, `radiusStart` and `radiusEnd` round a side; `radiusTopStart`, `radiusTopEnd`, `radiusBottomStart` and `radiusBottomEnd` round one corner. A corner beats a side, a side beats `radius`; `0` squares it.',
      },
    },
  },
  render: () => (
    <Stack>
      {(['xs', 'sm', 'md', 'lg'] as const).map((radius) => (
        <Sample key={radius} radius={radius} bordered label={`radius="${radius}"`} />
      ))}
      <Sample radiusTop="lg" bordered label='radiusTop="lg"' />
      <Sample radiusBottom="lg" bordered label='radiusBottom="lg"' />
      <Sample radiusStart="lg" bordered label='radiusStart="lg"' />
      <Sample radiusEnd="lg" bordered label='radiusEnd="lg"' />
      <Sample radiusTopStart="lg" radiusBottomEnd="lg" bordered label='radiusTopStart="lg" radiusBottomEnd="lg"' />
      <Sample radius="lg" radiusTopStart="0" bordered label='radius="lg" radiusTopStart="0"' />
      <Sample radius="0" bordered label='radius="0"' />
    </Stack>
  ),
};

export const Border: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`bordered` draws every edge; pass one side (`top`, `right`, `bottom` or `left`) to draw only that edge. `borderWidth` takes `0`, `thin` or `thick`; `borderType` takes `solid`, `dashed` or `dotted`. Both apply only to `bordered`: a paint never draws a border by itself, except the `outline` preset, which carries one; `bordered={false}` removes it. A painted box takes the paint\'s border color; an unpainted one takes the base border color.',
      },
    },
  },
  render: () => (
    <Stack>
      <Sample bordered radius="md" label="bordered" />
      <Sample bordered="top" label='bordered="top"' />
      <Sample bordered="bottom" label='bordered="bottom"' />
      <Sample bordered="left" label='bordered="left"' />
      <Sample bordered="right" label='bordered="right"' />
      <Sample bordered borderWidth="thick" radius="md" label="thick" />
      <Sample bordered borderType="dashed" radius="md" label="dashed" />
      <Sample bordered borderType="dotted" borderWidth="thick" radius="md" label="dotted thick" />
      <Sample bordered="bottom" borderType="dashed" label="bottom dashed" />
      <Sample bordered borderWidth="0" radius="md" label='bordered borderWidth="0"' />
      <Sample variant="outline" bordered={false} radius="md" label="outline, bordered={false}: border removed" />
      <Sample variant="outline" radius="md" label="outline: border from the preset" />
      <Sample tone="blue" emphasis="ghost" bordered radius="md" label="blue ghost bordered: paint border color" />
      <Sample variant="primary" bordered borderWidth="thick" radius="md" label="primary bordered thick" />
    </Stack>
  ),
};

export const Shadow: Story = {
  parameters: {
    docs: {
      description: {
        story: '`shadow` sets the elevation step. `none` clears an elevation inherited from a parent.',
      },
    },
  },
  render: () => (
    <Stack gap="lg">
      {(['none', 'sm', 'md', 'lg'] as const).map((shadow) => (
        <Sample key={shadow} shadow={shadow} radius="md" label={`shadow="${shadow}"`} />
      ))}
    </Stack>
  ),
};

export const Padding: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`p` sets every side at one step. A side wins over its axis. To pad sides unevenly, set axes or sides instead of `p`: adding an axis or side drops the padding `p` gives the other sides.',
      },
    },
  },
  render: () => (
    <Stack>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((p) => (
        <Sample key={p} p={p} bordered label={`p="${p}"`} />
      ))}
      <Sample px="lg" py="xs" bordered label='px="lg" py="xs"' />
      <Sample px="lg" ps="0" bordered label='px="lg" ps="0"' />
      <Sample py="md" pb="0" bordered label='py="md" pb="0"' />
    </Stack>
  ),
};

export const Bleed: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The container declares `--inset` with its padding; `bleed` cancels it. `p="inset"` pads a bleeding box with the full inset, edge to edge. `px="inset"` keeps its content aligned with the container text.',
      },
    },
  },
  render: () => (
    <Sample bordered radius="md" p="lg">
      <Stack>
        <Sample bordered label="Inside the container padding" />
        <Sample bleed="x" p="inset" variant="secondary" label='bleed="x" p="inset"' />
        <Sample bleed="x" px="inset" variant="secondary" label='bleed="x" px="inset"' />
      </Stack>
    </Sample>
  ),
};

export const BleedDirections: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Each direction in its own padded container, so the negative margins do not overlap. `x`, `y` and `all` take both sides of an axis or every side; `top`, `bottom`, `start` and `end` take one side.',
      },
    },
  },
  render: () => (
    <Stack gap="md">
      {(['x', 'y', 'all', 'top', 'bottom', 'start', 'end'] as const).map((bleed) => (
        <Sample key={bleed} bordered radius="md" p="lg">
          <Sample bleed={bleed} variant="secondary" label={`bleed="${bleed}"`} />
        </Sample>
      ))}
    </Stack>
  ),
};

export const Size: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        story:
          '`width` and `height` take a step of the `--box-w-*` and `--box-h-*` scales, or `full` for 100%. `width` cannot combine with a `bleed` over the inline axis (`x` or `all`): the types allow only one of them.',
      },
    },
  },
  render: () => (
    <Stack>
      {(['xs', 'sm', 'md', 'lg'] as const).map((width) => (
        <Sample key={width} width={width} variant="secondary" radius="sm" label={`width="${width}"`} />
      ))}
      <Sample width="full" variant="secondary" radius="sm" label='width="full"' />
      <Stack orientation="horizontal" align="end">
        {(['xs', 'sm'] as const).map((height) => (
          <Sample key={height} height={height} width="xs" variant="secondary" radius="sm" label={`height="${height}"`} />
        ))}
      </Stack>
    </Stack>
  ),
};

export const Gap: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`gap` takes effect only on a flex or grid box. The first box is plain, so its children are not spaced; the others set `display` themselves. Prefer Stack or Grid, which do this for you.',
      },
    },
  },
  render: () => (
    <Stack gap="lg">
      {[
        { label: 'plain: gap ignored', display: undefined },
        { label: 'flex', display: 'flex' },
        { label: 'grid', display: 'grid' },
      ].map(({ label, display }) => (
        <div key={label}>
          <span style={{ fontSize: '0.75rem' }}>{label}</span>
          <Box bordered radius="md" p="sm" gap="md" style={{ display }}>
            <Sample variant="secondary" radius="sm" label="1" />
            <Sample variant="secondary" radius="sm" label="2" />
          </Box>
        </div>
      ))}
    </Stack>
  ),
};

export const Render: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`render` swaps the element Box renders, so a box styles a `section`, an `a` or a `button` without a wrapper.',
      },
    },
  },
  render: () => (
    <Stack>
      <Sample render={<section />} variant="outline" bordered radius="md" label="section" />
      <Sample render={<a href="#box" />} variant="secondary" radius="md" label="a" />
      <Sample render={<button type="button" />} variant="primary" radius="md" label="button" />
    </Stack>
  ),
};

export const Composition: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A panel built from Box alone: the container pads and rounds, and the header and footer bleed to its edges while their content stays aligned with `px="inset"`.',
      },
    },
  },
  render: () => (
    <Box bordered radius="md" shadow="md" p="lg" style={{ overflow: 'hidden' }}>
      <Stack>
        <Box bleed="top" variant="secondary" px="inset" py="sm">
          <strong>Panel title</strong>
        </Box>
        <p style={{ margin: 0 }}>Body content sits inside the container padding.</p>
        <Box bleed="bottom" bordered="top" px="inset" py="sm">
          <span>Footer</span>
        </Box>
      </Stack>
    </Box>
  ),
};
