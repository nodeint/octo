import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Card } from '@workspace/ds/card';
import { LinkButton } from '@workspace/ds/link-button';
import { Media } from '@workspace/ds/media';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';

import { CheckIcon, StarIcon } from '../support/icons';
import { Captioned } from '../support/matrix';

const meta = {
  title: 'Components/Card',
  component: Card.Root,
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
} satisfies Meta<typeof Card.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

function FavoriteAction(): React.JSX.Element {
  const [pressed, setPressed] = React.useState(false);

  return (
    <Button
      tone="base" emphasis="control-ghost"
      shape="icon"
      aria-label="Favorite"
      aria-pressed={pressed}
      onClick={() => setPressed((value) => !value)}
    >
      <StarIcon filled={pressed} />
    </Button>
  );
}

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A sign-in card with a header action, content and a footer, with a control for its size.' } } },
  render: (args) => (
    <Card.Root {...args}>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>Login to your account</Card.Title>
          <Card.Description>Enter your email below to login to your account</Card.Description>
        </Card.HeaderContent>
        <Card.HeaderAction>
          <LinkButton href="#">Sign Up</LinkButton>
        </Card.HeaderAction>
      </Card.Header>
      <Card.Content>
        <Stack gap="md">
          <Text>Email: m@example.com</Text>
          <Text>Password: ••••••••</Text>
        </Stack>
      </Card.Content>
      <Card.Footer>
        <Button flex="1">Login</Button>
        <Button flex="1" variant="outline">Login with Google</Button>
      </Card.Footer>
    </Card.Root>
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
        <Card.Root size="md" style={{ width: '15rem' }}>
          <Card.Header>
            <Card.HeaderContent>
              <Card.Title>Card Title</Card.Title>
              <Card.Description>Card Description</Card.Description>
            </Card.HeaderContent>
            <Card.HeaderAction>
              <Button variant="outline" size="sm">Button</Button>
            </Card.HeaderAction>
          </Card.Header>
          <Card.Content>
            <Text render={<p />}>Card Content</Text>
          </Card.Content>
          <Card.Footer>
            <Text render={<p />}>Card Footer</Text>
          </Card.Footer>
        </Card.Root>
      </Captioned>
      <Captioned caption='size="sm"'>
        <Card.Root size="sm" style={{ width: '15rem' }}>
          <Card.Header>
            <Card.HeaderContent>
              <Card.Title>Scheduled reports</Card.Title>
              <Card.Description>Weekly snapshots. No more manual exports.</Card.Description>
            </Card.HeaderContent>
          </Card.Header>
          <Card.Content>
            <Stack gap="md">
              {[
                'Choose a schedule (daily, or weekly).',
                'Send to channels or specific teammates.',
                'Include charts, tables, and key metrics.',
              ].map((text) => (
                <Stack orientation="horizontal" key={text} gap="md">
                  <CheckIcon />
                  <Text>{text}</Text>
                </Stack>
              ))}
            </Stack>
          </Card.Content>
          <Card.Footer direction="column" align="stretch">
            <Button size="sm">Set up scheduled reports</Button>
            <Button variant="outline" size="sm">See what&apos;s new</Button>
          </Card.Footer>
        </Card.Root>
      </Captioned>
    </Stack>
  ),
};

export const WithFooterActions: Story = {
  parameters: { docs: { description: { story: 'A footer that holds two actions side by side.' } } },
  render: (args) => (
    <Card.Root {...args}>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>Delete project</Card.Title>
          <Card.Description>This action cannot be undone.</Card.Description>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content>
        <Text render={<p />}>All deployments and settings for this project will be permanently removed.</Text>
      </Card.Content>
      <Card.Footer>
        <Stack orientation="horizontal" gap="md">
          <Button variant="outline">Cancel</Button>
          <Button variant="destructive">Delete</Button>
        </Stack>
      </Card.Footer>
    </Card.Root>
  ),
};

