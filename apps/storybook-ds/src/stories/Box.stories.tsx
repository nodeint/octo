import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Flex } from '@workspace/ds/flex';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { expect, waitFor } from 'storybook/test';

import { Captioned } from '../support/matrix';
import { SEMANTIC_TONES, SWATCH_TONES } from '../support/tones';

const PADDING_PROPS = ['p', 'px', 'py', 'pt', 'pb', 'ps', 'pe', 'bleed'] as const;
const MARGINS = ['xxs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '0', 'auto'] as const satisfies readonly Box.Margin[];

const RADII = ['0', 'xs', 'sm', 'md', 'lg'] as const;
const PADDINGS = ['sm', 'md', 'lg', 'xl', '2xl'] as const;
const ZS = ['base', 'raised', 'chrome', 'floating', 'top'] as const;
const POSITIONS = ['static', 'relative', 'absolute', 'fixed', 'sticky'] as const;
const OVERFLOWS = ['visible', 'hidden', 'clip', 'auto', 'scroll'] as const;
const GAPS = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'] as const;
const TEXT_ALIGNMENTS = ['start', 'center', 'end'] as const satisfies readonly Box.TextAlign[];
const WIDTHS = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', 'full'] as const;
const SIZES = [...WIDTHS, 'screen'] as const;
const HEIGHTS = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const;
const BREAKPOINTS = ['sm', 'md', 'lg'] as const;
const VISIBILITY_PROPS = ['hideBelow', 'hideFrom'] as const;
const ALIGN_SELVES = ['start', 'center', 'end', 'stretch', 'baseline'] as const;
const EMPHASES = ['solid', 'solid-subtle', 'ghost', 'ghost-subtle'] as const;
const MATERIALS = ['solid', 'frost', 'glass'] as const;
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
  'glass',
] as const;

/**
 * A labelled Box. It pads with `p="md"` only when the caller sets no padding prop or `bleed`: an axis or side
 * overrides `p`, so a default would change the caller's padding.
 */
function Sample({ label, children, ...props }: Box.Props & { label?: string }): React.JSX.Element {
  const hasPadding = PADDING_PROPS.some((name) => props[name] !== undefined);
  return (
    <Box {...(hasPadding ? {} : { p: 'md' })} {...props}>
      {children ?? <Text>{label}</Text>}
    </Box>
  );
}

