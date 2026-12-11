import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Panel } from '@workspace/ds/panel';
import { ScrollArea } from '@workspace/ds/scroll-area';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { expect, userEvent, waitFor } from 'storybook/test';

import { StarIcon } from '../support/icons';
import { Captioned } from '../support/matrix';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

const meta = {
  title: 'Components/Panel',
  component: Panel.Root,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: SIZES,
      description: 'One scale for the inset, the gap, the corner radius and the header type set. Default `md`.',
    },
    transition: { control: 'boolean', description: 'Transitions color, background, border and shadow.' },
    figureBleed: {
      control: false,
      description: 'Direct `Panel.Figure` children bleed to the sides; a placement or the first and last child also take an end. The Demo has no figure, so see the `Figures` and `FigureBleed` stories.',
    },
    revealScope: {
      control: false,
      description: 'Hovering or focusing inside reveals a `data-reveal="hover-keep-pressed"` figure action. The Demo has no revealable action, so see the `FigureActions` story.',
    },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component:
          'A structured surface of header, figure, body, scrolling area and footer parts. Use it for a dashboard tile '
          + 'or a settings section. Use Card for a simple self-contained item.',
      },
    },
  },
} satisfies Meta<typeof Panel.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

const COVER = 'linear-gradient(135deg, var(--primary-strong-bg) 0%, var(--base-bg-secondary) 100%)';

function Cover({ ratio = '16 / 9' }: { ratio?: string }): React.JSX.Element {
  return <div style={{ aspectRatio: ratio, background: COVER }} />;
}

function FavoriteAction(): React.JSX.Element {
  const [pressed, setPressed] = React.useState(false);

  return (
    <Button
      tone="base"
      emphasis="ghost"
      shape="icon"
      aria-label="Favorite"
      aria-pressed={pressed}
      onClick={() => setPressed((value) => !value)}
    >
      <StarIcon filled={pressed} />
    </Button>
  );
}

const PEOPLE = 'Ada Lovelace, Grace Hopper and 3 others.';

function MemberHeader(
  { media, ...props }: React.ComponentProps<typeof Panel.Header> & { media?: React.ReactNode },
): React.JSX.Element {
  return (
    <Panel.Header {...props}>
      {media}
      <Panel.HeaderContent>
        <Panel.HeaderTitle>Team members</Panel.HeaderTitle>
        <Panel.HeaderDescription>People with access to this workspace.</Panel.HeaderDescription>
      </Panel.HeaderContent>
      <Panel.HeaderAction>
        <Button size="sm">Invite</Button>
      </Panel.HeaderAction>
    </Panel.Header>
  );
}

function MeetupHeader(): React.JSX.Element {
  return (
    <Panel.Header>
      <Panel.HeaderContent>
        <Panel.HeaderTitle>Design systems meetup</Panel.HeaderTitle>
        <Panel.HeaderDescription>A practical talk on scaling UI foundations.</Panel.HeaderDescription>
      </Panel.HeaderContent>
    </Panel.Header>
  );
}

function TransitionPanel({ transition, ...args }: React.ComponentProps<typeof Panel.Root>): React.JSX.Element {
  const [raised, setRaised] = React.useState(false);
  return (
    <Panel.Root
      {...args}
      transition={transition}
      data-testid={`transition-${String(transition)}`}
      style={{ boxShadow: raised ? '0 0.5rem 1rem rgb(0 0 0 / 0.2)' : 'none', backgroundColor: raised ? 'var(--base-bg-secondary)' : undefined }}
    >
      <Panel.Body>
        <Button size="sm" variant="outline" aria-pressed={raised} onClick={() => setRaised((value) => !value)}>
          {raised ? 'Lower' : 'Raise'}
        </Button>
      </Panel.Body>
    </Panel.Root>
  );
}

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A header, body and footer, with controls for the size and the transition.' } } },
  render: (args) => (
    <Panel.Root {...args}>
      <Panel.Header>
        <Panel.HeaderContent>
          <Panel.HeaderTitle>Deploy settings</Panel.HeaderTitle>
          <Panel.HeaderDescription>Choose when this project ships.</Panel.HeaderDescription>
        </Panel.HeaderContent>
        <Panel.HeaderAction>
          <Button size="sm" variant="outline">History</Button>
        </Panel.HeaderAction>
      </Panel.Header>
      <Panel.Body>
        <Stack gap="md">
          <Text>Branch: main</Text>
          <Text>Trigger: every push</Text>
        </Stack>
      </Panel.Body>
      <Panel.Footer>
        <Button variant="outline">Cancel</Button>
        <Button>Save</Button>
      </Panel.Footer>
    </Panel.Root>
  ),
};

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Every size: one scale sets the inset, the gap, the corner radius and the header type set.' } },
  },
  render: (args) => (
    <Stack gap="lg">
      {SIZES.map((size) => (
        <Panel.Root {...args} key={size} size={size}>
          <Panel.Header bordered>
            <Panel.HeaderContent>
              <Panel.HeaderTitle>Size {size}</Panel.HeaderTitle>
              <Panel.HeaderDescription>Inset, gap and radius follow the size.</Panel.HeaderDescription>
            </Panel.HeaderContent>
          </Panel.Header>
          <Panel.Body>Body</Panel.Body>
          <Panel.Footer>Footer</Panel.Footer>
        </Panel.Root>
      ))}
    </Stack>
  ),
};

