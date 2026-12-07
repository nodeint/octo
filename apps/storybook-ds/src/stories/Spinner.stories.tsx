import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Input } from '@workspace/ds/input';
import { InputGroup, InputGroupAddon } from '@workspace/ds/input-group';
import type { MediaSize } from '@workspace/ds/media';
import { Media } from '@workspace/ds/media';
import type { SpinnerSize, SpinnerVariant } from '@workspace/ds/spinner';
import { Spinner } from '@workspace/ds/spinner';
import { Stack } from '@workspace/ds/stack';

import { Captioned } from '../support/matrix';

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const satisfies readonly SpinnerSize[];

const MEDIA_SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const satisfies readonly MediaSize[];

const VARIANTS = ['ring', 'spokes', 'dots', 'pulse'] as const satisfies readonly SpinnerVariant[];

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'inline-radio',
      options: SIZES,
      description: 'The icon step the spinner is drawn at. A parent that sets `--icon-size` wins over it.',
    },
    variant: {
      control: 'inline-radio',
      options: VARIANTS,
      description: 'The shape: a turning `ring`, a wheel of `spokes`, three `dots`, or a swelling `pulse`.',
    },
    className: { table: { disable: true } },
    style: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component:
          'A rotating glyph for a wait of unknown shape or length. '
          + 'It draws its own SVG, so it needs no icon pack. It is announced as a status named "Loading"; change the name with `aria-label`, or hide it with `aria-hidden` when nearby text already says the wait. '
          + 'Use `Skeleton` instead when the shape of the content that loads is known.',
      },
    },
  },
} satisfies Meta<typeof Spinner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { variant: 'ring', size: 'md' },
  parameters: { docs: { description: { story: 'The default spinner. Use the controls to change its shape and size.' } } },
};

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Every shape, drawn in the text color.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="2xl" align="end">
      {VARIANTS.map((variant) => (
        <Captioned key={variant} caption={variant}>
          <Spinner variant={variant} size="lg" />
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first. each at its icon step.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="2xl" align="end">
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Spinner size={size} />
        </Captioned>
      ))}
    </Stack>
  ),
};

export const InButton: Story = {
  parameters: { docs: { description: { story: 'A disabled button shows a spinner before its label while an action runs; the spinner is `aria-hidden` where the label already says it.' } } },
  render: () => (
    <Stack gap="lg">
      <Button disabled>
        <Spinner aria-hidden="true" />
        Loading...
      </Button>
      <Button variant="outline" disabled>
        <Spinner />
        Please wait
      </Button>
    </Stack>
  ),
};

export const InMedia: Story = {
  parameters: {
    docs: { description: { story: 'In a `Media` the spinner takes the glyph size of the media step, and the frame keeps its paint.' } },
  },
  render: () => (
    <Stack orientation="horizontal" gap="xl" align="end">
      {MEDIA_SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Media size={size} variant="info">
            <Spinner />
          </Media>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const InInputGroup: Story = {
  parameters: {
    storyWidth: 'md',
    docs: { description: { story: 'A spinner in the end addon of a disabled input shows that a message is being sent.' } },
  },
  render: () => (
    <InputGroup>
      <Input aria-label="Message" placeholder="Send a message..." disabled />
      <InputGroupAddon align="inline-end">
        <Spinner />
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'Inside a `dir="rtl"` wrapper the spinner sits at the start, on the right.' } } },
  render: () => (
    <div dir="rtl">
      <Button disabled>
        <Spinner />
        جاري المعالجة...
      </Button>
    </div>
  ),
};