const meta = {
  title: 'Components/Box',
  component: Box,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: [undefined, ...VARIANTS] , description: 'A preset tone and emphasis pair.' },
    tone: { control: 'select', options: [undefined, ...SEMANTIC_TONES, ...SWATCH_TONES] , description: 'Which colors. Pass it with `emphasis`.' },
    emphasis: { control: 'select', options: [undefined, ...EMPHASES] , description: 'How the colors are painted. Pass it with `tone`.' },
    material: { control: 'inline-radio', options: [undefined, ...MATERIALS], description: 'The translucent level of the fill: `solid` (opaque), `frost` (a light control) or `glass` (a floating surface).' },
    width: { control: 'select', options: [undefined, ...SIZES] , description: 'A step of the `--surface-w-*` scale, `full`, or `screen` for the viewport width.' },
    height: { control: 'select', options: [undefined, ...HEIGHTS, 'full', 'screen'] , description: 'A step of the `--surface-h-*` scale, `full`, or `screen` for the viewport height.' },
    radius: { control: 'select', options: [undefined, ...RADII] , description: 'Rounds every corner.' },
    radiusTop: { control: 'select', options: [undefined, ...RADII] , description: 'Rounds the top corners.' },
    radiusBottom: { control: 'select', options: [undefined, ...RADII] , description: 'Rounds the bottom corners.' },
    radiusStart: { control: 'select', options: [undefined, ...RADII] , description: 'Rounds the start corners.' },
    radiusEnd: { control: 'select', options: [undefined, ...RADII] , description: 'Rounds the end corners.' },
    radiusTopStart: { control: 'select', options: [undefined, ...RADII] , description: 'Rounds the top-start corner.' },
    radiusTopEnd: { control: 'select', options: [undefined, ...RADII] , description: 'Rounds the top-end corner.' },
    radiusBottomStart: { control: 'select', options: [undefined, ...RADII] , description: 'Rounds the bottom-start corner.' },
    radiusBottomEnd: { control: 'select', options: [undefined, ...RADII] , description: 'Rounds the bottom-end corner.' },
    bordered: { control: 'select', options: [undefined, true, 'top', 'right', 'bottom', 'left', 'start', 'end'] , description: 'Draws every edge, or one side. `start` and `end` follow the writing direction.' },
    divided: { control: 'inline-radio', options: [undefined, 'x', 'y'] , description: 'A line between the direct children, none after the last. `x` follows the writing direction.' },
    maxWidth: { control: 'select', options: [undefined, ...SIZES] , description: 'The widest the box grows: a step of the `--surface-w-*` scale, `full`, or `screen` for the viewport width.' },
    maxHeight: { control: 'select', options: [undefined, ...HEIGHTS, 'full', 'screen', 'available'] , description: 'The tallest the box grows: a step of the `--surface-h-*` scale, `full`, `screen` for the viewport height, or `available` for the space a popup has left.' },
    minWidth: { control: 'select', options: [undefined, ...SIZES] , description: 'The narrowest the box shrinks: a step of the `--surface-w-*` scale, `full`, or `screen` for the viewport width.' },
    minHeight: { control: 'select', options: [undefined, ...HEIGHTS, 'full', 'screen'] , description: 'The shortest the box shrinks: a step of the `--surface-h-*` scale, `full`, or `screen` for the viewport height.' },
    borderWidth: { control: 'inline-radio', options: [undefined, '0', 'thin', 'thick'] , description: 'The border width; applies only to `bordered`.' },
    borderType: { control: 'inline-radio', options: [undefined, 'solid', 'dashed', 'dotted'] , description: 'The border line style; applies only to `bordered`.' },
    shadow: { control: 'inline-radio', options: [undefined, 'none', 'resting', 'raised', 'floating', 'overlay'] , description: 'The elevation role.' },
    z: { control: 'inline-radio', options: [undefined, ...ZS], description: 'The stacking step. Takes effect on a positioned box or a flex or grid item.' },
    position: { control: 'inline-radio', options: [undefined, ...POSITIONS], description: 'The positioning scheme. `relative` anchors a `Float` inside the box.' },
    top: { control: 'inline-radio', options: [undefined, '0'], description: 'The offset from the top edge of a positioned box. A `sticky` box needs one to stick.' },
    bottom: { control: 'inline-radio', options: [undefined, '0'], description: 'The offset from the bottom edge of a positioned box.' },
    overflow: { control: 'inline-radio', options: [undefined, ...OVERFLOWS], description: 'Clipping or scrolling of overflowing content on both axes.' },
    overflowX: { control: 'inline-radio', options: [undefined, ...OVERFLOWS], description: 'Overflow on the inline axis. Wins over `overflow`.' },
    overflowY: { control: 'inline-radio', options: [undefined, ...OVERFLOWS], description: 'Overflow on the block axis. Wins over `overflow`.' },
    flex: {
      control: false,
      options: [undefined, 'grow', '1', '2', '3', '4'],
      description: 'The flex item sizing of the box inside a flex container: `grow`, or a weight from 1 to 4. The Demo is not in a flex container, so see the `FlexItems` story.',
    },
    alignSelf: { control: 'select', options: [undefined, ...ALIGN_SELVES], description: 'The cross axis placement in a flex or grid container. See the `AlignSelves` story.' },
    gap: { control: false, options: [undefined, ...GAPS] , description: 'The space between children of a flex or grid box. The Demo is a single child in a block box, so see the `Gaps` story.' },
    textAlign: { control: 'inline-radio', options: [undefined, ...TEXT_ALIGNMENTS], description: 'Aligns text within the box.' },
    hideBelow: { control: 'inline-radio', options: [undefined, ...BREAKPOINTS], description: 'Hides the box on a viewport narrower than the breakpoint.' },
    hideFrom: { control: 'inline-radio', options: [undefined, ...BREAKPOINTS], description: 'Hides the box on a viewport as wide as the breakpoint or wider.' },
    p: { control: 'select', options: [undefined, ...PADDINGS, 'inset'] , description: 'Padding on every side.' },
    px: { control: 'select', options: [undefined, ...PADDINGS, '0', 'inset'] , description: 'Inline padding.' },
    py: { control: 'select', options: [undefined, ...PADDINGS, '0', 'inset'] , description: 'Block padding.' },
    pt: { control: 'select', options: [undefined, ...PADDINGS, '0', 'inset'] , description: 'Top padding.' },
    pb: { control: 'select', options: [undefined, ...PADDINGS, '0', 'inset'] , description: 'Bottom padding.' },
    ps: { control: 'select', options: [undefined, ...PADDINGS, '0', 'inset'] , description: 'Start padding.' },
    pe: { control: 'select', options: [undefined, ...PADDINGS, '0', 'inset'] , description: 'End padding.' },
    m: { control: 'select', options: [undefined, ...MARGINS], description: 'Margin on every side, a step of `--space-*`, `0`, or `auto`.' },
    mx: { control: 'select', options: [undefined, ...MARGINS], description: 'Inline margin. `auto` centers the box in its container.' },
    my: { control: 'select', options: [undefined, ...MARGINS], description: 'Block margin.' },
    mt: { control: 'select', options: [undefined, ...MARGINS], description: 'Top margin.' },
    mb: { control: 'select', options: [undefined, ...MARGINS], description: 'Bottom margin.' },
    ms: { control: 'select', options: [undefined, ...MARGINS], description: 'Start margin.' },
    me: { control: 'select', options: [undefined, ...MARGINS], description: 'End margin.' },
    bleed: { control: 'inline-radio', options: [undefined, 'x', 'y', 'all', 'top', 'bottom', 'start', 'end'] , description: 'Cancels the container inset on a side or axis.' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'The base surface and spacing primitive: paint, border, radius, shadow, padding and size on one element. '
          + 'Use Stack, Flex or Grid to lay out children. `gap` applies only to a flex or grid box, so a plain Box ignores it.',
      },
    },
  },
} satisfies Meta<typeof Box>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: {
    storyWidth: 'md',
    docs: { description: { story: 'A painted, bordered box, with controls for its paint, radius, shadow and padding.' } },
  },
  args: { variant: 'outline', bordered: true, radius: 'md', shadow: 'resting', p: 'lg' },
  render: (args) => <Sample {...args} label="A box with paint, radius and shadow." />,
};

