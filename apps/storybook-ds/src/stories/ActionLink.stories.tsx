import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { ActionLink, Stack, Text } from '@workspace/ds/components';
import * as React from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

const TONES = ['base', 'primary', 'destructive', 'success', 'warning', 'info'] as const;
const EMPHASES = ['ghost', 'ghost-subtle'] as const;
const UNDERLINES = ['none', 'hover', 'always'] as const;

/** Even breathing room around every story, so a focus halo is never clipped at the image edge. */
const withPadding: Decorator = (Story) => (
  <div style={{ padding: '1.5rem' }}>
    <Story />
  </div>
);

function ArrowIcon(): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Stands in for a router link (`<Link to>`): a component that receives the props and renders the anchor itself. */
function RouterLink({ to, ...props }: React.ComponentProps<'a'> & { to: string }): React.JSX.Element {
  return <a href={to} data-router-link="" {...props} />;
}

const meta = {
  title: 'Components/ActionLink',
  component: ActionLink,
  tags: ['autodocs'],
  decorators: [withPadding],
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
          'An `<a>` that shares `Action`\'s paint but never draws a border or a background.',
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
} satisfies Meta<typeof ActionLink>;

export default meta;

type Story = StoryObj<typeof meta>;

type BrowserPointer = typeof import('vitest/browser')['userEvent'];

/**
 * Real browser pointer actions (Playwright). Storybook's `userEvent` is synthetic and never matches `:hover`, `:active`
 * or `:focus-visible`. `vitest/browser` throws outside Vitest, so this returns `undefined` in the interactive
 * Storybook and the pointer-only checks are skipped there (the same `MODE` guard as `.storybook/preview.tsx`).
 */
async function browserPointer(): Promise<BrowserPointer | undefined> {
  if (import.meta.env.MODE !== 'test') return undefined;
  return (await import('vitest/browser')).userEvent;
}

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
    docs: { description: { story: 'Every tone in both emphases. A link never draws a fill or a border.' } },
  },
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `max-content repeat(${EMPHASES.length}, max-content)`,
        columnGap: '1.5rem',
        rowGap: '1rem',
        alignItems: 'center',
        justifyItems: 'start',
      }}
    >
      <span aria-hidden="true" />
      {EMPHASES.map((emphasis) => <Text key={emphasis} variant="caption">{emphasis}</Text>)}
      {TONES.map((tone) => (
        <React.Fragment key={tone}>
          <Text variant="caption">{tone}</Text>
          {EMPHASES.map((emphasis) => (
            <ActionLink key={emphasis} href="#" tone={tone} emphasis={emphasis}>Link text</ActionLink>
          ))}
        </React.Fragment>
      ))}
    </div>
  ),
};

export const Underline: Story = {
  parameters: {
    docs: { description: { story: '`none`, `hover` (default) and `always`.' } },
  },
  render: () => (
    <Stack orientation="horizontal" gap="md">
      {UNDERLINES.map((underline) => (
        <ActionLink key={underline} href="#" underline={underline}>{underline}</ActionLink>
      ))}
    </Stack>
  ),
};

export const UnderlineOnHover: Story = {
  parameters: {
    docs: { description: { story: 'The underline appears on hover. Checked with a real browser pointer, so the hover part runs only under Vitest.' } },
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

/** Hover and active with a real browser pointer: the text follows the paint slots and no fill or border appears. */
async function checkPointerStates(
  pointer: BrowserPointer,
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
  parameters: {
    docs: { description: { story: 'Rest, hover, active, keyboard focus and disabled never add a background or a border; hover and active only change the text color.' } },
  },
  render: () => (
    <Stack orientation="horizontal" gap="md">
      <ActionLink href="#" emphasis="ghost" tone="primary" onClick={(event) => event.preventDefault()}>Ghost</ActionLink>
      <ActionLink href="#" emphasis="ghost-subtle" tone="base" onClick={(event) => event.preventDefault()}>Subtle</ActionLink>
      <ActionLink href="#" emphasis="ghost" aria-disabled="true">Disabled</ActionLink>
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

export const FocusVisible: Story = {
  parameters: {
    docs: { description: { story: 'Keyboard focus shows a soft halo and no border. Checked with a real Tab, so it runs only under Vitest.' } },
  },
  render: () => <ActionLink href="#">Focused</ActionLink>,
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

export const DisabledBlocksPointer: Story = {
  parameters: {
    docs: { description: { story: '`aria-disabled="true"` paints the disabled color and blocks the pointer. It does not stop Enter from following the link.' } },
  },
  args: { onClick: fn() },
  render: (args) => <ActionLink {...args} href="#" aria-disabled="true">Disabled</ActionLink>,
  play: async ({ canvas, args }) => {
    const link = canvas.getByRole('link', { name: 'Disabled' });
    await expect(getComputedStyle(link).pointerEvents).toBe('none');
    await expect(getComputedStyle(link).color).toBe(slotColor(link, '--variant-fg-disabled'));
    // user-event refuses to click an element with pointer-events: none, like a real pointer.
    await expect(userEvent.click(link)).rejects.toThrow(/pointer-events/);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const RenderSwap: Story = {
  parameters: {
    docs: { description: { story: '`render` swaps the element, here to a router-style link component, and keeps the paint and data attributes.' } },
  },
  render: () => <ActionLink render={<RouterLink to="/x" />}>Router link</ActionLink>,
  play: async ({ canvas }) => {
    const element = canvas.getByRole('link', { name: 'Router link' });
    await expect(element).toHaveAttribute('data-router-link');
    await expect(element).toHaveAttribute('href', '/x');
    await expect(element).toHaveAttribute('data-slot', 'action-link');
    await expect(element).toHaveAttribute('data-paint', 'primary-ghost');
  },
};

export const WithIcon: Story = {
  parameters: {
    docs: { description: { story: 'An inline svg next to the label. The icon is decorative, so it is `aria-hidden`.' } },
  },
  render: () => <ActionLink href="#">Read more <ArrowIcon /></ActionLink>,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Read more' })).toBeInTheDocument();
  },
};

export const IconOnly: Story = {
  parameters: {
    docs: { description: { story: 'An icon-only link has no text, so it needs `aria-label`.' } },
  },
  render: () => <ActionLink href="#" aria-label="Next page"><ArrowIcon /></ActionLink>,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Next page' })).toHaveAttribute('href', '#');
  },
};

export const ExternalLink: Story = {
  parameters: {
    docs: { description: { story: 'An external link opens in a new tab; `rel` keeps the opener out of reach.' } },
  },
  render: () => (
    <ActionLink href="https://example.com" target="_blank" rel="noopener noreferrer">External site</ActionLink>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'External site' });
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  },
};

export const InlineInText: Story = {
  parameters: {
    docs: { description: { story: 'A link inside a sentence takes the surrounding text size and sits on the baseline. The link is `inline-flex`, so it does not wrap across lines: keep the label short.' } },
  },
  render: () => (
    <Text render={<p />} variant="body" style={{ maxWidth: '24rem' }}>
      By continuing you accept the <ActionLink href="#" underline="always">terms of service</ActionLink> and the{' '}
      <ActionLink href="#" underline="always">privacy policy</ActionLink>.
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
  render: () => <ActionLink href="#">A label that is much longer than a typical link</ActionLink>,
};
