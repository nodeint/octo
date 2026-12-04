import type { Meta, StoryObj } from '@storybook/react-vite';
import { LinkButton } from '@workspace/ds/link-button';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

import { ArrowIcon } from '../support/icons';
import { Matrix } from '../support/matrix';
import { browserPointer } from '../support/pointer';
import { SEMANTIC_TONES, SWATCH_TONES } from '../support/tones';

const TONES = [...SEMANTIC_TONES, ...SWATCH_TONES] as const;
const EMPHASES = ['ghost', 'ghost-subtle'] as const;
const UNDERLINES = ['none', 'hover', 'always'] as const;

/** Stands in for a router link (`<Link to>`): a component that receives the props and renders the anchor itself. */
function RouterLink({ to, ...props }: React.ComponentProps<'a'> & { to: string }): React.JSX.Element {
  return <a href={to} data-router-link="" {...props} />;
}

const meta = {
  title: 'Components/LinkButton',
  component: LinkButton,
  tags: ['autodocs'],
  args: { href: '#' },
  argTypes: {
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
      table: { defaultValue: { summary: 'ghost' } },
    },
    underline: {
      control: 'inline-radio',
      options: UNDERLINES,
      description: 'When the text is underlined.',
      table: { defaultValue: { summary: 'hover' } },
    },
    href: { control: 'text', description: 'Where the link goes. Set it for navigation.' },
    render: { control: false, description: 'Swaps the rendered element, e.g. a router link.' },
    'aria-disabled': {
      control: 'inline-radio',
      options: [undefined, 'true'],
      description: 'Paints the disabled state and blocks the pointer. It does not stop keyboard activation.',
    },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'An `<a>` that shares `Button`\'s paint but never draws a border or a background. Use it for navigation;',
          'use Button for commands.',
          'Pass `render` to swap in a router link.',
          '',
          'Accessibility contract:',
          '',
          '- Content is phrasing content with no interactive descendants.',
          '- An icon-only link needs `aria-label`.',
          '- Set `href` for navigation.',
          '- `aria-disabled="true"` only paints the disabled state and blocks the pointer. It does not stop',
          '  Enter from following the link.',
          '- It is meant for short labels: a link is `inline-flex`, so its label does not wrap.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof LinkButton>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The computed color of a paint slot (`--variant-fg-hover`, ...) as the element sees it. */
function slotColor(element: HTMLElement, slot: string): string {
  const probe = document.createElement('span');
  probe.style.color = getComputedStyle(element).getPropertyValue(slot);
  document.body.append(probe);
  const { color } = getComputedStyle(probe);
  probe.remove();
  return color;
}

function bg(element: HTMLElement): string {
  return getComputedStyle(element).backgroundColor;
}

async function expectNoFillNoBorder(element: HTMLElement): Promise<void> {
  const style = getComputedStyle(element);
  await expect(['rgba(0, 0, 0, 0)', 'transparent']).toContain(bg(element));
  for (const side of ['Top', 'Right', 'Bottom', 'Left'] as const) {
    await expect(style[`border${side}Width`]).toBe('0px');
  }
}

export const Demo: Story = {
  parameters: {
    docs: { description: { story: 'The default link: primary tone, `ghost` emphasis, underlined on hover.' } },
  },
  args: { children: 'Docs', href: '/docs' },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Docs' });
    await expect(link.tagName).toBe('A');
    await expect(link).toHaveAttribute('href', '/docs');
    await expect(link).toHaveAttribute('data-slot', 'action-link');
    await expect(link).toHaveAttribute('data-paint', 'primary-ghost');
  },
};

export const ToneAndEmphasis: Story = {
  parameters: {
    docs: { description: { story: 'Every tone in both emphases, and a link never draws a fill or a border.' } },
  },
  render: () => (
    <Matrix columns={EMPHASES} rows={TONES} parts={2}>
      {(tone, emphasis) => <LinkButton href="#" tone={tone} emphasis={emphasis}>Link text</LinkButton>}
    </Matrix>
  ),
};