export const Variants: Story = {
  parameters: {
    storyWidth: 'md',
    docs: { description: { story: '`variant` picks one approved tone and emphasis pair, and `bordered` adds a border in the paint color.' } },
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
          'Every semantic tone with every emphasis, set with `tone` and `emphasis`.',
      },
    },
  },
  render: () => (
    <Stack gap="sm">
      {SEMANTIC_TONES.map((tone) => (
        <Stack key={tone} orientation="horizontal" gap="sm">
          {EMPHASES.map((emphasis) => (
            <Sample
              key={emphasis}
              tone={tone}
              emphasis={emphasis}
              radius="sm"
              style={{ flex: 1, fontSize: '0.625rem' }}
            >
              <Text>{tone}<br />{emphasis}</Text>
            </Sample>
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};

const SWATCH_GROUP_SIZE = 7;
const SWATCH_GROUPS = Array.from({ length: Math.ceil(SWATCH_TONES.length / SWATCH_GROUP_SIZE) }, (_, index) =>
  SWATCH_TONES.slice(index * SWATCH_GROUP_SIZE, (index + 1) * SWATCH_GROUP_SIZE)
);

function SwatchRow({ tone }: { tone: (typeof SWATCH_TONES)[number] }): React.JSX.Element {
  return (
    <Stack orientation="horizontal" gap="sm">
      {EMPHASES.map((emphasis) => (
        <Sample key={emphasis} tone={tone} emphasis={emphasis} radius="sm" style={{ flex: 1, fontSize: '0.5rem' }}>
          <Text>{tone}<br />{emphasis}</Text>
        </Sample>
      ))}
    </Stack>
  );
}

export const SwatchTones: Story = {
  parameters: { docs: { description: { story: 'Every swatch tone takes every emphasis.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="xl" align="start">
      {SWATCH_GROUPS.map((group) => (
        <Stack key={group.join()} gap="sm" style={{ width: '19rem' }}>
          {group.map((tone) => <SwatchRow key={tone} tone={tone} />)}
        </Stack>
      ))}
    </Stack>
  ),
};
const GLASS_BACKDROP_TONES = ['blue', 'crimson', 'yellow', 'jade', 'violet', 'gray'] as const;
const GLASS_TINTS = ['primary', 'info', 'warning', 'destructive'] as const;
const GLASS_SHADOWS = ['none', 'overlay'] as const;
const GLASS_MATERIALS = ['frost', 'glass'] as const;

/** Busy color blocks and text to sit behind glass, so its blur and fill show. */
function GlassBackdrop(): React.JSX.Element {
  return (
    <Box aria-hidden="true" style={{ gridArea: '1 / 1', display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', overflow: 'hidden' }}>
      {Array.from({ length: 48 }, (_, index) => (
        <Box key={index} tone={GLASS_BACKDROP_TONES[index % GLASS_BACKDROP_TONES.length]} emphasis="solid" p="sm">
          Backdrop
        </Box>
      ))}
    </Box>
  );
}

export const Glass: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        story:
          '`variant="glass"` is a translucent, blurred surface with its own edge and floating shadow, for a surface that floats over content. `shadow` overrides the elevation. `material` sets the level on its own: `frost` is a lighter blur for a control, and `tone` with `emphasis="surface"` tints either one.',
      },
    },
  },
  render: () => (
    <Box style={{ display: 'grid' }}>
      <GlassBackdrop />
      <Stack gap="md" style={{ gridArea: '1 / 1', position: 'relative', padding: '1.5rem' }}>
        <Box variant="glass" radius="md" p="lg" data-testid="glass">
          <Stack gap="xs">
            <Text>variant=&quot;glass&quot;</Text>
            <Text variant="caption">Secondary text stays readable over the backdrop.</Text>
          </Stack>
        </Box>
        <Stack orientation="horizontal" gap="md">
          {GLASS_SHADOWS.map((shadow) => (
            <Sample key={shadow} variant="glass" shadow={shadow} radius="md" style={{ flex: 1 }} label={`shadow="${shadow}"`} />
          ))}
        </Stack>
        <Stack orientation="horizontal" gap="md">
          {GLASS_TINTS.map((tone) => (
            <Sample key={tone} tone={tone} emphasis="surface" material="glass" bordered shadow="floating" radius="md" style={{ flex: 1 }} label={tone} />
          ))}
        </Stack>
        <Stack orientation="horizontal" gap="md">
          {GLASS_MATERIALS.map((material) => (
            <Sample key={material} tone="base" emphasis="surface" material={material} bordered radius="md" style={{ flex: 1 }} label={`material="${material}"`} />
          ))}
        </Stack>
      </Stack>
    </Box>
  ),
};

const RADIUS_PROPS = [
  'radius', 'radiusTop', 'radiusBottom', 'radiusStart', 'radiusEnd',
  'radiusTopStart', 'radiusTopEnd', 'radiusBottomStart', 'radiusBottomEnd',
] as const;
const RADIUS_STEPS = ['0', 'xs', 'sm', 'md', 'lg'] as const;

export const Radii: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Every radius prop (all corners, each side and each corner) with every step of the scale, plus combined props where a corner beats a side and a side beats `radius`.',
      },
    },
  },
  render: () => (
    <Box style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 17rem)', gap: '1.5rem' }}>
      {RADIUS_PROPS.map((prop) => (
        <Stack key={prop} gap="sm">
          <Stack orientation="horizontal" gap="sm" wrap>
            {RADIUS_STEPS.map((step) => (
              <Box key={step} {...{ [prop]: step }} bordered p="md" variant="secondary" style={{ minWidth: '2.5rem', textAlign: 'center' }}>
                {step}
              </Box>
            ))}
          </Stack>
          <Text variant="caption">{prop}</Text>
        </Stack>
      ))}
      <Stack gap="sm">
        <Stack orientation="horizontal" gap="sm" wrap>
          <Box radiusTopStart="lg" radiusBottomEnd="lg" bordered p="md" variant="secondary">two corners</Box>
          <Box radius="lg" radiusTopStart="0" bordered p="md" variant="secondary">corner beats radius</Box>
          <Box radiusTop="lg" radiusTopEnd="0" bordered p="md" variant="secondary">corner beats side</Box>
        </Stack>
        <Text variant="caption">combined props</Text>
      </Stack>
    </Box>
  ),
};
export const Borders: Story = {
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        story: '`bordered` draws every edge or one side (`start` and `end` follow the writing direction), `borderWidth` and `borderType` style it, and `outline` carries a border that `bordered={false}` removes.',
      },
    },
  },
  render: () => (
    <Stack>
      <Sample radius="md" label="bordered unset: no border" />
      <Sample bordered radius="md" label="bordered" />
      <Sample bordered="top" label='bordered="top"' />
      <Sample bordered="bottom" label='bordered="bottom"' />
      <Sample bordered="left" label='bordered="left"' />
      <Sample bordered="right" label='bordered="right"' />
      <Sample bordered="start" label='bordered="start"' />
      <Sample bordered="end" label='bordered="end"' />
      <Sample bordered borderWidth="thin" radius="md" label="thin" />
      <Sample bordered borderWidth="thick" radius="md" label="thick" />
      <Sample bordered borderType="solid" radius="md" label="solid" />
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

export const Dividers: Story = {
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        story: '`divided` draws a line between the direct children and none after the last, so with `bordered` the box edge is not doubled. `y` separates stacked children, `x` separates side by side ones and follows the writing direction. It takes the width and type of `borderWidth` and `borderType`.',
      },
    },
  },
  render: () => (
    <Stack gap="lg">
      <Box bordered radius="md" divided="y">
        <Sample label='divided="y"' />
        <Sample label="second" />
        <Sample label="third" />
      </Box>
      <Box bordered radius="md" divided="x" style={{ display: 'flex' }}>
        <Sample label='divided="x"' />
        <Sample label="second" />
        <Sample label="third" />
      </Box>
      <Box bordered radius="md" divided="y" borderType="dashed" borderWidth="thick">
        <Sample label="dashed thick" />
        <Sample label="second" />
      </Box>
    </Stack>
  ),
};

