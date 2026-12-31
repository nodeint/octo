import type { Meta, StoryObj } from '@storybook/react-vite';
import { Media } from '@workspace/ds/media';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { StarIcon } from '../support/icons';
import { Captioned, Matrix } from '../support/matrix';
import { SEMANTIC_TONES, SWATCH_TONES } from '../support/tones';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const RATIOS = ['1:1', '4:3', '3:4', '16:9', '9:16'] as const;
const VARIANTS = [
  'primary',
  'secondary',
  'destructive',
  'outline',
  'success',
  'warning',
  'info',
  'plain',
  'subtle',
] as const;
const TONES = [...SEMANTIC_TONES, ...SWATCH_TONES] as const;
const EMPHASES = ['control-solid', 'control-soft', 'control-ghost', 'control-subtle'] as const;

function picture(color: string): string {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">'
    + `<rect width="160" height="160" fill="${color}"/>`
    + '<circle cx="110" cy="50" r="18" fill="#fff" fill-opacity=".7"/>'
    + '<path d="M0 160 55 80l40 50 25-30 40 60z" fill="#fff" fill-opacity=".5"/></svg>';

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const meta = {
  title: 'Components/Media',
  component: Media,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'inline-radio',
      options: [...SIZES, 'fill'],
      description: 'The step of the mark. `fill` is as wide as its container and square.',
    },
    ratio: { control: 'inline-radio', options: RATIOS, description: 'Width to height. Default `1:1`.' },
    kind: {
      control: 'inline-radio',
      options: ['default', 'image'],
      description: '`image` fills the step and clips its `img`; `default` hugs its content.',
    },
    variant: { control: 'select', options: VARIANTS, description: 'A preset tone and emphasis pair.' },
    tone: { control: 'select', options: [undefined, ...TONES], description: 'Which colors. Pass it with `emphasis`.' },
    emphasis: { control: 'select', options: [undefined, ...EMPHASES], description: 'How the colors are painted.' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A small square or ratio-shaped mark that holds an icon or an image, such as an avatar or a logo. '
          + 'Use it beside text or in a Header or Card. Use a plain `img` when the picture needs no frame.',
      },
    },
  },
} satisfies Meta<typeof Media>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { size: 'md' },
  parameters: {
    storyWidth: 'md',
    docs: { description: { story: 'A mark holding an icon, or an image when `kind` is `image`, with controls for its size, ratio and paint.' } },
  },
  render: (args) => (
    <Media {...args}>
      {args.kind === 'image' ? <img src={picture('#6366f1')} alt="" /> : <StarIcon />}
    </Media>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size step, smallest first.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="xl" align="end">
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Media size={size}>
            <StarIcon />
          </Media>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Every variant preset, captioned with its name.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="xl" wrap>
      {VARIANTS.map((variant) => (
        <Captioned key={variant} caption={variant}>
          <Media variant={variant}>
            <StarIcon />
          </Media>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const ToneAndEmphasis: Story = {
  parameters: { docs: { description: { story: 'Every semantic and swatch tone with every emphasis, set with `tone` and `emphasis`.' } } },
  render: () => (
    <Matrix rows={TONES} columns={EMPHASES} parts={2}>
      {(tone, emphasis) => (
        <Media tone={tone} emphasis={emphasis}>
          <StarIcon />
        </Media>
      )}
    </Matrix>
  ),
};

export const Ratios: Story = {
  parameters: { docs: { description: { story: 'Every ratio as an icon mark and as an image, captioned with the ratio.' } } },
  render: () => (
    <Matrix rows={['icon', 'image'] as const} columns={RATIOS}>
      {(row, ratio) => row === 'icon'
        ? (
          <Media size="lg" ratio={ratio}>
            <StarIcon />
          </Media>
        )
        : (
          <Media size="lg" kind="image" ratio={ratio}>
            <img src={picture('#6366f1')} alt="" />
          </Media>
        )}
    </Matrix>
  ),
};

export const Fill: Story = {
  parameters: {
    storyWidth: 'md',
    docs: { description: { story: '`size="fill"` is as wide as its container, as an icon mark and as an image.' } },
  },
  render: () => (
    <Stack gap="xl">
      <Media size="fill">
        <StarIcon />
      </Media>
      <Media size="fill" ratio="16:9" kind="image">
        <img src={picture('#10b981')} alt="" />
      </Media>
    </Stack>
  ),
};

export const BesideText: Story = {
  parameters: { docs: { description: { story: 'A small mark beside a label and a description.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="lg">
      <Media>
        <StarIcon />
      </Media>
      <Stack gap="xs">
        <Text variant="label">Database</Text>
        <Text variant="description">A small mark beside text.</Text>
      </Stack>
    </Stack>
  ),
};
