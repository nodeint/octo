import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Stack } from '@workspace/ds/stack';
import { TextButton } from '@workspace/ds/text-button';
import { expect, fn, userEvent } from 'storybook/test';

import { ArrowIcon } from '../support/icons';
import { Captioned, Matrix } from '../support/matrix';
import { SEMANTIC_TONES, SWATCH_TONES } from '../support/tones';

const TONES = [...SEMANTIC_TONES, ...SWATCH_TONES] as const;
const EMPHASES = ['control-ghost', 'control-subtle'] as const;
const VARIANTS = ['primary', 'ghost', 'subtle', 'destructive', 'info', 'success', 'warning'] as const;
const UNDERLINES = ['none', 'hover', 'always'] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const JUSTIFICATIONS = ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'] as const;

const meta = {
  title: 'Components/TextButton',
  component: TextButton,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: VARIANTS,
      description: 'A preset, as on Button. Use it, or `tone` with `emphasis`, not both.',
      table: { defaultValue: { summary: 'primary' } },
    },
    tone: {
      control: 'select',
      options: TONES,
      description: 'Which colors the text is painted with.',
      table: { defaultValue: { summary: 'primary' } },
    },
    emphasis: {
      control: 'inline-radio',
      options: EMPHASES,
      description: '`ghost` keeps the full text color; `ghost-subtle` rests subtle.',
      table: { defaultValue: { summary: 'control-ghost' } },
    },
    underline: {
      control: 'inline-radio',
      options: UNDERLINES,
      description: 'When the text is underlined.',
      table: { defaultValue: { summary: 'none' } },
    },
    size: {
      control: 'inline-radio',
      options: SIZES,
      description: 'The gap, icon size, radius and text step of the Button size set.',
      table: { defaultValue: { summary: 'md' } },
    },
    justify: {
      control: 'select',
      options: JUSTIFICATIONS,
      description: 'Aligns the label and icon along the main axis of the button when it has spare space.',
      table: { defaultValue: { summary: 'flex-start' } },
    },
    disabled: { control: 'boolean', description: 'Disables the button natively.' },
    render: { control: false, description: 'Swaps the rendered element. For navigation use LinkButton.' },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'A native `<button type="button">` that shares `Button`\'s paint but never draws a border or a background.',
          'Use it for a quiet command; use Button for a prominent one and LinkButton for navigation.',
          '',
          'Accessibility contract:',
          '',
          '- Content is phrasing content with no interactive descendants.',
          '- An icon-only button needs `aria-label`.',
          '- Disable it with native `disabled`. `aria-disabled` only paints the disabled state.',
          '- It is meant for short labels: it is `inline-flex`, so its label does not wrap.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof TextButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: {
    docs: { description: { story: 'The default button: primary tone, `control-ghost` emphasis, underlined on hover.' } },
  },
  args: { children: 'Undo', onClick: fn() },
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole('button', { name: 'Undo' });
    await expect(button.tagName).toBe('BUTTON');
    await expect(button).toHaveAttribute('type', 'button');
    await expect(button).toHaveAttribute('data-control', 'action');
    await expect(button).toHaveAttribute('data-tone', 'primary');
    await expect(button).toHaveAttribute('data-emphasis', 'control-ghost');
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Variants: Story = {
  parameters: {
    docs: { description: { story: 'The presets that stay distinct without a fill or a border.' } },
  },
  render: () => (
    <Stack orientation="horizontal" gap="lg">
      {VARIANTS.map((variant) => (
        <TextButton key={variant} variant={variant}>{variant}</TextButton>
      ))}
    </Stack>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'primary' })).toHaveAttribute('data-tone', 'primary');
    await expect(canvas.getByRole('button', { name: 'primary' })).toHaveAttribute('data-emphasis', 'control-ghost');
    await expect(canvas.getByRole('button', { name: 'ghost' })).toHaveAttribute('data-tone', 'base');
    await expect(canvas.getByRole('button', { name: 'ghost' })).toHaveAttribute('data-emphasis', 'control-ghost');
    await expect(canvas.getByRole('button', { name: 'subtle' })).toHaveAttribute('data-tone', 'base');
    await expect(canvas.getByRole('button', { name: 'subtle' })).toHaveAttribute('data-emphasis', 'control-subtle');
    await expect(canvas.getByRole('button', { name: 'destructive' })).toHaveAttribute('data-tone', 'destructive');
    await expect(canvas.getByRole('button', { name: 'destructive' })).toHaveAttribute('data-emphasis', 'control-ghost');
    await expect(canvas.getByRole('button', { name: 'info' })).toHaveAttribute('data-tone', 'info');
    await expect(canvas.getByRole('button', { name: 'info' })).toHaveAttribute('data-emphasis', 'control-ghost');
    await expect(canvas.getByRole('button', { name: 'success' })).toHaveAttribute('data-tone', 'success');
    await expect(canvas.getByRole('button', { name: 'success' })).toHaveAttribute('data-emphasis', 'control-ghost');
    await expect(canvas.getByRole('button', { name: 'warning' })).toHaveAttribute('data-tone', 'warning');
    await expect(canvas.getByRole('button', { name: 'warning' })).toHaveAttribute('data-emphasis', 'control-ghost');
  },
};