export const InlineBorders: Story = {
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        story: 'In `dir="rtl"`, `start` and `end` swap sides with the writing direction, while `left` and `right` stay put.',
      },
    },
  },
  render: () => (
    <Stack gap="lg">
      {(['ltr', 'rtl'] as const).map((direction) => (
        <Stack key={direction} dir={direction} gap="sm">
          <Text variant="caption">{`dir="${direction}"`}</Text>
          <Sample bordered="start" label='bordered="start"' />
          <Sample bordered="end" label='bordered="end"' />
          <Sample bordered="left" label='bordered="left"' />
        </Stack>
      ))}
    </Stack>
  ),
};

export const Shadows: Story = {
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        story: '`shadow` sets the elevation role, and `none` clears an elevation inherited from a parent.',
      },
    },
  },
  render: () => (
    <Stack gap="xl">
      {(['none', 'resting', 'raised', 'floating', 'overlay'] as const).map((shadow) => (
        <Sample key={shadow} shadow={shadow} radius="md" label={`shadow="${shadow}"`} />
      ))}
    </Stack>
  ),
};

const PADDING_STEPS = ['sm', 'md', 'lg', 'xl', '2xl'] as const;
const SIDE_PADDING_PROPS = ['px', 'py', 'pt', 'pb', 'ps', 'pe'] as const;

