import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardHeaderAction, CardHeaderContent, CardHeaderMedia, CardMedia, CardMediaAction, CardTitle } from '@workspace/ds/card';
import { LinkButton } from '@workspace/ds/link-button';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';

import { CheckIcon, StarIcon } from '../support/icons';
import { Captioned } from '../support/matrix';

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'sm'], description: 'The density of the card. Default `md`.' },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component:
          'A bordered surface that groups a header, content, media and a footer. Use it for a self-contained item. '
          + 'Use Panel when you need a scrolling body or a figure with placements.',
      },
    },
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

function FavoriteAction(): React.JSX.Element {
  const [pressed, setPressed] = React.useState(false);

  return (
    <Button
      tone="base" emphasis="ghost"
      shape="icon"
      aria-label="Favorite"
      aria-pressed={pressed}
      onClick={() => setPressed((value) => !value)}
    >
      <StarIcon filled={pressed} />
    </Button>
  );
}

const COVER = 'linear-gradient(135deg, var(--primary-strong-bg) 0%, var(--base-bg-secondary) 100%)';

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A sign-in card with a header action, content and a footer, with a control for its size.' } } },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardHeaderContent>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>Enter your email below to login to your account</CardDescription>
        </CardHeaderContent>
        <CardHeaderAction>
          <LinkButton href="#">Sign Up</LinkButton>
        </CardHeaderAction>
      </CardHeader>
      <CardContent>
        <Stack gap="md">
          <Text>Email: m@example.com</Text>
          <Text>Password: ••••••••</Text>
        </Stack>
      </CardContent>
      <CardFooter>
        <Button flex="1">Login</Button>
        <Button flex="1" variant="outline">Login with Google</Button>
      </CardFooter>
    </Card>
  ),
};

export const Sizes: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'The `md` card with a header action, and the denser `sm` card with a vertical footer.' } },
  },
  render: () => (
    <Stack orientation="horizontal" gap="xl" align="start">
      <Captioned caption='size="md"'>
        <Card size="md" style={{ width: '15rem' }}>
          <CardHeader>
            <CardHeaderContent>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card Description</CardDescription>
            </CardHeaderContent>
            <CardHeaderAction>
              <Button variant="outline" size="sm">Button</Button>
            </CardHeaderAction>
          </CardHeader>
          <CardContent>
            <p>Card Content</p>
          </CardContent>
          <CardFooter>
            <p>Card Footer</p>
          </CardFooter>
        </Card>
      </Captioned>
      <Captioned caption='size="sm"'>
        <Card size="sm" style={{ width: '15rem' }}>
          <CardHeader>
            <CardHeaderContent>
              <CardTitle>Scheduled reports</CardTitle>
              <CardDescription>Weekly snapshots. No more manual exports.</CardDescription>
            </CardHeaderContent>
          </CardHeader>
          <CardContent>
            <Stack gap="md">
              {[
                'Choose a schedule (daily, or weekly).',
                'Send to channels or specific teammates.',
                'Include charts, tables, and key metrics.',
              ].map((text) => (
                <Stack orientation="horizontal" key={text} gap="md">
                  <CheckIcon />
                  <span>{text}</span>
                </Stack>
              ))}
            </Stack>
          </CardContent>
          <CardFooter direction="column" align="stretch">
            <Button size="sm">Set up scheduled reports</Button>
            <Button variant="outline" size="sm">See what&apos;s new</Button>
          </CardFooter>
        </Card>
      </Captioned>
    </Stack>
  ),
};

export const WithFooterActions: Story = {
  parameters: { docs: { description: { story: 'A footer that holds two actions side by side.' } } },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardHeaderContent>
          <CardTitle>Delete project</CardTitle>
          <CardDescription>This action cannot be undone.</CardDescription>
        </CardHeaderContent>
      </CardHeader>
      <CardContent>
        <p>All deployments and settings for this project will be permanently removed.</p>
      </CardContent>
      <CardFooter>
        <Stack orientation="horizontal" gap="md">
          <Button variant="outline">Cancel</Button>
          <Button variant="destructive">Delete</Button>
        </Stack>
      </CardFooter>
    </Card>
  ),
};