export const ToneAndEmphasis: Story = {
  parameters: {
    docs: { description: { story: 'Every tone in both emphases, and a text button never draws a fill or a border.' } },
  },
  render: () => (
    <Matrix columns={EMPHASES} rows={TONES} parts={2}>
      {(tone, emphasis) => <TextButton tone={tone} emphasis={emphasis}>Button text</TextButton>}
    </Matrix>
  ),
};

export const Underlines: Story = {
  parameters: {
    docs: { description: { story: '`none` (default), `hover` and `always`.' } },
  },
  render: () => (
    <Stack orientation="horizontal" gap="lg">
      {UNDERLINES.map((underline) => (
        <TextButton key={underline} underline={underline}>{underline}</TextButton>
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Every size; the default is `md`.' } },
  },
  render: () => (
    <Stack orientation="horizontal" gap="lg">
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}><TextButton size={size}>Read more <ArrowIcon /></TextButton></Captioned>
      ))}
    </Stack>
  ),
  play: async ({ canvas }) => {
    const buttons = canvas.getAllByRole('button');
    await expect(buttons[0]).toHaveAttribute('data-control-size', 'xs');
    await expect(buttons[1]).toHaveAttribute('data-control-size', 'sm');
  },
};

export const Justifications: Story = {
  parameters: {
    storyWidth: 'sm',
    docs: { description: { story: 'Compare how each value distributes extra space around the label and icon; the default is `flex-start`.' } },
  },
  render: () => (
    <Box style={{ display: 'grid', gap: '0.75rem' }}>
      {JUSTIFICATIONS.map((justify) => (
        <Captioned key={justify} caption={justify}>
          <TextButton justify={justify} style={{ justifySelf: 'stretch' }}>
            Read more <ArrowIcon />
          </TextButton>
        </Captioned>
      ))}
    </Box>
  ),
  play: async ({ canvas }) => {
    const [first] = canvas.getAllByRole('button');
    await expect(first).toHaveAttribute('data-box-flex-justify', 'flex-start');
  },
};

export const Disabled: Story = {
  parameters: {
    docs: { description: { story: 'Native `disabled` paints the disabled color and stops click and keyboard activation.' } },
  },
  args: { children: 'Disabled', disabled: true, onClick: fn() },
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole('button', { name: 'Disabled' });
    await expect(button).toBeDisabled();
    // Skip the pointer-events check so the click is still dispatched; a disabled button must swallow it.
    await userEvent.setup({ pointerEventsCheck: 0 }).click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const WithIcon: Story = {
  parameters: {
    docs: { description: { story: 'An inline svg sits beside the label at the icon size.' } },
  },
  render: () => <TextButton>Read more <ArrowIcon /></TextButton>,
};

export const IconOnly: Story = {
  parameters: {
    docs: { description: { story: 'An icon-only button needs `aria-label`.' } },
  },
  render: () => <TextButton aria-label="Next page"><ArrowIcon /></TextButton>,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Next page' })).toBeInTheDocument();
  },
};

export const LongLabel: Story = {
  parameters: {
    docs: { description: { story: 'The label does not wrap, so a long one stays on a single line.' } },
  },
  render: () => <TextButton>A label that is much longer than a typical text button</TextButton>,
};
