import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from '@workspace/ds/avatar';
import { Badge } from '@workspace/ds/badge';
import { Banner } from '@workspace/ds/banner';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Checkbox } from '@workspace/ds/checkbox';
import { Field } from '@workspace/ds/field';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { Item } from '@workspace/ds/item';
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
  component: Item.Root,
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
          'A row for one entity: media, a title and description, and actions. Group rows with `Item.Group`, and render a '
          + 'row as a link with `render`. Use `Table` for tabular data and `Card` for a standalone surface.',
      },
    },
  },
} satisfies Meta<typeof Item.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: {
    children: (
      <>
        <Item.Content>
          <Item.Title>Basic Item</Item.Title>
          <Item.Description>A simple item with title and description.</Item.Description>
        </Item.Content>
        <Item.Actions>
          <Button variant="outline" size="sm">Action</Button>
        </Item.Actions>
      </>
    ),
  },
  parameters: { docs: { description: { story: 'The default item. Use the controls to change its variant.' } } },
};

export const WithIcon: Story = {
  parameters: { docs: { description: { story: 'A plain icon as media, with an action on the right.' } } },
  render: () => (
    <Item.Root>
      <Icon name="shield-check" />
      <Item.Content>
        <Item.Title>Security Alert</Item.Title>
        <Item.Description>New login detected from unknown device.</Item.Description>
      </Item.Content>
      <Item.Actions>
        <Button variant="outline" size="sm">Review</Button>
      </Item.Actions>
    </Item.Root>
  ),
};

export const WithAvatar: Story = {
  parameters: { docs: { description: { story: 'An avatar and an avatar group as media.' } } },
  render: () => (
    <Stack gap="xl">
      <Item.Root>
        <Avatar.Root size="lg">
          <Avatar.Image src={evilrabbitAvatar} alt="Evil Rabbit" />
          <Avatar.Fallback>ER</Avatar.Fallback>
        </Avatar.Root>
        <Item.Content>
          <Item.Title>Evil Rabbit</Item.Title>
          <Item.Description>Last seen 5 months ago</Item.Description>
        </Item.Content>
        <Item.Actions>
          <Button variant="outline" size="sm" shape="icon" aria-label="Invite">
            <Icon name="plus" />
          </Button>
        </Item.Actions>
      </Item.Root>
      <Item.Root>
        <Avatar.Group>
          {PEOPLE.map((person) => (
            <Avatar.Root key={person.username}>
              <Avatar.Image src={person.avatar} alt={`@${person.username}`} />
              <Avatar.Fallback>{person.username.slice(0, INITIALS_LENGTH).toUpperCase()}</Avatar.Fallback>
            </Avatar.Root>
          ))}
        </Avatar.Group>
        <Item.Content>
          <Item.Title>No Team Members</Item.Title>
          <Item.Description>Invite your team to collaborate on this project.</Item.Description>
        </Item.Content>
        <Item.Actions>
          <Button variant="outline" size="sm">Invite</Button>
        </Item.Actions>
      </Item.Root>
    </Stack>
  ),
};

export const WithCheckbox: Story = {
  parameters: {
    docs: { description: { story: 'A checkbox as media. Render the row as a `label` so a click anywhere on it toggles the checkbox.' } },
  },
  render: () => (
    <Item.Group>
      {PEOPLE.map((person, index) => (
        <React.Fragment key={person.username}>
          {index > 0 && <Item.Separator />}
          <Item.Root render={<label />} role="listitem" align='start'>
            <Checkbox.Root name={person.username} defaultChecked={index === 0} aria-label={person.username} />
            <Item.Content>
              <Item.Title>{person.username}</Item.Title>
              <Item.Description>{person.email}</Item.Description>
            </Item.Content>
          </Item.Root>
        </React.Fragment>
      ))}
    </Item.Group>
  ),
};

export const WithImage: Story = {
  parameters: { docs: { description: { story: 'An image as media, with a second content column for the duration.' } } },
  render: () => (
    <Item.Group>
      {MUSIC.map((song, index) => (
        <React.Fragment key={song.title}>
          {index > 0 && <Item.Separator />}
          <Item.Root render={<a href="#item-song" />} role="listitem">
            <Item.Media kind="image">
              <img src={song.cover} alt={song.title} width={32} height={32} />
            </Item.Media>
            <Item.Content>
              <Item.Title>
                <Text overflow="truncate">{song.title}</Text>
                <Text overflow="truncate">-</Text>
                <Text emphasis="muted">{song.album}</Text>
              </Item.Title>
              <Item.Description>{song.artist}</Item.Description>
            </Item.Content>
            <Item.Content style={{ flex: 'none', textAlign: 'center' }}>
              <Item.Description>{song.duration}</Item.Description>
            </Item.Content>
          </Item.Root>
        </React.Fragment>
      ))}
    </Item.Group>
  ),
};

