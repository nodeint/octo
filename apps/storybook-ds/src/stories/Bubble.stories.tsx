import type { Meta, StoryObj } from '@storybook/react-vite';
import { Bubble } from '@workspace/ds/bubble';
import { Button } from '@workspace/ds/button';
import { Stack } from '@workspace/ds/stack';
import * as React from 'react';
import { expect } from 'storybook/test';

/*
 * Deviations from https://ui.shadcn.com/docs/components/base/bubble:
 * - `@workspace/ds` has no `BubbleReactions`, so the Reactions, Tooltip and Popover examples, and the
 *   reactions inside Demo, Variants and Group, are omitted.
 * - The Ghost bubble in Variants holds plain text, because the library has no Markdown renderer.
 * - Button clicks in Links and Buttons update a status line instead of showing a toast.
 * - The Show More example is omitted, because `ds` has no `Collapsible`.
 */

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
] as const satisfies readonly NonNullable<Bubble.Root.Props['variant']>[];
const ALIGNS = ['start', 'end'] as const satisfies readonly Bubble.Align[];

const meta = {
  title: 'Components/Bubble',
  component: Bubble.Root,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
    align: { control: 'inline-radio', options: ALIGNS },
  },
  parameters: { storyWidth: 'lg' },
} satisfies Meta<typeof Bubble.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  render: () => (
    <Stack gap="2xl">
      <Bubble.Root align="end">
        <Bubble.Content>Hey there! what&apos;s up?</Bubble.Content>
      </Bubble.Root>
      <Bubble.Group>
        <Bubble.Root variant="subtle">
          <Bubble.Content>Hey! Want to see chat bubbles?</Bubble.Content>
        </Bubble.Root>
        <Bubble.Root variant="subtle">
          <Bubble.Content>
            I can group messages, switch sides, and keep the whole thread easy to scan.
          </Bubble.Content>
        </Bubble.Root>
      </Bubble.Group>
      <Bubble.Root align="end">
        <Bubble.Content>Sure. Hit me with your best demo.</Bubble.Content>
      </Bubble.Root>
      <Bubble.Root variant="subtle">
        <Bubble.Content>
          Yes. You are reading a demo that is demoing itself. Very meta. Very on-brand.
        </Bubble.Content>
      </Bubble.Root>
    </Stack>
  ),
};

export const Variants: Story = {
  render: () => (
    <Stack gap="2xl">
      <Bubble.Root variant="primary">
        <Bubble.Content>This is the default primary bubble.</Bubble.Content>
      </Bubble.Root>
      <Bubble.Root variant="secondary" align="end">
        <Bubble.Content>This is the secondary variant.</Bubble.Content>
      </Bubble.Root>
      <Bubble.Root variant="subtle">
        <Bubble.Content>This one is muted. It uses a lower emphasis color for the chat bubble.</Bubble.Content>
      </Bubble.Root>
      <Bubble.Root tone="primary" emphasis="solid-subtle" align="end">
        <Bubble.Content>
          This one pairs the primary tone with a subtle emphasis.
        </Bubble.Content>
      </Bubble.Root>
      <Bubble.Root variant="outline">
        <Bubble.Content>We can also use an outlined variant.</Bubble.Content>
      </Bubble.Root>
      <Bubble.Root variant="destructive" align="end">
        <Bubble.Content>Or a destructive variant.</Bubble.Content>
      </Bubble.Root>
      <Bubble.Root variant="plain">
        <Bubble.Content>
          Ghost bubbles work for assistant text and other content that should not be framed. They span the full
          width of the container.
        </Bubble.Content>
      </Bubble.Root>
    </Stack>
  ),
};

export const Alignment: Story = {
  render: () => (
    <Stack gap="2xl">
      <Bubble.Root variant="subtle">
        <Bubble.Content>This bubble is aligned to the start. This is the default alignment.</Bubble.Content>
      </Bubble.Root>
      <Bubble.Root align="end">
        <Bubble.Content>This bubble is aligned to the end. Use this for user messages.</Bubble.Content>
      </Bubble.Root>
    </Stack>
  ),
};

