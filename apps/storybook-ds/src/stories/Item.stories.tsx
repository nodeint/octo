import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from '@workspace/ds/avatar';
import { Badge } from '@workspace/ds/badge';
import { Banner, BannerAction, BannerContent, BannerDescription, BannerIcon, BannerTitle } from '@workspace/ds/banner';
import { Button } from '@workspace/ds/button';
import { Checkbox } from '@workspace/ds/checkbox';
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@workspace/ds/field';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemGroupLabel,
  ItemMedia,
  ItemMeta,
  ItemSeparator,
  ItemTitle,
  ItemTrigger,
} from '@workspace/ds/item';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { expect } from 'storybook/test';

import evilrabbitAvatar from '../assets/avatars/evilrabbit.png';
import maxleiterAvatar from '../assets/avatars/maxleiter.png';
import shadcnAvatar from '../assets/avatars/shadcn.jpg';
import song1 from '../assets/avatars/song-1.png';
import song2 from '../assets/avatars/song-2.png';
import song3 from '../assets/avatars/song-3.png';
import { browserPointer } from '../support/pointer';

const VARIANTS = ['outline', 'secondary'] as const;
const INITIALS_LENGTH = 2;
const HALF = 2;

const PEOPLE = [
  { username: 'shadcn', email: 'shadcn@vercel.com', avatar: shadcnAvatar },
  { username: 'maxleiter', email: 'maxleiter@vercel.com', avatar: maxleiterAvatar },
  { username: 'evilrabbit', email: 'evilrabbit@vercel.com', avatar: evilrabbitAvatar },
] as const;

const MUSIC = [
  { title: 'Midnight City Lights', artist: 'Neon Dreams', album: 'Electric Nights', duration: '3:45', cover: song1 },
  { title: 'Coffee Shop Conversations', artist: 'The Morning Brew', album: 'Urban Stories', duration: '4:05', cover: song2 },
  { title: 'Digital Rain', artist: 'Cyber Symphony', album: 'Binary Beats', duration: '3:30', cover: song3 },
] as const;

const meta = {
  title: 'Components/Item',
  component: Item,
  tags: ['autodocs'],
  argTypes: {
    render: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        component:
          'A row for one entity: media, a title and description, and actions. Group rows with `ItemGroup`, and render a '
          + 'row as a link with `render`. Use `Table` for tabular data and `Card` for a standalone surface.',
      },
    },
  },
} satisfies Meta<typeof Item>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: {
    children: (
      <>
        <ItemContent>
          <ItemTitle>Basic Item</ItemTitle>
          <ItemDescription>A simple item with title and description.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">Action</Button>
        </ItemActions>
      </>
    ),
  },
  parameters: { docs: { description: { story: 'The default item. Use the controls to change its variant.' } } },
};

export const WithIcon: Story = {
  parameters: { docs: { description: { story: 'A plain icon as media, with an action on the right.' } } },
  render: () => (
    <Item>
      <Icon name="shield-check" />
      <ItemContent>
        <ItemTitle>Security Alert</ItemTitle>
        <ItemDescription>New login detected from unknown device.</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="sm">Review</Button>
      </ItemActions>
    </Item>
  ),
};

export const WithAvatar: Story = {
  parameters: { docs: { description: { story: 'An avatar and an avatar group as media.' } } },
  render: () => (
    <Stack gap="xl">
      <Item>
        <Avatar size="lg">
          <AvatarImage src={evilrabbitAvatar} alt="Evil Rabbit" />
          <AvatarFallback>ER</AvatarFallback>
        </Avatar>
        <ItemContent>
          <ItemTitle>Evil Rabbit</ItemTitle>
          <ItemDescription>Last seen 5 months ago</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm" shape="icon" aria-label="Invite">
            <Icon name="plus" />
          </Button>
        </ItemActions>
      </Item>
      <Item>
        <AvatarGroup>
          {PEOPLE.map((person) => (
            <Avatar key={person.username}>
              <AvatarImage src={person.avatar} alt={`@${person.username}`} />
              <AvatarFallback>{person.username.slice(0, INITIALS_LENGTH).toUpperCase()}</AvatarFallback>
            </Avatar>
          ))}
        </AvatarGroup>
        <ItemContent>
          <ItemTitle>No Team Members</ItemTitle>
          <ItemDescription>Invite your team to collaborate on this project.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">Invite</Button>
        </ItemActions>
      </Item>
    </Stack>
  ),
};