export const Paddings: Story = {
  parameters: {
    docs: {
      description: {
        story: '`p` pads every side at one step, each axis and side prop takes the same steps plus `0`, and a side overrides its axis.',
      },
    },
  },
  render: () => (
    <Box style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 14rem)', gap: '1rem 1.5rem', alignItems: 'start' }}>
      <Captioned caption="p">
        <Stack gap="sm">
          {PADDING_STEPS.map((p) => <Sample key={p} p={p} bordered label={`p="${p}"`} />)}
        </Stack>
      </Captioned>
      {SIDE_PADDING_PROPS.map((prop) => (
        <Captioned key={prop} caption={`${prop}, other sides unpadded`}>
          <Stack gap="sm">
            {[...PADDING_STEPS, '0'].map((step) => (
              <Box key={step} {...{ [prop]: step }} bordered style={{ minHeight: '1.5rem' }}>
                <Text>{`${prop}="${step}"`}</Text>
              </Box>
            ))}
          </Stack>
        </Captioned>
      ))}
      <Captioned caption="combined props">
        <Stack gap="sm">
          <Sample px="xl" py="sm" bordered label='px="xl" py="sm"' />
          <Sample px="xl" ps="0" bordered label='px="xl" ps="0"' />
          <Sample py="lg" pb="0" bordered label='py="lg" pb="0"' />
        </Stack>
      </Captioned>
    </Box>
  ),
};

const MARGIN_STEPS = ['xxs', 'xs', 'sm', 'md', 'lg'] as const;
const SIDE_MARGIN_PROPS = ['mx', 'my', 'mt', 'mb', 'ms', 'me'] as const;

export const Margins: Story = {
  parameters: {
    docs: {
      description: {
        story: '`m` sets every side at one step. Each axis and side prop takes the same steps plus `0`, and a side overrides its axis. `mx="auto"` centers the box in its container.',
      },
    },
  },
  render: () => (
    <Box style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 14rem)', gap: '1rem 1.5rem', alignItems: 'start' }}>
      <Captioned caption="m">
        <Stack gap="sm">
          {MARGIN_STEPS.map((m) => (
            <Box key={m} bordered>
              <Sample m={m} bordered label={`m="${m}"`} />
            </Box>
          ))}
        </Stack>
      </Captioned>
      {SIDE_MARGIN_PROPS.map((prop) => (
        <Captioned key={prop} caption={prop}>
          <Stack gap="sm">
            {[...MARGIN_STEPS, '0'].map((step) => (
              <Box key={step} bordered>
                <Sample {...{ [prop]: step }} bordered label={`${prop}="${step}"`} />
              </Box>
            ))}
          </Stack>
        </Captioned>
      ))}
      <Captioned caption="mx auto">
        <Box bordered>
          <Sample mx="auto" width="sm" bordered label='mx="auto"' />
        </Box>
      </Captioned>
    </Box>
  ),
};

