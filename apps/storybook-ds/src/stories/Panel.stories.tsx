import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Action,
  HeaderAction,
  HeaderContent,
  HeaderDescription,
  HeaderTitle,
  Panel,
  PanelBody,
  PanelFigure,
  PanelFigureAction,
  PanelFooter,
  PanelHeader,
  PanelHeaderMedia,
  PanelScrollArea,
  Stack,
  Text,
} from '@workspace/ds/components';
import * as React from 'react';

import { storyWidthDecorator } from '../story-width';

const meta = {
  title: 'Components/Panel',
  component: Panel,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg'] },
    transition: { control: 'boolean' },
    figureBleed: { control: 'boolean' },
    revealScope: { control: 'boolean' },
  },
  parameters: { storyWidth: 'md' },
  decorators: [storyWidthDecorator],
} satisfies Meta<typeof Panel>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A panel paints nothing itself; the surface and border come from the box axes, as a card sets them. */
const SURFACE = { 'data-box-surface': 'card', 'data-box-bordered': 'all' };

const COVER = 'linear-gradient(135deg, var(--primary-strong-bg) 0%, var(--muted) 100%)';

function Cover({ ratio = '16 / 9' }: { ratio?: string }): React.JSX.Element {
  return <div style={{ aspectRatio: ratio, background: COVER }} />;
}

function Glyph({ filled }: { filled: boolean }): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" />
    </svg>
  );
}

function FavoriteAction(): React.JSX.Element {
  const [pressed, setPressed] = React.useState(false);

  return (
    <Action
      tone="base"
      emphasis="ghost"
      shape="icon"
      aria-label="Favorite"
      aria-pressed={pressed}
      onClick={() => setPressed((value) => !value)}
    >
      <Glyph filled={pressed} />
    </Action>
  );
}

/** Header, body and footer. The controls set `size`, `transition`, `figureBleed` and `revealScope`. */
export const Demo: Story = {
  name: 'Overview',
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelHeader>
        <HeaderContent>
          <HeaderTitle>Deploy settings</HeaderTitle>
          <HeaderDescription>Choose when this project ships.</HeaderDescription>
        </HeaderContent>
        <HeaderAction>
          <Action size="sm" variant="outline">History</Action>
        </HeaderAction>
      </PanelHeader>
      <PanelBody>
        <Stack gap="sm">
          <Text>Branch: main</Text>
          <Text>Trigger: every push</Text>
        </Stack>
      </PanelBody>
      <PanelFooter>
        <Stack orientation="horizontal" gap="sm">
          <Action variant="outline">Cancel</Action>
          <Action>Save</Action>
        </Stack>
      </PanelFooter>
    </Panel>
  ),
};

/** One scale sets the inset, the gap, the corner radius and the header type set. */
export const Sizes: Story = {
  name: 'Sizes',
  parameters: { storyWidth: 'lg' },
  render: (args) => (
    <Stack gap="md">
      {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
        <Panel {...SURFACE} {...args} key={size} size={size}>
          <PanelHeader bordered>
            <HeaderContent>
              <HeaderTitle>Size {size}</HeaderTitle>
              <HeaderDescription>Inset, gap and radius follow the size.</HeaderDescription>
            </HeaderContent>
          </PanelHeader>
          <PanelBody>Body</PanelBody>
          <PanelFooter>Footer</PanelFooter>
        </Panel>
      ))}
    </Stack>
  ),
};

/** Without `bordered` or `filled` the header draws no band and stays inside the inset. */
export const Header: Story = {
  name: 'Header / Default',
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelHeader>
        <HeaderContent>
          <HeaderTitle>Team members</HeaderTitle>
          <HeaderDescription>People with access to this workspace.</HeaderDescription>
        </HeaderContent>
        <HeaderAction>
          <Action size="sm">Invite</Action>
        </HeaderAction>
      </PanelHeader>
      <PanelBody>Ada Lovelace, Grace Hopper and 3 others.</PanelBody>
    </Panel>
  ),
};