export const HeaderBands: Story = {
  parameters: {
    docs: {
      description: {
        story: '`bordered` adds the bottom rule and `filled` the muted fill, and both bleed the header.',
      },
    },
  },
  render: (args) => (
    <Stack gap="xl">
      {([
        ['default', {}],
        ['bordered', { bordered: true }],
        ['filled', { filled: true }],
      ] as const).map(([caption, headerProps]) => (
        <Captioned key={caption} caption={caption}>
          <Panel.Root {...args} >
            <MemberHeader {...headerProps} />
            <Panel.Body>{PEOPLE}</Panel.Body>
          </Panel.Root>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const HeaderMediaPlacements: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        story: 'Header media beside the title (the default), above it with `placement="top"`, and spanning the width with `size="fill"`.',
      },
    },
  },
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 14rem)', gap: '1.5rem', alignItems: 'start' }}>
      {([
        ['beside title', <Panel.HeaderMedia key="a" size="lg">A</Panel.HeaderMedia>],
        ['above title', <Panel.HeaderMedia key="b" size="lg" placement="top">A</Panel.HeaderMedia>],
        ['fill', <Panel.HeaderMedia key="c" size="fill">A</Panel.HeaderMedia>],
      ] as const).map(([caption, media]) => (
        <Captioned key={caption} caption={caption}>
          <Panel.Root {...args} >
            <Panel.Header>
              {media}
              <Panel.HeaderContent>
                <Panel.HeaderTitle>Acme Inc.</Panel.HeaderTitle>
                <Panel.HeaderDescription>12 members</Panel.HeaderDescription>
              </Panel.HeaderContent>
              <Panel.HeaderAction>
                <Button size="sm" variant="outline">Manage</Button>
              </Panel.HeaderAction>
            </Panel.Header>
            <Panel.Body>Workspace for the design and engineering teams.</Panel.Body>
          </Panel.Root>
        </Captioned>
      ))}
    </div>
  ),
};