export const WithMeta: Story = {
  parameters: {
    docs: { description: { story: '`Item.Meta` sits under the title or description, one step quieter, for a time or a count.' } },
  },
  render: () => (
    <Item.Group>
      {PEOPLE.map((person, index) => (
        <React.Fragment key={person.username}>
          {index > 0 && <Item.Separator />}
          <Item.Root>
            <Avatar.Root>
              <Avatar.Image src={person.avatar} alt="" />
              <Avatar.Fallback>{person.username.charAt(0)}</Avatar.Fallback>
            </Avatar.Root>
            <Item.Content>
              <Item.Title>{person.username}</Item.Title>
              <Item.Meta>Last seen 2 days ago</Item.Meta>
            </Item.Content>
          </Item.Root>
        </React.Fragment>
      ))}
    </Item.Group>
  ),
};

export const Group: Story = {
  parameters: { docs: { description: { story: 'An `Item.Group` is one bordered surface: its rows have no border or gap, and an `Item.Separator` divides them. A label heads it.' } } },
  render: () => (
    <Item.Group>
      <Item.GroupLabel>People</Item.GroupLabel>
      {PEOPLE.map((person, index) => (
        <React.Fragment key={person.username}>
          <Item.Root>
            <Avatar.Root>
              <Avatar.Image src={person.avatar} alt={person.username} />
              <Avatar.Fallback>{person.username.charAt(0)}</Avatar.Fallback>
            </Avatar.Root>
            <Item.Content>
              <Item.Title>{person.username}</Item.Title>
              <Item.Description>{person.email}</Item.Description>
            </Item.Content>
            <Item.Actions>
              <Button variant="subtle" size="sm" shape="icon" aria-label={`Invite ${person.username}`}>
                <Icon name="plus" />
              </Button>
            </Item.Actions>
          </Item.Root>
          {index < PEOPLE.length - 1 && <Item.Separator />}
        </React.Fragment>
      ))}
    </Item.Group>
  ),
};

export const Footer: Story = {
  parameters: {
    docs: { description: { story: '`Item.Footer` is a full-width row under the content, such as a status and the time it changed.' } },
  },
  render: () => (
    <Stack gap="xl">
      {PEOPLE.map((person) => (
        <Item.Root key={person.username}>
          <Avatar.Root>
            <Avatar.Image src={person.avatar} alt="" />
            <Avatar.Fallback>{person.username.charAt(0)}</Avatar.Fallback>
          </Avatar.Root>
          <Item.Content>
            <Item.Title>{person.username}</Item.Title>
            <Item.Description>{person.email}</Item.Description>
          </Item.Content>
          <Item.Footer>
            <Item.Meta>Invited 2 days ago</Item.Meta>
            <Button variant="outline" size="sm">Resend</Button>
          </Item.Footer>
        </Item.Root>
      ))}
    </Stack>
  ),
};

export const AsLink: Story = {
  parameters: { docs: { description: { story: '`render` turns the row into a link, internal or external.' } } },
  render: () => (
    <Stack gap="xl">
      <Item.Root render={<a href="#item-docs" />}>
        <Item.Content>
          <Item.Title>Visit our documentation</Item.Title>
          <Item.Description>Learn how to get started with our components.</Item.Description>
        </Item.Content>
        <Item.Actions>
          <Icon name="chevron-right" />
        </Item.Actions>
      </Item.Root>
      <Item.Root render={<a href="#item-external" target="_blank" rel="noopener noreferrer" />}>
        <Item.Content>
          <Item.Title>External resource</Item.Title>
          <Item.Description>Opens in a new tab with security attributes.</Item.Description>
        </Item.Content>
        <Item.Actions>
          <Icon name="external-link" />
        </Item.Actions>
      </Item.Root>
    </Stack>
  ),
};