export const Underlines: Story = {
  parameters: {
    docs: { description: { story: '`none`, `hover` (default) and `always`.' } },
  },
  render: () => (
    <Stack orientation="horizontal" gap="lg">
      {UNDERLINES.map((underline) => (
        <LinkButton key={underline} href="#" underline={underline}>{underline}</LinkButton>
      ))}
    </Stack>
  ),
};

export const UnderlineOnHover: Story = {
  parameters: {
    docs: { description: { story: 'The underline appears on hover, and the hover part of the check runs only under Vitest because it needs a real browser pointer.' } },
  },
  args: { children: 'Hover me', href: '#', underline: 'hover' },
  play: async ({ canvas }) => {
    const pointer = await browserPointer();
    const link = canvas.getByRole('link', { name: 'Hover me' });
    await expect(getComputedStyle(link).textDecorationLine).toBe('none');
    await expect(getComputedStyle(link).textUnderlineOffset).toBe('4px');
    if (!pointer) return;
    await pointer.hover(link);
    await waitFor(() => expect(getComputedStyle(link).textDecorationLine).toBe('underline'));
    await pointer.unhover(link);
    await waitFor(() => expect(getComputedStyle(link).textDecorationLine).toBe('none'));
  },
};

export const FocusVisible: Story = {
  parameters: {
    docs: { description: { story: 'Keyboard focus shows a soft halo and no border, and the check runs only under Vitest because it needs a real Tab.' } },
  },
  render: () => <LinkButton href="#">Focused</LinkButton>,
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Focused' });
    // A real Tab, so the browser matches :focus-visible. Outside Vitest there is none, so the check is skipped.
    const pointer = await browserPointer();
    if (!pointer) return;
    await pointer.tab();
    await expect(link).toHaveFocus();
    // box-shadow transitions in, so wait for the halo to appear.
    await waitFor(() => expect(getComputedStyle(link).boxShadow).not.toBe('none'));
    await expect(getComputedStyle(link).borderTopWidth).toBe('0px');
  },
};

export const WithIcon: Story = {
  parameters: {
    docs: { description: { story: 'An inline svg next to the label, which is decorative and so `aria-hidden`.' } },
  },
  render: () => <LinkButton href="#">Read more <ArrowIcon /></LinkButton>,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Read more' })).toBeInTheDocument();
  },
};

export const IconOnly: Story = {
  parameters: {
    docs: { description: { story: 'An icon-only link has no text, so it needs `aria-label`.' } },
  },
  render: () => <LinkButton href="#" aria-label="Next page"><ArrowIcon /></LinkButton>,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Next page' })).toHaveAttribute('href', '#');
  },
};

export const ExternalLink: Story = {
  parameters: {
    docs: { description: { story: 'An external link opens in a new tab; `rel` keeps the opener out of reach.' } },
  },
  render: () => (
    <LinkButton href="https://example.com" target="_blank" rel="noopener noreferrer">External site</LinkButton>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'External site' });
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  },
};

export const RenderSwap: Story = {
  parameters: {
    docs: { description: { story: '`render` swaps the element, here to a router-style link component, and keeps the paint and data attributes.' } },
  },
  render: () => <LinkButton render={<RouterLink to="/x" />}>Router link</LinkButton>,
  play: async ({ canvas }) => {
    const element = canvas.getByRole('link', { name: 'Router link' });
    await expect(element).toHaveAttribute('data-router-link');
    await expect(element).toHaveAttribute('href', '/x');
    await expect(element).toHaveAttribute('data-slot', 'action-link');
    await expect(element).toHaveAttribute('data-paint', 'primary-ghost');
  },
};

export const InlineInText: Story = {
  parameters: {
    docs: { description: { story: 'A link inside a sentence takes the surrounding text size and baseline, and stays on one line because it is `inline-flex`.' } },
  },
  render: () => (
    <Text render={<p />} variant="body" style={{ maxWidth: '24rem' }}>
      By continuing you accept the <LinkButton href="#" underline="always">terms of service</LinkButton> and the{' '}
      <LinkButton href="#" underline="always">privacy policy</LinkButton>.
    </Text>
  ),
  play: async ({ canvas }) => {
    const paragraph = canvas.getByText(/By continuing/);
    await expect(paragraph.tagName).toBe('P');
    for (const name of ['terms of service', 'privacy policy']) {
      const link = canvas.getByRole('link', { name });
      await expect(paragraph).toContainElement(link);
      await expect(getComputedStyle(link).fontSize).toBe(getComputedStyle(paragraph).fontSize);
    }
  },
};