export const WithCheckbox: Story = {
  parameters: {
    docs: { description: { story: 'A checkbox as media. Render the row as a `label` so a click anywhere on it toggles the checkbox.' } },
  },
  render: () => (
    <ItemGroup>
      {PEOPLE.map((person, index) => (
        <React.Fragment key={person.username}>
          {index > 0 && <ItemSeparator />}
          <Item render={<label />} role="listitem" align='start'>
            <Checkbox name={person.username} defaultChecked={index === 0} aria-label={person.username} />
            <ItemContent>
              <ItemTitle>{person.username}</ItemTitle>
              <ItemDescription>{person.email}</ItemDescription>
            </ItemContent>
          </Item>
        </React.Fragment>
      ))}
    </ItemGroup>
  ),
};

export const WithImage: Story = {
  parameters: { docs: { description: { story: 'An image as media, with a second content column for the duration.' } } },
  render: () => (
    <ItemGroup>
      {MUSIC.map((song, index) => (
        <React.Fragment key={song.title}>
          {index > 0 && <ItemSeparator />}
          <Item render={<a href="#item-song" />} role="listitem">
            <ItemMedia kind="image">
              <img src={song.cover} alt={song.title} width={32} height={32} />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>
                {song.title} -
                <Text toneLevel="muted">{song.album}</Text>
              </ItemTitle>
              <ItemDescription>{song.artist}</ItemDescription>
            </ItemContent>
            <ItemContent style={{ flex: 'none', textAlign: 'center' }}>
              <ItemDescription>{song.duration}</ItemDescription>
            </ItemContent>
          </Item>
        </React.Fragment>
      ))}
    </ItemGroup>
  ),
};

export const WithMeta: Story = {
  parameters: {
    docs: { description: { story: '`ItemMeta` sits under the title or description, one step quieter, for a time or a count.' } },
  },
  render: () => (
    <ItemGroup>
      {PEOPLE.map((person, index) => (
        <React.Fragment key={person.username}>
          {index > 0 && <ItemSeparator />}
          <Item>
            <Avatar>
              <AvatarImage src={person.avatar} alt="" />
              <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
            </Avatar>
            <ItemContent>
              <ItemTitle>{person.username}</ItemTitle>
              <ItemMeta>Last seen 2 days ago</ItemMeta>
            </ItemContent>
          </Item>
        </React.Fragment>
      ))}
    </ItemGroup>
  ),
};

export const Group: Story = {
  parameters: { docs: { description: { story: 'An `ItemGroup` is one bordered surface: its rows have no border or gap, and an `ItemSeparator` divides them. A label heads it.' } } },
  render: () => (
    <ItemGroup>
      <ItemGroupLabel>People</ItemGroupLabel>
      {PEOPLE.map((person, index) => (
        <React.Fragment key={person.username}>
          <Item>
            <Avatar>
              <AvatarImage src={person.avatar} alt={person.username} />
              <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
            </Avatar>
            <ItemContent>
              <ItemTitle>{person.username}</ItemTitle>
              <ItemDescription>{person.email}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="subtle" size="sm" shape="icon" aria-label={`Invite ${person.username}`}>
                <Icon name="plus" />
              </Button>
            </ItemActions>
          </Item>
          {index < PEOPLE.length - 1 && <ItemSeparator />}
        </React.Fragment>
      ))}
    </ItemGroup>
  ),
};

export const Footer: Story = {
  parameters: {
    docs: { description: { story: '`ItemFooter` is a full-width row under the content, such as a status and the time it changed.' } },
  },
  render: () => (
    <Stack gap="xl">
      {PEOPLE.map((person) => (
        <Item key={person.username}>
          <Avatar>
            <AvatarImage src={person.avatar} alt="" />
            <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
          </Avatar>
          <ItemContent>
            <ItemTitle>{person.username}</ItemTitle>
            <ItemDescription>{person.email}</ItemDescription>
          </ItemContent>
          <ItemFooter>
            <ItemMeta>Invited 2 days ago</ItemMeta>
            <Button variant="outline" size="sm">Resend</Button>
          </ItemFooter>
        </Item>
      ))}
    </Stack>
  ),
};

export const AsLink: Story = {
  parameters: { docs: { description: { story: '`render` turns the row into a link, internal or external.' } } },
  render: () => (
    <Stack gap="xl">
      <Item render={<a href="#item-docs" />}>
        <ItemContent>
          <ItemTitle>Visit our documentation</ItemTitle>
          <ItemDescription>Learn how to get started with our components.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Icon name="chevron-right" />
        </ItemActions>
      </Item>
      <Item render={<a href="#item-external" target="_blank" rel="noopener noreferrer" />}>
        <ItemContent>
          <ItemTitle>External resource</ItemTitle>
          <ItemDescription>Opens in a new tab with security attributes.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Icon name="external-link" />
        </ItemActions>
      </Item>
    </Stack>
  ),
};