/** `bordered` draws the bottom rule and bleeds the header to the top and sides. */
export const HeaderBordered: Story = {
  name: 'Header / Bordered',
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelHeader bordered>
        <HeaderContent>
          <HeaderTitle>Team members</HeaderTitle>
          <HeaderDescription>People with access to this workspace.</HeaderDescription>
        </HeaderContent>
        <HeaderAction>
          <Action size="sm">Invite</Action>
        </HeaderAction>
      </PanelHeader>
      <PanelBody>Ada Lovelace, Grace Hopper and 3 others.</PanelBody>
    </Panel>
  ),
};

/** `filled` paints the muted fill and bleeds the header; combine it with `bordered` for a full band. */
export const HeaderFilled: Story = {
  name: 'Header / Filled',
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelHeader filled>
        <HeaderContent>
          <HeaderTitle>Team members</HeaderTitle>
          <HeaderDescription>People with access to this workspace.</HeaderDescription>
        </HeaderContent>
        <HeaderAction>
          <Action size="sm">Invite</Action>
        </HeaderAction>
      </PanelHeader>
      <PanelBody>Ada Lovelace, Grace Hopper and 3 others.</PanelBody>
    </Panel>
  ),
};

/** `PanelHeaderMedia` with a step size sits beside the title. */
export const HeaderMediaInline: Story = {
  name: 'Header / Media beside title',
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelHeader>
        <PanelHeaderMedia size="lg">A</PanelHeaderMedia>
        <HeaderContent>
          <HeaderTitle>Acme Inc.</HeaderTitle>
          <HeaderDescription>12 members</HeaderDescription>
        </HeaderContent>
        <HeaderAction>
          <Action size="sm" variant="outline">Manage</Action>
        </HeaderAction>
      </PanelHeader>
      <PanelBody>Workspace for the design and engineering teams.</PanelBody>
    </Panel>
  ),
};

/** `placement="top"` puts a sized media on its own line above the title and keeps its size. */
export const HeaderMediaTop: Story = {
  name: 'Header / Media above title',
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelHeader>
        <PanelHeaderMedia size="lg" placement="top">A</PanelHeaderMedia>
        <HeaderContent>
          <HeaderTitle>Acme Inc.</HeaderTitle>
          <HeaderDescription>12 members</HeaderDescription>
        </HeaderContent>
        <HeaderAction>
          <Action size="sm" variant="outline">Manage</Action>
        </HeaderAction>
      </PanelHeader>
      <PanelBody>Workspace for the design and engineering teams.</PanelBody>
    </Panel>
  ),
};

/** `size="fill"` spans the header width above the title. */
export const HeaderMediaFill: Story = {
  name: 'Header / Media fill',
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelHeader>
        <PanelHeaderMedia size="fill">A</PanelHeaderMedia>
        <HeaderContent>
          <HeaderTitle>Acme Inc.</HeaderTitle>
          <HeaderDescription>12 members</HeaderDescription>
        </HeaderContent>
        <HeaderAction>
          <Action size="sm" variant="outline">Manage</Action>
        </HeaderAction>
      </PanelHeader>
      <PanelBody>Workspace for the design and engineering teams.</PanelBody>
    </Panel>
  ),
};

/** The footer is a band with a top rule and a muted fill that bleeds to the bottom and sides. */
export const Footer: Story = {
  name: 'Footer / Default',
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelHeader>
        <HeaderContent>
          <HeaderTitle>Delete project</HeaderTitle>
          <HeaderDescription>This action cannot be undone.</HeaderDescription>
        </HeaderContent>
      </PanelHeader>
      <PanelBody>All deployments and settings will be permanently removed.</PanelBody>
      <PanelFooter>
        <Stack orientation="horizontal" gap="sm">
          <Action variant="outline">Cancel</Action>
          <Action variant="destructive">Delete</Action>
        </Stack>
      </PanelFooter>
    </Panel>
  ),
};