export const Widths: Story = {
  parameters: {
    docs: { description: { story: '`width` takes a step of the `--surface-w-*` scale, or `full` for 100% of the width.' } },
  },
  render: () => (
    <Stack style={{ width: '60rem' }}>
      {WIDTHS.map((width) => (
        <Sample key={width} width={width} variant="secondary" radius="sm" label={`width="${width}"`} />
      ))}
    </Stack>
  ),
};

export const MaxWidths: Story = {
  parameters: {
    docs: { description: { story: '`maxWidth` caps the width at a step of the `--surface-w-*` scale, or at `full` for 100%. A box narrower than its cap keeps its own width.' } },
  },
  render: () => (
    <Stack style={{ width: '60rem' }}>
      {WIDTHS.map((maxWidth) => (
        <Sample key={maxWidth} width="full" maxWidth={maxWidth} variant="secondary" radius="sm" label={`maxWidth="${maxWidth}"`} />
      ))}
    </Stack>
  ),
};

export const MinWidths: Story = {
  parameters: {
    docs: { description: { story: '`minWidth` keeps a box from shrinking below a step of the `--surface-w-*` scale, so short content still gets that width.' } },
  },
  render: () => (
    <Stack style={{ width: '60rem' }}>
      {WIDTHS.map((minWidth) => (
        <Sample key={minWidth} alignSelf="start" minWidth={minWidth} variant="secondary" radius="sm" label={`minWidth="${minWidth}"`} />
      ))}
    </Stack>
  ),
};