function TriggerRows(): React.JSX.Element {
  const [lastAction, setLastAction] = React.useState('None yet');
  return (
    <Stack gap="xl">
      <ItemGroup>
        {PEOPLE.map((person, index) => (
          <React.Fragment key={person.username}>
            {index > 0 && <ItemSeparator />}
            <Item>
              <Avatar>
                <AvatarImage src={person.avatar} alt="" />
                <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
              </Avatar>
              <ItemContent>
                <ItemTitle>
                  <ItemTrigger onClick={() => setLastAction(`Opened ${person.username}`)}>
                    {person.username}
                  </ItemTrigger>
                </ItemTitle>
                <ItemDescription>{person.email}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button
                  variant="subtle"
                  size="sm"
                  shape="icon"
                  aria-label={`Copy ${person.username}`}
                  onClick={() => setLastAction(`Copied ${person.username}`)}
                >
                  <Icon name="copy" />
                </Button>
              </ItemActions>
            </Item>
          </React.Fragment>
        ))}
      </ItemGroup>
      <ItemDescription>Last action: {lastAction}</ItemDescription>
    </Stack>
  );
}

export const WithTrigger: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`ItemTrigger` is the row\'s primary action. It covers the row, so a click anywhere opens it; '
          + 'the controls in the actions and the footer sit above the cover and act on their own. '
          + 'The play check runs only under Vitest: it finds each control under its own center.',
      },
    },
  },
  render: () => <TriggerRows />,
  play: async ({ canvas, canvasElement }) => {
    if (await browserPointer() === undefined) return;
    const controls = [canvas.getByRole('button', { name: 'Copy shadcn' }), canvas.getAllByRole('button', { name: 'Resend' })[0]];
    for (const control of controls) {
      const { left, top, width, height } = control.getBoundingClientRect();
      const hit = canvasElement.ownerDocument.elementFromPoint(left + width / HALF, top + height / HALF);
      await expect(control.contains(hit)).toBe(true);
    }
  },
};

export const WithBadge: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A badge after a title. A long title truncates with an ellipsis, and the badge keeps its size.',
      },
    },
  },
  render: () => (
    <Stack gap="xl">
      <Item>
        <ItemMedia>
          <Icon name="shield-check" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>
            Regular title
            <Badge variant="info">Beta</Badge>
          </ItemTitle>
          <ItemMeta>A short title beside its badge.</ItemMeta>
        </ItemContent>
      </Item>
      <Item>
        <ItemContent>
          <ItemTitle>
            A very long item title that does not fit in the row and has to be truncated to keep the badges visible
            <Badge variant="primary">Beta</Badge>
          </ItemTitle>
          <ItemDescription>A long title shrinks; the badge stays whole.</ItemDescription>
        </ItemContent>
      </Item>
    </Stack>
  ),
};

export const WithBanner: Story = {
  parameters: {
    docs: { description: { story: 'A `Banner` inside `ItemContent`, under the title and description, fills the width of the column.' } },
  },
  render: () => (
    <Item align='start'>
      <Icon name="shield-check" />
      <ItemContent gap="md">
        <Stack>
          <ItemTitle>Two-factor authentication</ItemTitle>
          <ItemDescription>Protect your account with a second step when you sign in.</ItemDescription>
        </Stack>
        <Banner variant="warning" size="sm" bordered={false}>
          <BannerContent>
            <BannerTitle>Recovery codes missing</BannerTitle>
            <BannerDescription>Download your recovery codes before you turn this on.</BannerDescription>
          </BannerContent>
          <BannerAction>
            <Button size="sm">Enable</Button>
          </BannerAction>
        </Banner>
      </ItemContent>
    </Item>
  ),
};

export const WithForm: Story = {
  parameters: {
    docs: { description: { story: 'A form inside `ItemContent`: fields under the title, with the submit button in the actions.' } },
  },
  render: () => (
    <Item align='start'>
      <ItemMedia variant="secondary">
        <Icon name="user" />
      </ItemMedia>
      <ItemContent gap="md">
        <Stack>
          <ItemTitle>Billing contact</ItemTitle>
          <ItemDescription>We send receipts and renewal notices to this person.</ItemDescription>
        </Stack>
        <form id="item-billing-form" onSubmit={(event) => event.preventDefault()}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="item-billing-name">Name</FieldLabel>
              <Input id="item-billing-name" placeholder="Evil Rabbit" />
            </Field>
            <Field>
              <FieldLabel htmlFor="item-billing-email">Email</FieldLabel>
              <Input id="item-billing-email" type="email" placeholder="evilrabbit@vercel.com" />
              <FieldDescription>Receipts go to this address.</FieldDescription>
            </Field>
            <Stack orientation="horizontal" align='end'>
              <Button type="reset" form="item-billing-form" variant="outline" >Reset</Button>
              <Button type="submit" form="item-billing-form">Save</Button>
            </Stack>
          </FieldGroup>
        </form>
      </ItemContent>
    </Item>
  ),
};