export const WithMedia: Story = {
  parameters: { docs: { description: { story: 'Media on top of the card bleeds to the top and sides.' } } },
  render: (args) => (
    <Card {...args}>
      <CardMedia>
        <div style={{ aspectRatio: '16 / 9', background: COVER }} />
      </CardMedia>
      <CardHeader>
        <CardHeaderContent>
          <CardTitle>Beautiful landscape</CardTitle>
          <CardDescription>A stunning view that captures the essence of natural beauty.</CardDescription>
        </CardHeaderContent>
      </CardHeader>
      <CardFooter>
        <Button>View details</Button>
      </CardFooter>
    </Card>
  ),
};

export const HeaderMedia: Story = {
  parameters: { docs: { description: { story: '`CardHeaderMedia` puts a mark beside the title, shown above a header that leaves the slot empty.' } } },
  render: (args) => (
    <Stack gap="xl">
      {([true, false] as const).map((withMedia) => (
        <Captioned key={String(withMedia)} caption={withMedia ? 'header media filled' : 'header media empty'}>
          <Card {...args}>
            <CardHeader>
              {withMedia ? <CardHeaderMedia size="lg">A</CardHeaderMedia> : null}
              <CardHeaderContent>
                <CardTitle>Acme Inc.</CardTitle>
                <CardDescription>12 members</CardDescription>
              </CardHeaderContent>
            </CardHeader>
          </Card>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const MediaAtEnd: Story = {
  parameters: { docs: { description: { story: 'A last-child media region bleeds to the bottom edge.' } } },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardHeaderContent>
          <CardTitle>Media at the end</CardTitle>
          <CardDescription>A last-child media region bleeds to the bottom edge.</CardDescription>
        </CardHeaderContent>
      </CardHeader>
      <CardMedia>
        <div style={{ aspectRatio: '16 / 9', background: COVER }} />
      </CardMedia>
    </Card>
  ),
};

export const MediaWithAction: Story = {
  parameters: { docs: { description: { story: '`CardMediaAction` places an action on the corner of the media.' } } },
  render: (args) => (
    <Card {...args}>
      <CardMedia>
        <div style={{ aspectRatio: '16 / 9', background: COVER }} />
        <CardMediaAction>
          <Button size="sm" variant="secondary">Featured</Button>
        </CardMediaAction>
      </CardMedia>
      <CardHeader>
        <CardHeaderContent>
          <CardTitle>Design systems meetup</CardTitle>
          <CardDescription>A practical talk on scaling UI foundations.</CardDescription>
        </CardHeaderContent>
      </CardHeader>
    </Card>
  ),
};

export const MediaFavoriteOnHover: Story = {
  parameters: { docs: { description: { story: 'A media action that shows on hover and stays visible once pressed.' } } },
  render: (args) => (
    <Card {...args}>
      <CardMedia>
        <div style={{ aspectRatio: '16 / 9', background: COVER }} />
        <CardMediaAction data-reveal="hover-keep-pressed">
          <FavoriteAction />
        </CardMediaAction>
      </CardMedia>
      <CardHeader>
        <CardHeaderContent>
          <CardTitle>Hover to reveal</CardTitle>
          <CardDescription>The favorite action shows on hover and stays visible once pressed.</CardDescription>
        </CardHeaderContent>
      </CardHeader>
    </Card>
  ),
};

export const HeaderOnly: Story = {
  parameters: { docs: { description: { story: 'A card that holds only a header: every other slot is empty.' } } },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardHeaderContent>
          <CardTitle>Header only</CardTitle>
          <CardDescription>No content and no footer.</CardDescription>
        </CardHeaderContent>
      </CardHeader>
    </Card>
  ),
};

export const ContentOnly: Story = {
  parameters: { docs: { description: { story: 'A card that holds only content: no header and no footer.' } } },
  render: (args) => (
    <Card {...args}>
      <CardContent>
        <p>Content only.</p>
      </CardContent>
    </Card>
  ),
};

export const LongContent: Story = {
  parameters: { docs: { description: { story: 'Long header text wraps inside the card instead of widening it.' } } },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardHeaderContent>
          <CardTitle>A title that is long enough to wrap onto a second line inside the card</CardTitle>
          <CardDescription>
            A description that keeps going so it runs past several lines and shows how the card header wraps its text
            rather than overflowing its width.
          </CardDescription>
        </CardHeaderContent>
      </CardHeader>
      <CardContent>
        <p>Content that is also long enough to wrap, so the whole card grows taller and stays inside its width.</p>
      </CardContent>
    </Card>
  ),
};