/** `bordered={false}` and `filled={false}` drop the rule and the fill, so the footer reads as plain content. */
export const FooterPlain: Story = {
  name: 'Footer / Plain',
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelHeader>
        <HeaderContent>
          <HeaderTitle>Delete project</HeaderTitle>
          <HeaderDescription>This action cannot be undone.</HeaderDescription>
        </HeaderContent>
      </PanelHeader>
      <PanelBody>All deployments and settings will be permanently removed.</PanelBody>
      <PanelFooter bordered={false} filled={false}>
        <Stack orientation="horizontal" gap="sm">
          <Action variant="outline">Cancel</Action>
          <Action variant="destructive">Delete</Action>
        </Stack>
      </PanelFooter>
    </Panel>
  ),
};

/** Without `figureBleed` a figure stays inside the inset. */
export const Figure: Story = {
  name: 'Figure / Default',
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelFigure>
        <Cover />
      </PanelFigure>
      <PanelHeader>
        <HeaderContent>
          <HeaderTitle>Design systems meetup</HeaderTitle>
          <HeaderDescription>A practical talk on scaling UI foundations.</HeaderDescription>
        </HeaderContent>
      </PanelHeader>
    </Panel>
  ),
};

/** With `figureBleed` a direct figure reaches the sides; the first and last child also take the corners. */
export const FigureBleed: Story = {
  name: 'Figure / Bleed',
  args: { figureBleed: true },
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelFigure>
        <Cover />
      </PanelFigure>
      <PanelHeader>
        <HeaderContent>
          <HeaderTitle>Design systems meetup</HeaderTitle>
          <HeaderDescription>A practical talk on scaling UI foundations.</HeaderDescription>
        </HeaderContent>
      </PanelHeader>
      <PanelFigure>
        <Cover ratio="21 / 9" />
      </PanelFigure>
    </Panel>
  ),
};

/** `placement="leading"` puts the figure first, whatever its place in the source. */
export const FigurePlacementLeading: Story = {
  name: 'Figure / Placement leading',
  args: { figureBleed: true },
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelHeader>
        <HeaderContent>
          <HeaderTitle>Design systems meetup</HeaderTitle>
          <HeaderDescription>A practical talk on scaling UI foundations.</HeaderDescription>
        </HeaderContent>
      </PanelHeader>
      <PanelFigure placement="leading">
        <Cover />
      </PanelFigure>
    </Panel>
  ),
};

/** `placement="trailing"` puts the figure last, whatever its place in the source; its action goes with it. */
export const FigurePlacementTrailing: Story = {
  name: 'Figure / Placement trailing',
  args: { figureBleed: true, revealScope: true },
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelFigure placement="trailing">
        <Cover />
        <PanelFigureAction data-reveal="hover-keep-pressed">
          <FavoriteAction />
        </PanelFigureAction>
      </PanelFigure>
      <PanelHeader>
        <HeaderContent>
          <HeaderTitle>Design systems meetup</HeaderTitle>
          <HeaderDescription>A practical talk on scaling UI foundations.</HeaderDescription>
        </HeaderContent>
      </PanelHeader>
    </Panel>
  ),
};

/** A trailing figure stays above a footer: it reaches the sides and the footer takes the bottom edge. */
export const FigurePlacementTrailingWithFooter: Story = {
  name: 'Figure / Trailing above footer',
  args: { figureBleed: true },
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelFigure placement="trailing">
        <Cover />
      </PanelFigure>
      <PanelHeader>
        <HeaderContent>
          <HeaderTitle>Design systems meetup</HeaderTitle>
          <HeaderDescription>A practical talk on scaling UI foundations.</HeaderDescription>
        </HeaderContent>
      </PanelHeader>
      <PanelFooter>
        <Action>Register</Action>
      </PanelFooter>
    </Panel>
  ),
};