export const WithMedia: Story = {
  parameters: { docs: { description: { story: 'Media on top of the card bleeds to the top and sides.' } } },
  render: (args) => (
    <Card.Root {...args}>
      <Card.Media>
        <Media size="fill" ratio="16:9" variant="primary" />
      </Card.Media>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>Beautiful landscape</Card.Title>
          <Card.Description>A stunning view that captures the essence of natural beauty.</Card.Description>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Footer>
        <Button>View details</Button>
      </Card.Footer>
    </Card.Root>
  ),
};

export const HeaderMedia: Story = {
  parameters: { docs: { description: { story: '`Card.HeaderMedia` puts a mark beside the title, shown above a header that leaves the slot empty.' } } },
  render: (args) => (
    <Stack gap="xl">
      {([true, false] as const).map((withMedia) => (
        <Captioned key={String(withMedia)} caption={withMedia ? 'header media filled' : 'header media empty'}>
          <Card.Root {...args}>
            <Card.Header>
              {withMedia ? <Card.HeaderMedia size="lg">A</Card.HeaderMedia> : null}
              <Card.HeaderContent>
                <Card.Title>Acme Inc.</Card.Title>
                <Card.Description>12 members</Card.Description>
              </Card.HeaderContent>
            </Card.Header>
          </Card.Root>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const MediaAtEnd: Story = {
  parameters: { docs: { description: { story: 'A last-child media region bleeds to the bottom edge.' } } },
  render: (args) => (
    <Card.Root {...args}>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>Media at the end</Card.Title>
          <Card.Description>A last-child media region bleeds to the bottom edge.</Card.Description>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Media>
        <Media size="fill" ratio="16:9" variant="primary" />
      </Card.Media>
    </Card.Root>
  ),
};

export const MediaWithAction: Story = {
  parameters: { docs: { description: { story: '`Card.MediaAction` places an action on the corner of the media.' } } },
  render: (args) => (
    <Card.Root {...args}>
      <Card.Media>
        <Media size="fill" ratio="16:9" variant="primary" />
        <Card.MediaAction>
          <Button size="sm" variant="base">Featured</Button>
        </Card.MediaAction>
      </Card.Media>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>Design systems meetup</Card.Title>
          <Card.Description>A practical talk on scaling UI foundations.</Card.Description>
        </Card.HeaderContent>
      </Card.Header>
    </Card.Root>
  ),
};

export const MediaFavoriteOnHover: Story = {
  parameters: { docs: { description: { story: 'A media action that shows on hover and stays visible once pressed.' } } },
  render: (args) => (
    <Card.Root {...args}>
      <Card.Media>
        <Media size="fill" ratio="16:9" variant="primary" />
        <Card.MediaAction data-reveal="hover-keep-pressed">
          <FavoriteAction />
        </Card.MediaAction>
      </Card.Media>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>Hover to reveal</Card.Title>
          <Card.Description>The favorite action shows on hover and stays visible once pressed.</Card.Description>
        </Card.HeaderContent>
      </Card.Header>
    </Card.Root>
  ),
};

export const HeaderOnly: Story = {
  parameters: { docs: { description: { story: 'A card that holds only a header: every other slot is empty.' } } },
  render: (args) => (
    <Card.Root {...args}>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>Header only</Card.Title>
          <Card.Description>No content and no footer.</Card.Description>
        </Card.HeaderContent>
      </Card.Header>
    </Card.Root>
  ),
};

export const ContentOnly: Story = {
  parameters: { docs: { description: { story: 'A card that holds only content: no header and no footer.' } } },
  render: (args) => (
    <Card.Root {...args}>
      <Card.Content>
        <Text render={<p />}>Content only.</Text>
      </Card.Content>
    </Card.Root>
  ),
};

export const LongContent: Story = {
  parameters: { docs: { description: { story: 'Long header text wraps inside the card instead of widening it.' } } },
  render: (args) => (
    <Card.Root {...args}>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>A title that is long enough to wrap onto a second line inside the card</Card.Title>
          <Card.Description>
            A description that keeps going so it runs past several lines and shows how the card header wraps its text
            rather than overflowing its width.
          </Card.Description>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content>
        <Text render={<p />}>
          Content that is also long enough to wrap, so the whole card grows taller and stays inside its width.
        </Text>
      </Card.Content>
    </Card.Root>
  ),
};