export const Footers: Story = {
  parameters: {
    docs: {
      description: {
        story: 'The footer is a band with a top rule and a muted fill, and `bordered={false}` and `filled={false}` drop them.',
      },
    },
  },
  render: (args) => (
    <Stack gap="xl">
      {([
        ['default', {}],
        ['bordered={false} filled={false}', { bordered: false, filled: false }],
      ] as const).map(([caption, footerProps]) => (
        <Captioned key={caption} caption={caption}>
          <Panel.Root {...args} >
            <Panel.Header>
              <Panel.HeaderContent>
                <Panel.HeaderTitle>Delete project</Panel.HeaderTitle>
                <Panel.HeaderDescription>This action cannot be undone.</Panel.HeaderDescription>
              </Panel.HeaderContent>
            </Panel.Header>
            <Panel.Body>All deployments and settings will be permanently removed.</Panel.Body>
            <Panel.Footer {...footerProps}>
              <Stack orientation="horizontal" gap="md">
                <Button variant="outline">Cancel</Button>
                <Button variant="destructive">Delete</Button>
              </Stack>
            </Panel.Footer>
          </Panel.Root>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Figures: Story = {
  parameters: {
    docs: { description: { story: 'Without `figureBleed` a figure stays inside the inset.' } },
  },
  render: (args) => (
    <Panel.Root {...args}>
      <Panel.Figure>
        <Cover />
      </Panel.Figure>
      <MeetupHeader />
    </Panel.Root>
  ),
};

export const FigureBleed: Story = {
  args: { figureBleed: true },
  parameters: {
    docs: { description: { story: 'With `figureBleed` a direct figure reaches the sides; the first and last child also take the corners.' } },
  },
  render: (args) => (
    <Panel.Root {...args}>
      <Panel.Figure>
        <Cover />
      </Panel.Figure>
      <MeetupHeader />
      <Panel.Figure>
        <Cover ratio="21 / 9" />
      </Panel.Figure>
    </Panel.Root>
  ),
};

export const FigurePlacements: Story = {
  args: { figureBleed: true },
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        story: '`placement` moves a figure to the start or end whatever its place in the source; a trailing figure stays above a footer.',
      },
    },
  },
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 14rem)', gap: '1.5rem', alignItems: 'start' }}>
      <Captioned caption='placement="leading"'>
        <Panel.Root {...args} >
          <MeetupHeader />
          <Panel.Figure placement="leading">
            <Cover />
          </Panel.Figure>
        </Panel.Root>
      </Captioned>
      <Captioned caption='placement="trailing"'>
        <Panel.Root {...args} >
          <Panel.Figure placement="trailing">
            <Cover />
          </Panel.Figure>
          <MeetupHeader />
        </Panel.Root>
      </Captioned>
      <Captioned caption="trailing above footer">
        <Panel.Root {...args} >
          <Panel.Figure placement="trailing">
            <Cover />
          </Panel.Figure>
          <MeetupHeader />
          <Panel.Footer>
            <Button>Register</Button>
          </Panel.Footer>
        </Panel.Root>
      </Captioned>
    </div>
  ),
};

export const Transitions: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Both panels raise their shadow and background on the same button, and only the `transition` panel animates the change.',
      },
    },
  },
  render: (args) => (
    <Stack gap="xl">
      {([true, false] as const).map((transition) => (
        <Captioned key={String(transition)} caption={transition ? 'transition' : 'transition unset'}>
          <TransitionPanel {...args} transition={transition} />
        </Captioned>
      ))}
    </Stack>
  ),
  play: async ({ canvas }) => {
    for (const button of canvas.getAllByRole('button', { name: 'Raise' })) await userEvent.click(button);
    const animated = getComputedStyle(canvas.getByTestId('transition-true'));
    const instant = getComputedStyle(canvas.getByTestId('transition-false'));
    await expect(animated.transitionProperty).toContain('box-shadow');
    await expect(parseFloat(animated.transitionDuration)).toBeGreaterThan(0);
    await expect(parseFloat(instant.transitionDuration)).toBe(0);
  },
};