export const LongLabel: Story = {
  parameters: {
    docs: { description: { story: 'A link does not wrap its label; it grows with the text.' } },
  },
  render: () => <LinkButton href="#">A label that is much longer than a typical link</LinkButton>,
};

/** Hover and active with a real browser pointer: the text follows the paint slots and no fill or border appears. */
async function checkPointerStates(
  pointer: NonNullable<Awaited<ReturnType<typeof browserPointer>>>,
  link: HTMLElement,
  shouldChangeOnHover: boolean,
): Promise<void> {
  const restColor = getComputedStyle(link).color;

  const hoverColor = slotColor(link, '--variant-fg-hover');
  await pointer.hover(link);
  await waitFor(() => expect(getComputedStyle(link).color).toBe(hoverColor));
  await expectNoFillNoBorder(link);
  if (shouldChangeOnHover) await expect(hoverColor).not.toBe(restColor);

  const activeColor = slotColor(link, '--variant-fg-active');
  await pointer.pointer({ target: link, keys: '[MouseLeft>]' });
  await waitFor(() => expect(getComputedStyle(link).color).toBe(activeColor));
  await expectNoFillNoBorder(link);
  await pointer.pointer({ keys: '[/MouseLeft]' });
  await pointer.unhover(link);
}

export const NoFillNoBorder: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: 'No state adds a background or a border, and the hover, active and focus parts of the check run only under Vitest because they need a real pointer.' } },
  },
  render: () => (
    <Stack orientation="horizontal" gap="lg">
      <LinkButton href="#" emphasis="ghost" tone="primary" onClick={(event) => event.preventDefault()}>Ghost</LinkButton>
      <LinkButton href="#" emphasis="ghost-subtle" tone="base" onClick={(event) => event.preventDefault()}>Subtle</LinkButton>
      <LinkButton href="#" emphasis="ghost" aria-disabled="true">Disabled</LinkButton>
    </Stack>
  ),
  play: async ({ canvas }) => {
    for (const name of ['Ghost', 'Subtle']) {
      await expectNoFillNoBorder(canvas.getByRole('link', { name }));
    }
    const disabled = canvas.getByRole('link', { name: 'Disabled' });
    await expectNoFillNoBorder(disabled);
    await expect(getComputedStyle(disabled).color).toBe(slotColor(disabled, '--variant-fg-disabled'));

    const pointer = await browserPointer();
    if (!pointer) return;
    for (const name of ['Ghost', 'Subtle']) {
      await checkPointerStates(pointer, canvas.getByRole('link', { name }), name === 'Subtle');
    }
    // Keyboard focus on a link the pointer passes: a real Tab continues from the last clicked link.
    await pointer.tab();
    const focused = document.activeElement;
    await expect(focused).toBeInstanceOf(HTMLAnchorElement);
    if (focused instanceof HTMLElement) await expectNoFillNoBorder(focused);
  },
};

export const DisabledBlocksPointer: Story = {
  tags: ['!autodocs'],
  parameters: {
    docs: { description: { story: '`aria-disabled="true"` paints the disabled color and blocks the pointer but does not stop Enter from following the link.' } },
  },
  args: { onClick: fn() },
  render: (args) => <LinkButton {...args} href="#" aria-disabled="true">Disabled</LinkButton>,
  play: async ({ canvas, args }) => {
    const link = canvas.getByRole('link', { name: 'Disabled' });
    await expect(getComputedStyle(link).pointerEvents).toBe('none');
    await expect(getComputedStyle(link).color).toBe(slotColor(link, '--variant-fg-disabled'));
    // user-event refuses to click an element with pointer-events: none, like a real pointer.
    await expect(userEvent.click(link)).rejects.toThrow(/pointer-events/);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};
