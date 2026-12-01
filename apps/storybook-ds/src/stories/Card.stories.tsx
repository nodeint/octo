import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Action,
  ActionLink,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeaderAction,
  CardHeaderContent,
  CardMedia,
  CardMediaAction,
  CardTitle,
  Stack,
  Text,
} from '@workspace/ds/components';
import * as React from 'react';

import { CheckIcon, StarIcon } from '../support/icons';

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['md', 'sm'] },
  },
  parameters: { storyWidth: 'md' },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

function FavoriteAction(): React.JSX.Element {
  const [pressed, setPressed] = React.useState(false);

  return (
    <Action
      tone="base" emphasis="ghost"
      shape="icon"
      aria-label="Favorite"
      aria-pressed={pressed}
      onClick={() => setPressed((value) => !value)}
    >
      <StarIcon filled={pressed} />
    </Action>
  );
}

export const Demo: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardHeaderContent>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>Enter your email below to login to your account</CardDescription>
        </CardHeaderContent>
        <CardHeaderAction>
          <ActionLink href="#">Sign Up</ActionLink>
        </CardHeaderAction>
      </CardHeader>
      <CardContent>
        <Stack gap="sm">
          <Text>Email: m@example.com</Text>
          <Text>Password: ••••••••</Text>
        </Stack>
      </CardContent>
      <CardFooter>
        <Action flex="1">Login</Action>
        <Action flex="1" variant="outline">Login with Google</Action>
      </CardFooter>
    </Card>
  ),
};

export const Basic: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardHeaderContent>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
        </CardHeaderContent>
        <CardHeaderAction>
          <Action variant="outline" size="sm">Action</Action>
        </CardHeaderAction>
      </CardHeader>
      <CardContent>
        <p>Card Content</p>
      </CardContent>
      <CardFooter>
        <p>Card Footer</p>
      </CardFooter>
    </Card>
  ),
};

export const Small: Story = {
  args: { size: 'sm' },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardHeaderContent>
          <CardTitle>Scheduled reports</CardTitle>
          <CardDescription>Weekly snapshots. No more manual exports.</CardDescription>
        </CardHeaderContent>
      </CardHeader>
      <CardContent>
        <Stack gap="sm">
          {[
            'Choose a schedule (daily, or weekly).',
            'Send to channels or specific teammates.',
            'Include charts, tables, and key metrics.',
          ].map((text) => (
            <Stack orientation="horizontal" key={text} gap="sm">
              <CheckIcon />
              <span>{text}</span>
            </Stack>
          ))}
        </Stack>
      </CardContent>
      <CardFooter orientation='vertical'>
        <Action size="sm">Set up scheduled reports</Action>
        <Action variant="outline" size="sm">See what&apos;s new</Action>
      </CardFooter>
    </Card>
  ),
};

export const WithFooterActions: Story = {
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
        <Stack orientation="horizontal" gap="sm">
          <Action variant="outline">Cancel</Action>
          <Action variant="destructive">Delete</Action>
        </Stack>
      </CardFooter>
    </Card>
  ),
};

const COVER = 'linear-gradient(135deg, var(--primary-strong-bg) 0%, var(--muted) 100%)';

export const WithMedia: Story = {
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
        <Action>View details</Action>
      </CardFooter>
    </Card>
  ),
};

export const MediaWithAction: Story = {
  render: (args) => (
    <Card {...args}>
      <CardMedia>
        <div style={{ aspectRatio: '16 / 9', background: COVER }} />
        <CardMediaAction>
          <Action size="sm" variant="secondary">Featured</Action>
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

export const MediaBottom: Story = {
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