export const FigureActions: Story = {
  args: { figureBleed: true },
  parameters: {
    docs: {
      description: {
        story: '`Panel.FigureAction` sits on the figure corner; the same revealable action is shown with `revealScope` off, where it stays hidden until pressed, and on, where it shows on hover and stays once pressed. The plain action is the always-visible example.',
      },
    },
  },
  render: (args) => (
    <Stack gap="xl">
      <Captioned caption="always visible (plain action)">
        <Panel.Root {...args}>
          <Panel.Figure>
            <Cover />
            <Panel.FigureAction>
              <Button size="sm" variant="secondary">Featured</Button>
            </Panel.FigureAction>
          </Panel.Figure>
          <Panel.Body>The action stays visible.</Panel.Body>
        </Panel.Root>
      </Captioned>
      {[false, true].map((revealScope) => (
        <Captioned key={String(revealScope)} caption={`revealable action, revealScope=${revealScope}`}>
          <Panel.Root {...args} revealScope={revealScope}>
            <Panel.Figure>
              <Cover />
              <Panel.FigureAction data-reveal="hover-keep-pressed">
                <FavoriteAction />
              </Panel.FigureAction>
            </Panel.Figure>
            <Panel.Body>
              {revealScope
                ? 'Hover the panel to show the favorite action, then press it to keep it.'
                : 'Without the scope the favorite action stays hidden on hover.'}
            </Panel.Body>
          </Panel.Root>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const FigureBodyFooter: Story = {
  args: { figureBleed: true },
  parameters: { docs: { description: { story: 'The common card layout: a figure on top, then the body, then the footer band.' } } },
  render: (args) => (
    <Panel.Root {...args}>
      <Panel.Figure>
        <Cover />
      </Panel.Figure>
      <Panel.Body>
        <Stack gap="md">
          <Text>Design systems meetup</Text>
          <Text>A practical talk on scaling UI foundations.</Text>
        </Stack>
      </Panel.Body>
      <Panel.Footer>
        <Button>Register</Button>
      </Panel.Footer>
    </Panel.Root>
  ),
};

export const HeaderFigureBodyFooter: Story = {
  args: { figureBleed: true },
  parameters: {
    docs: { description: { story: 'A figure between the header and the body reaches the sides only; the header and footer keep the ends.' } },
  },
  render: (args) => (
    <Panel.Root {...args}>
      <MeetupHeader />
      <Panel.Figure>
        <Cover />
      </Panel.Figure>
      <Panel.Body>Thursday, 6 PM. Doors open at 5:30 and seats are limited.</Panel.Body>
      <Panel.Footer filled={false}>
        <Button>Register</Button>
      </Panel.Footer>
    </Panel.Root>
  ),
};

export const RenderSwap: Story = {
  parameters: { docs: { description: { story: '`render` swaps the element, here to a `section`, and keeps the panel styling and slot.' } } },
  render: (args) => (
    <Panel.Root {...args} render={<section aria-label="Settings" />}>
      <Panel.Body>Rendered as a section element.</Panel.Body>
    </Panel.Root>
  ),
};

export const CustomClassName: Story = {
  parameters: { docs: { description: { story: 'A caller `className` is merged with the component attributes, not in place of them.' } } },
  render: (args) => (
    <Panel.Root {...args} className="custom-class" style={{ outline: '2px dashed var(--primary-strong-bg)' }}>
      <Panel.Body>Merged with a custom class and an outline style.</Panel.Body>
    </Panel.Root>
  ),
};

export const ScrollingBody: Story = {
  parameters: {
    docs: { description: { story: 'The scroll area bleeds to the sides of a panel with a bounded height, so the scrollbar sits on the edge.' } },
  },
  render: (args) => (
    <Panel.Root {...args} style={{ height: '18rem' }}>
      <Panel.Header bordered>
        <Panel.HeaderContent>
          <Panel.HeaderTitle>Activity</Panel.HeaderTitle>
          <Panel.HeaderDescription>Recent events in this project.</Panel.HeaderDescription>
        </Panel.HeaderContent>
      </Panel.Header>
      <Panel.ScrollArea>
        <ScrollArea.Viewport>
          <Stack gap="md">
            {Array.from({ length: 20 }, (_, index) => (
              <Text key={index}>Deploy #{index + 1} finished</Text>
            ))}
          </Stack>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar>
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
        <ScrollArea.Corner />
      </Panel.ScrollArea>
      <Panel.Footer>
        <Button size="sm" variant="outline">Load more</Button>
      </Panel.Footer>
    </Panel.Root>
  ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector("[data-panel='scroll-area']");
    const viewport = root?.querySelector<HTMLElement>("[data-scroll-area='viewport']");
    if (!viewport) throw new Error('The scroll area did not render its viewport.');
    await expect(viewport.scrollTop).toBe(0);
    viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'instant' });
    await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0));
    // Back to the top, so the capture matches the resting state.
    viewport.scrollTo({ top: 0, behavior: 'instant' });
    await waitFor(() => expect(viewport.scrollTop).toBe(0));
  },
};

export const CustomSpacing: Story = {
  parameters: { docs: { description: { story: 'A caller re-pads one panel with the Box `p` prop; the inset that bleed regions read follows it.' } } },
  render: (args) => (
    <Panel.Root {...args} p="sm">
      <Panel.Body>Padding replaced for this panel only.</Panel.Body>
      <Panel.Body>The inset used by bleed regions follows the new padding.</Panel.Body>
    </Panel.Root>
  ),
};
