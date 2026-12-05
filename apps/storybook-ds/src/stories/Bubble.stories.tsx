import type { Meta, StoryObj } from '@storybook/react-vite';
import type { BubbleAlign, BubbleProps } from '@workspace/ds/bubble';
import { Bubble, BubbleContent, BubbleGroup } from '@workspace/ds/bubble';
import { Button } from '@workspace/ds/button';
import { Stack } from '@workspace/ds/stack';
import * as React from 'react';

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
] as const satisfies readonly NonNullable<BubbleProps['variant']>[];
const ALIGNS = ['start', 'end'] as const satisfies readonly BubbleAlign[];

const meta = {
  title: 'Components/Bubble',
  component: Bubble,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
    align: { control: 'inline-radio', options: ALIGNS },
  },
  parameters: { storyWidth: 'lg' },
} satisfies Meta<typeof Bubble>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  render: () => (
    <Stack gap="2xl">
      <Bubble align="end">
        <BubbleContent>Hey there! what&apos;s up?</BubbleContent>
      </Bubble>
      <BubbleGroup>
        <Bubble variant="subtle">
          <BubbleContent>Hey! Want to see chat bubbles?</BubbleContent>
        </Bubble>
        <Bubble variant="subtle">
          <BubbleContent>
            I can group messages, switch sides, and keep the whole thread easy to scan.
          </BubbleContent>
        </Bubble>
      </BubbleGroup>
      <Bubble align="end">
        <BubbleContent>Sure. Hit me with your best demo.</BubbleContent>
      </Bubble>
      <Bubble variant="subtle">
        <BubbleContent>
          Yes. You are reading a demo that is demoing itself. Very meta. Very on-brand.
        </BubbleContent>
      </Bubble>
    </Stack>
  ),
};

export const Variants: Story = {
  render: () => (
    <Stack gap="2xl">
      <Bubble variant="primary">
        <BubbleContent>This is the default primary bubble.</BubbleContent>
      </Bubble>
      <Bubble variant="secondary" align="end">
        <BubbleContent>This is the secondary variant.</BubbleContent>
      </Bubble>
      <Bubble variant="subtle">
        <BubbleContent>This one is muted. It uses a lower emphasis color for the chat bubble.</BubbleContent>
      </Bubble>
      <Bubble tone="primary" emphasis="solid-subtle" align="end">
        <BubbleContent>
          This one pairs the primary tone with a subtle emphasis.
        </BubbleContent>
      </Bubble>
      <Bubble variant="outline">
        <BubbleContent>We can also use an outlined variant.</BubbleContent>
      </Bubble>
      <Bubble variant="destructive" align="end">
        <BubbleContent>Or a destructive variant.</BubbleContent>
      </Bubble>
      <Bubble variant="plain">
        <BubbleContent>
          Ghost bubbles work for assistant text and other content that should not be framed. They span the full
          width of the container.
        </BubbleContent>
      </Bubble>
    </Stack>
  ),
};

export const Alignment: Story = {
  render: () => (
    <Stack gap="2xl">
      <Bubble variant="subtle">
        <BubbleContent>This bubble is aligned to the start. This is the default alignment.</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>This bubble is aligned to the end. Use this for user messages.</BubbleContent>
      </Bubble>
    </Stack>
  ),
};

export const Group: Story = {
  name: 'Bubble Group',
  render: () => (
    <Stack gap="2xl">
      <Bubble variant="subtle">
        <BubbleContent>Can you tell me what&apos;s the issue?</BubbleContent>
      </Bubble>
      <BubbleGroup>
        <Bubble align="end">
          <BubbleContent>You tell me!</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>It worked yesterday. You broke it!</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>Find the bug and fix it.</BubbleContent>
        </Bubble>
      </BubbleGroup>
      <Bubble variant="subtle">
        <BubbleContent>
          Want me to diff yesterday&apos;s you against today&apos;s you? It&apos;s a bit embarrassing.
        </BubbleContent>
      </Bubble>
    </Stack>
  ),
};

const CHOICES = ['I forgot my password', 'I need help with my subscription', 'Something else. Talk to a human.'] as const;

function Choices() {
  const [picked, setPicked] = React.useState<string>();

  return (
    <Stack gap="2xl">
      <Bubble variant="subtle">
        <BubbleContent>How can I help you today?</BubbleContent>
      </Bubble>
      <BubbleGroup>
        {CHOICES.map((choice) => (
          <Bubble key={choice} align="end">
            <Button
              tone="primary"
              emphasis="solid-subtle"
              onClick={() => {
                setPicked(choice);
              }}
            >
              {choice}
            </Button>
          </Bubble>
        ))}
      </BubbleGroup>
      <div role="status">{picked === undefined ? 'Pick an option.' : `You clicked: ${picked}`}</div>
    </Stack>
  );
}

export const LinksAndButtons: Story = {
  name: 'Links and Buttons',
  render: () => <Choices />,
};

export const Playground: Story = {
  args: { variant: 'primary', align: 'start' },
  render: (args) => (
    <Bubble {...args}>
      <BubbleContent>I checked the registry output and removed the stale route.</BubbleContent>
    </Bubble>
  ),
};