function TriggerRows(): React.JSX.Element {
  const [lastAction, setLastAction] = React.useState('None yet');
  return (
    <Stack gap="xl">
      <Item.Group>
        {PEOPLE.map((person, index) => (
          <React.Fragment key={person.username}>
            {index > 0 && <Item.Separator />}
            <Item.Root>
              <Avatar.Root>
                <Avatar.Image src={person.avatar} alt="" />
                <Avatar.Fallback>{person.username.charAt(0)}</Avatar.Fallback>
              </Avatar.Root>
              <Item.Content>
                <Item.Title>
                  <Item.Trigger onClick={() => setLastAction(`Opened ${person.username}`)}>
                    {person.username}
                  </Item.Trigger>
                </Item.Title>
                <Item.Description>{person.email}</Item.Description>
              </Item.Content>
              <Item.Actions>
                <Button
                  variant="subtle"
                  size="sm"
                  shape="icon"
                  aria-label={`Copy ${person.username}`}
                  onClick={() => setLastAction(`Copied ${person.username}`)}
                >
                  <Icon name="copy" />
                </Button>
              </Item.Actions>
            </Item.Root>
          </React.Fragment>
        ))}
      </Item.Group>
      <Item.Description>Last action: {lastAction}</Item.Description>
    </Stack>
  );
}

export const WithTrigger: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`Item.Trigger` is the row\'s primary action. It covers the row, so a click anywhere opens it; '
          + 'the controls in the actions sit above the cover and act on their own. '
          + 'The play check runs only under Vitest: it finds each control under its own center.',
      },
    },
  },
  render: () => <TriggerRows />,
  play: async ({ canvas, canvasElement }) => {
    if (await browserPointer() === undefined) return;
    const controls = canvas.getAllByRole('button', { name: /^Copy / });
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
      <Item.Root>
        <Item.Media>
          <Icon name="shield-check" />
        </Item.Media>
        <Item.Content>
          <Item.Title>
            <Text overflow="truncate">Regular title</Text>
            <Badge variant="info">Beta</Badge>
          </Item.Title>
          <Item.Meta>A short title beside its badge.</Item.Meta>
        </Item.Content>
      </Item.Root>
      <Item.Root>
        <Item.Content>
          <Item.Title>
            <Text overflow="truncate">A very long item title that does not fit in the row and has to be truncated to keep the badges visible</Text>
            <Badge variant="primary">Beta</Badge>
          </Item.Title>
          <Item.Description>A long title shrinks; the badge stays whole.</Item.Description>
        </Item.Content>
      </Item.Root>
    </Stack>
  ),
};

export const WithBanner: Story = {
  parameters: {
    docs: { description: { story: 'A `Banner` inside `Item.Content`, under the title and description, fills the width of the column.' } },
  },
  render: () => (
    <Item.Root align='start'>
      <Icon name="shield-check" />
      <Item.Content gap="md">
        <Stack>
          <Item.Title>Two-factor authentication</Item.Title>
          <Item.Description>Protect your account with a second step when you sign in.</Item.Description>
        </Stack>
        <Banner.Root variant="warning" size="sm" bordered={false}>
          <Banner.Content>
            <Banner.Title>Recovery codes missing</Banner.Title>
            <Banner.Description>Download your recovery codes before you turn this on.</Banner.Description>
          </Banner.Content>
          <Banner.Action>
            <Button size="sm">Enable</Button>
          </Banner.Action>
        </Banner.Root>
      </Item.Content>
    </Item.Root>
  ),
};

export const WithForm: Story = {
  parameters: {
    docs: { description: { story: 'A form inside `Item.Content`: fields under the title, with the submit button in the actions.' } },
  },
  render: () => (
    <Item.Root align='start'>
      <Item.Media variant="secondary">
        <Icon name="user" />
      </Item.Media>
      <Item.Content gap="md">
        <Stack>
          <Item.Title>Billing contact</Item.Title>
          <Item.Description>We send receipts and renewal notices to this person.</Item.Description>
        </Stack>
        <Box render={<form id="item-billing-form" onSubmit={(event) => event.preventDefault()} />}>
          <Field.Group>
            <Field.Root>
              <Field.Label htmlFor="item-billing-name">Name</Field.Label>
              <Input id="item-billing-name" placeholder="Evil Rabbit" />
            </Field.Root>
            <Field.Root>
              <Field.Label htmlFor="item-billing-email">Email</Field.Label>
              <Input id="item-billing-email" type="email" placeholder="evilrabbit@vercel.com" />
              <Field.Description>Receipts go to this address.</Field.Description>
            </Field.Root>
            <Stack orientation="horizontal" align='end'>
              <Button type="reset" form="item-billing-form" variant="outline" >Reset</Button>
              <Button type="submit" form="item-billing-form">Save</Button>
            </Stack>
          </Field.Group>
        </Box>
      </Item.Content>
    </Item.Root>
  ),
};