export const Group: Story = {
  name: 'Bubble Group',
  render: () => (
    <Stack gap="2xl">
      <Bubble.Root variant="subtle">
        <Bubble.Content>Can you tell me what&apos;s the issue?</Bubble.Content>
      </Bubble.Root>
      <Bubble.Group>
        <Bubble.Root align="end">
          <Bubble.Content>You tell me!</Bubble.Content>
        </Bubble.Root>
        <Bubble.Root align="end">
          <Bubble.Content>It worked yesterday. You broke it!</Bubble.Content>
        </Bubble.Root>
        <Bubble.Root align="end">
          <Bubble.Content>Find the bug and fix it.</Bubble.Content>
        </Bubble.Root>
      </Bubble.Group>
      <Bubble.Root variant="subtle">
        <Bubble.Content>
          Want me to diff yesterday&apos;s you against today&apos;s you? It&apos;s a bit embarrassing.
        </Bubble.Content>
      </Bubble.Root>
    </Stack>
  ),
};

const CHOICES = ['I forgot my password', 'I need help with my subscription', 'Something else. Talk to a human.'] as const;

function Choices() {
  const [picked, setPicked] = React.useState<string>();

  return (
    <Stack gap="2xl">
      <Bubble.Root variant="subtle">
        <Bubble.Content>How can I help you today?</Bubble.Content>
      </Bubble.Root>
      <Bubble.Group>
        {CHOICES.map((choice) => (
          <Bubble.Root key={choice} align="end">
            <Button
              variant="secondary"
              onClick={() => {
                setPicked(choice);
              }}
            >
              {choice}
            </Button>
          </Bubble.Root>
        ))}
      </Bubble.Group>
      <div role="status">{picked === undefined ? 'Pick an option.' : `You clicked: ${picked}`}</div>
    </Stack>
  );
}

export const LinksAndButtons: Story = {
  name: 'Links and Buttons',
  render: () => <Choices />,
};

export const ReplacedElement: Story = {
  parameters: {
    docs: {
      description: {
        story: '`render` swaps the element of `Bubble.Content`. The replacement keeps the column, paint, padding and '
          + 'radius that `Bubble.Root` picks.',
      },
    },
  },
  render: () => (
    <Stack gap="lg">
      <Bubble.Root variant="destructive">
        <Bubble.Content render={<button type="button" />}>A button keeps the paint of its bubble.</Bubble.Content>
      </Bubble.Root>
      <Bubble.Root variant="destructive">
        <Bubble.Content>The default element.</Bubble.Content>
      </Bubble.Root>
      <Bubble.Root>
        <Bubble.Content>A primary bubble.</Bubble.Content>
      </Bubble.Root>
    </Stack>
  ),
  play: async ({ canvas }) => {
    const button = getComputedStyle(canvas.getByRole('button'));
    const plain = getComputedStyle(canvas.getByText('The default element.'));
    const primary = getComputedStyle(canvas.getByText('A primary bubble.'));
    await expect(button.display).toBe('flex');
    await expect(button.flexDirection).toBe('column');
    await expect(button.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    await expect(button.backgroundColor).toBe(plain.backgroundColor);
    await expect(button.backgroundColor).not.toBe(primary.backgroundColor);
    await expect(button.color).toBe(plain.color);
    await expect(button.paddingInlineStart).toBe(plain.paddingInlineStart);
    await expect(button.paddingInlineStart).not.toBe('0px');
    await expect(button.borderTopLeftRadius).toBe(plain.borderTopLeftRadius);
    await expect(button.borderTopLeftRadius).not.toBe('0px');
  },
};

export const Playground: Story = {
  args: { variant: 'primary', align: 'start' },
  render: (args) => (
    <Bubble.Root {...args}>
      <Bubble.Content>I checked the registry output and removed the stale route.</Bubble.Content>
    </Bubble.Root>
  ),
};