export const Heights: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`height` takes a step of the `--surface-h-*` scale, shown at half size so `2xl` fits, or `full` for 100% of a parent with a set height.',
      },
    },
  },
  render: () => (
    <Stack gap="xl">
      <Captioned caption="steps, shown at half size">
        <Box style={{ zoom: 0.5, display: 'flex', alignItems: 'flex-end', gap: '1rem' }}>
          {HEIGHTS.map((height) => (
            <Sample key={height} height={height} width="xs" variant="secondary" radius="sm" label={`height="${height}"`} />
          ))}
        </Box>
      </Captioned>
      <Captioned caption='height="full" inside a parent that is 8rem high'>
        <Box style={{ height: '8rem', width: '8rem' }}>
          <Sample height="full" width="full" variant="secondary" radius="sm" label='height="full"' />
        </Box>
      </Captioned>
    </Stack>
  ),
};
export const Zs: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`z` orders a box over its siblings. Each flex item overlaps the next one; it stays on top once its step is above `base`.',
      },
    },
  },
  render: () => (
    <Stack gap="xl">
      {ZS.map((z) => (
        <Captioned key={z} caption={`z="${z}" over a base sibling`}>
          <Box style={{ display: 'flex' }}>
            <Sample z={z} variant="secondary" radius="md" label={`z="${z}"`} />
            <Sample z="base" variant="primary" radius="md" label="base" style={{ marginInlineStart: '-1.5rem' }} />
          </Box>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Positions: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Each box is moved 1rem by `inset` to show its scheme: `static` ignores it, `relative` shifts from its place, `absolute` leaves the flow and anchors to the frame.',
      },
    },
  },
  render: () => (
    <Stack orientation="horizontal" gap="xl" align="start">
      {(['static', 'relative', 'absolute'] as const).map((position) => (
        <Captioned key={position} caption={`position="${position}"`}>
          <Box position="relative" variant="outline" radius="md" height="sm" width="sm">
            <Sample position={position} variant="secondary" radius="md" label={position} style={{ inset: '1rem auto auto 1rem' }} />
          </Box>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Offsets: Story = {
  parameters: { docs: { description: { story: 'A sticky box holds to the edge it has an offset from while the frame scrolls.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="xl" align="start">
      {(['top', 'bottom'] as const).map((edge) => (
        <Captioned key={edge} caption={`${edge}="0"`}>
          <Box variant="outline" radius="md" height="sm" width="sm" overflowY="auto" tabIndex={0}>
            {edge === 'bottom' && <Box height="md" p="md">Rows above</Box>}
            <Sample position="sticky" {...{ [edge]: '0' }} variant="secondary" label="Stays in view" />
            {edge === 'top' && <Box height="md" p="md">Rows below</Box>}
          </Box>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Overflows: Story = {
  parameters: { docs: { description: { story: 'Content taller and wider than the frame, for each `overflow` value.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="4xl" align="start" wrap>
      {OVERFLOWS.map((overflow) => (
        <Captioned key={overflow} caption={`overflow="${overflow}"`}>
          <Box overflow={overflow} variant="outline" radius="md" height="xs" width="xs">
            <Box style={{ width: '10rem', height: '10rem', background: 'var(--surface-muted, #8884)' }}>{overflow}</Box>
          </Box>
        </Captioned>
      ))}
      <Captioned caption='overflowX="hidden" overflowY="auto"'>
        <Box overflow="scroll" overflowX="hidden" overflowY="auto" variant="outline" radius="md" height="xs" width="xs">
          <Box style={{ width: '10rem', height: '10rem', background: 'var(--surface-muted, #8884)' }}>x hidden, y auto</Box>
        </Box>
      </Captioned>
    </Stack>
  ),
};

export const TextAlignments: Story = {
  parameters: {
    storyWidth: 'sm',
    docs: { description: { story: 'Align text to the inline start, center, or end of the box.' } },
  },
  render: () => (
    <Stack gap="sm">
      {TEXT_ALIGNMENTS.map((textAlign) => (
        <Sample key={textAlign} textAlign={textAlign} label={textAlign} bordered />
      ))}
    </Stack>
  ),
};

export const Visibility: Story = {
  parameters: {
    docs: {
      description: {
        story: '`hideBelow` hides a box under a breakpoint (`sm` 40rem, `md` 48rem, `lg` 64rem) and `hideFrom` hides it from that width up, also over the display of a `Flex`. The check resizes the viewport, so it runs only under Vitest.',
      },
    },
  },
  render: () => (
    <Box style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 11rem)', gap: '1.5rem' }}>
      {BREAKPOINTS.flatMap((breakpoint) => VISIBILITY_PROPS.map((prop) => (
        <Captioned key={`${prop}-${breakpoint}`} caption={`${prop}="${breakpoint}"`}>
          <Box style={{ minHeight: '3rem' }}>
            <Flex {...{ [prop]: breakpoint }} data-testid={`${prop}-${breakpoint}`} variant="secondary" radius="sm" p="md">
              Shown
            </Flex>
          </Box>
        </Captioned>
      )))}
    </Box>
  ),
  play: async ({ canvas }) => {
    // `vitest/browser` throws outside Vitest.
    if (import.meta.env.MODE !== 'test') return;
    const { page } = await import('vitest/browser');
    const minWidths = { sm: 640, md: 768, lg: 1024 };
    const { innerWidth, innerHeight } = window;
    try {
      for (const breakpoint of BREAKPOINTS) {
        for (const viewportWidth of [minWidths[breakpoint] - 1, minWidths[breakpoint]]) {
          await page.viewport(viewportWidth, innerHeight);
          const isWide = viewportWidth >= minWidths[breakpoint];
          await waitFor(async () => {
            const below = canvas.getByTestId(`hideBelow-${breakpoint}`);
            const from = canvas.getByTestId(`hideFrom-${breakpoint}`);
            await (isWide ? expect(below).toBeVisible() : expect(below).not.toBeVisible());
            await (isWide ? expect(from).not.toBeVisible() : expect(from).toBeVisible());
          });
        }
      }
    } finally {
      await page.viewport(innerWidth, innerHeight);
    }
  },
};

export const Gaps: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`gap` spaces the children of a flex or grid box and does nothing on a plain box; every step is shown on a flex box.',
      },
    },
  },
  render: () => {
    const examples = [
      { caption: 'plain: gap ignored', gap: 'lg' as const, display: undefined },
      ...GAPS.map((gap) => ({ caption: `flex, gap="${gap}"`, gap, display: 'flex' })),
      { caption: 'grid, gap="lg"', gap: 'lg' as const, display: 'grid' },
    ];
    return (
      <Box style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 16rem)', gap: '1.5rem' }}>
        {examples.map(({ caption, gap, display }) => (
          <Captioned key={caption} caption={caption}>
            <Box bordered radius="md" p="md" gap={gap} style={{ display, width: '100%' }}>
              <Sample variant="secondary" radius="sm" label="1" />
              <Sample variant="secondary" radius="sm" label="2" />
            </Box>
          </Captioned>
        ))}
      </Box>
    );
  },
};
export const Bleed: Story = {
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        story: 'The container declares its padding per side as `--inset-*`, `bleed` cancels it, and `p="inset"` or `px="inset"` pads the bleeding box back.',
      },
    },
  },
  render: () => (
    <Sample bordered radius="md" p="xl">
      <Stack>
        <Sample bordered label="Inside the container padding" />
        <Sample bleed="x" p="inset" variant="secondary" label='bleed="x" p="inset"' />
        <Sample bleed="x" px="inset" variant="secondary" label='bleed="x" px="inset"' />
      </Stack>
    </Sample>
  ),
};

export const BleedUnevenPadding: Story = {
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        story: 'A container that pads each axis on its own step tells its descendants the padding of every side, so a bleeding child reaches each edge exactly: the inline axis by `xl`, the block axis by `sm`.',
      },
    },
  },
  render: () => (
    <Sample bordered radius="md" px="xl" py="sm">
      <Stack>
        <Sample bordered label="Inside the container padding" />
        <Sample bleed="all" p="inset" variant="secondary" label='bleed="all" p="inset"' />
      </Stack>
    </Sample>
  ),
};

const INSET_PROPS = ['p', ...SIDE_PADDING_PROPS] as const;

export const InheritedInset: Story = {
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        story: '`inset` pads with the `--inset-*` of the surrounding container, here a box with `p="xl"`; on the axis and side props `0` pads nothing, and `p` compares unset with `inset`.',
      },
    },
  },
  render: () => (
    <Sample bordered radius="md" p="xl">
      <Stack gap="sm">
        {INSET_PROPS.map((prop) => (
          <Stack key={prop} orientation="horizontal" gap="sm">
            {(prop === 'p' ? [undefined, 'inset'] : ['0', 'inset']).map((step) => (
              <Box key={step ?? 'unset'} {...(step === undefined ? {} : { [prop]: step })} variant="secondary" style={{ flex: 1, minHeight: '1.5rem' }}>
                <Text>{step === undefined ? `${prop} unset` : `${prop}="${step}"`}</Text>
              </Box>
            ))}
          </Stack>
        ))}
      </Stack>
    </Sample>
  ),
};

