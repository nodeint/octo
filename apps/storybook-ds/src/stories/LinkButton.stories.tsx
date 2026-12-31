import type { Meta, StoryObj } from '@storybook/react-vite';
import { LinkButton } from '@workspace/ds/link-button';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { expect } from 'storybook/test';

import { ArrowIcon } from '../support/icons';
import { Matrix } from '../support/matrix';
import { SEMANTIC_TONES, SWATCH_TONES } from '../support/tones';

const TONES = [...SEMANTIC_TONES, ...SWATCH_TONES] as const;
const EMPHASES = ['control-ghost', 'control-subtle'] as const;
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
      table: { defaultValue: { summary: 'control-ghost' } },
    },
    underline: {
      control: 'inline-radio',
      options: UNDERLINES,
      description: 'When the text is underlined.',
      table: { defaultValue: { summary: 'hover' } },
    },
    href: { control: 'text', description: 'Where the link goes. Set it for navigation.' },
    render: { control: false, description: 'Swaps the rendered element, e.g. a router link.' },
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
          '- A link has no disabled state: render a `Button` or `TextButton` for a command that can be unavailable.',
          '- It is inline, so a long label wraps; a link with an icon is `inline-flex`, so its label does not wrap.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof LinkButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  parameters: {
    docs: { description: { story: 'The default link: primary tone, `control-ghost` emphasis, underlined on hover.' } },
  },
  args: { children: 'Docs', href: '/docs' },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Docs' });
    await expect(link.tagName).toBe('A');
    await expect(link).toHaveAttribute('href', '/docs');
    await expect(link).toHaveAttribute('data-link-button', 'root');
    await expect(link).toHaveAttribute('data-tone', 'primary');
    await expect(link).toHaveAttribute('data-emphasis', 'strong');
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
    await expect(element).toHaveAttribute('data-link-button', 'root');
    await expect(element).toHaveAttribute('data-tone', 'primary');
    await expect(element).toHaveAttribute('data-emphasis', 'strong');
  },
};

export const InlineInText: Story = {
  parameters: {
    docs: { description: { story: 'A link inside a sentence takes the surrounding text size and baseline, and wraps with the sentence.' } },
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
    }
  },
};

export const LongLabel: Story = {
  parameters: {
    docs: { description: { story: 'A long label wraps like any inline link; a link with an icon stays on one line.' } },
  },
  render: () => <LinkButton href="#">A label that is much longer than a typical link</LinkButton>,
};