/** `PanelFigureAction` sits on the figure corner and stays visible. */
export const FigureAction: Story = {
  name: 'Figure / Action',
  args: { figureBleed: true },
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelFigure>
        <Cover />
        <PanelFigureAction>
          <Action size="sm" variant="secondary">Featured</Action>
        </PanelFigureAction>
      </PanelFigure>
      <PanelBody>The action stays visible.</PanelBody>
    </Panel>
  ),
};

/** With `revealScope`, hovering or focusing inside the panel reveals the action; a pressed one stays visible. */
export const FigureActionReveal: Story = {
  name: 'Figure / Action on hover',
  args: { figureBleed: true, revealScope: true },
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelFigure>
        <Cover />
        <PanelFigureAction data-reveal="hover-keep-pressed">
          <FavoriteAction />
        </PanelFigureAction>
      </PanelFigure>
      <PanelBody>Hover the panel to show the favorite action, then press it to keep it.</PanelBody>
    </Panel>
  ),
};

/** The common card layout: a figure on top, then the body, then the footer band. */
export const FigureBodyFooter: Story = {
  name: 'Layout / Figure, body, footer',
  args: { figureBleed: true },
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelFigure>
        <Cover />
      </PanelFigure>
      <PanelBody>
        <Stack gap="sm">
          <Text>Design systems meetup</Text>
          <Text>A practical talk on scaling UI foundations.</Text>
        </Stack>
      </PanelBody>
      <PanelFooter>
        <Action>Register</Action>
      </PanelFooter>
    </Panel>
  ),
};

/** A figure between the header and the body reaches the sides only; the header and footer keep the ends. */
export const HeaderFigureBodyFooter: Story = {
  name: 'Layout / Header, figure, body, footer',
  args: { figureBleed: true },
  render: (args) => (
    <Panel {...SURFACE} {...args}>
      <PanelHeader>
        <HeaderContent>
          <HeaderTitle>Design systems meetup</HeaderTitle>
          <HeaderDescription>A practical talk on scaling UI foundations.</HeaderDescription>
        </HeaderContent>
      </PanelHeader>
      <PanelFigure>
        <Cover />
      </PanelFigure>
      <PanelBody>Thursday, 6 PM. Doors open at 5:30 and seats are limited.</PanelBody>
      <PanelFooter filled={false}>
        <Action>Register</Action>
      </PanelFooter>
    </Panel>
  ),
};

/** The panel needs a bounded height. The scroll area bleeds to the sides so the scrollbar sits on the edge. */
export const Scrolling: Story = {
  name: 'Layout / Scrolling body',
  render: (args) => (
    <Panel {...SURFACE} {...args} style={{ height: '18rem' }}>
      <PanelHeader bordered>
        <HeaderContent>
          <HeaderTitle>Activity</HeaderTitle>
          <HeaderDescription>Recent events in this project.</HeaderDescription>
        </HeaderContent>
      </PanelHeader>
      <PanelScrollArea>
        <Stack gap="sm">
          {Array.from({ length: 20 }, (_, index) => (
            <Text key={index}>Deploy #{index + 1} finished</Text>
          ))}
        </Stack>
      </PanelScrollArea>
      <PanelFooter>
        <Action size="sm" variant="outline">Load more</Action>
      </PanelFooter>
    </Panel>
  ),
};

const tightStyle: React.CSSProperties & Record<'--panel-padding', string> = {
  '--panel-padding': '0.25rem',
};

/** A component re-pads one panel with `--panel-padding` on its own root. */
export const CustomSpacing: Story = {
  name: 'Layout / Custom spacing',
  render: (args) => (
    <Panel {...SURFACE} {...args} style={tightStyle}>
      <PanelBody>Padding replaced for this panel only.</PanelBody>
      <PanelBody>The inset used by bleed regions is unchanged.</PanelBody>
    </Panel>
  ),
};