export const BleedDirections: Story = {
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        story: 'Each `bleed` direction in its own padded container, so the negative margins do not overlap.',
      },
    },
  },
  render: () => (
    <Stack gap="lg">
      {(['x', 'y', 'all', 'top', 'bottom', 'start', 'end'] as const).map((bleed) => (
        <Sample key={bleed} bordered radius="md" p="xl">
          <Sample bleed={bleed} variant="secondary" label={`bleed="${bleed}"`} />
        </Sample>
      ))}
    </Stack>
  ),
};

export const FlexItems: Story = {
  parameters: {
    storyWidth: 'md',
    docs: { description: { story: '`flex` sizes a box inside a flex container: `grow` from its content, or a weight from 1 to 4 of the free space.' } },
  },
  render: () => (
    <Stack gap="lg">
      {(['grow', '1', '2', '3', '4'] as const).map((flex) => (
        <Captioned key={flex} caption={`flex="${flex}" beside a flex="1" box`}>
          <Box style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
            <Sample flex={flex} variant="secondary" radius="sm" label={flex} />
            <Sample flex="1" variant="secondary" radius="sm" label="1" />
          </Box>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const AlignSelves: Story = {
  parameters: {
    docs: { description: { story: '`alignSelf` places one item on the cross axis of its flex container, over the container\'s alignment.' } },
  },
  render: () => (
    <Box style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', height: '8rem' }}>
      {ALIGN_SELVES.map((alignSelf) => (
        <Box key={alignSelf} alignSelf={alignSelf} variant="secondary" radius="sm" p="md">{alignSelf}</Box>
      ))}
    </Box>
  ),
};

export const Render: Story = {
  parameters: {
    storyWidth: 'md',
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
    storyWidth: 'md',
    docs: {
      description: {
        story:
          'A panel built from Box alone: the container pads and rounds, and the header and footer bleed to its edges while their content stays aligned with `px="inset"`.',
      },
    },
  },
  render: () => (
    <Box bordered radius="md" shadow="raised" p="xl" style={{ overflow: 'hidden' }}>
      <Stack>
        <Box bleed="top" variant="secondary" px="inset" py="md">
          <Text render={<strong />}>Panel title</Text>
        </Box>
        <Text render={<p />} style={{ margin: 0 }}>Body content sits inside the container padding.</Text>
        <Box bleed="bottom" bordered="top" px="inset" py="md">
          <Text>Footer</Text>
        </Box>
      </Stack>
    </Box>
  ),
};

export const Screen: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: '`screen` sizes a box to the viewport on each of `width`, `height`, their `max` and their `min`.' } },
  },
  render: () => (
    <Box style={{ height: '6rem', overflow: 'hidden' }}>
      <Box data-testid="width" width="screen" variant="secondary">width</Box>
      <Box data-testid="height" height="screen" variant="secondary">height</Box>
      <Box data-testid="max-width" style={{ width: '300vw' }} maxWidth="screen" variant="secondary">maxWidth</Box>
      <Box data-testid="max-height" style={{ height: '300dvh' }} maxHeight="screen" variant="secondary">maxHeight</Box>
      <Box data-testid="min-width" minWidth="screen" variant="secondary">minWidth</Box>
      <Box data-testid="min-height" minHeight="screen" variant="secondary">minHeight</Box>
    </Box>
  ),
};
