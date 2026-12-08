import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from '@workspace/ds/avatar';
import { Badge } from '@workspace/ds/badge';
import { Button } from '@workspace/ds/button';
import { Checkbox } from '@workspace/ds/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuPopup,
  DropdownMenuTrigger,
} from '@workspace/ds/dropdown-menu';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemGroupLabel,
  ItemMeta,
  ItemSeparator,
  ItemTitle,
  ItemTrigger,
} from '@workspace/ds/item';
import { Media } from '@workspace/ds/media';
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

/** An icon, a title and a description: the row the axis stories repeat. */
function InboxContent({ title, description }: { title: string; description: string }): React.JSX.Element {
  return (
    <>
      <Media variant="plain">
        <Icon name="inbox" />
      </Media>
      <ItemContent>
        <ItemTitle>{title}</ItemTitle>
        <ItemDescription>{description}</ItemDescription>
      </ItemContent>
    </>
  );
}

const meta = {
  title: 'Components/Item',
  component: Item,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS, description: 'The paint of the row.' },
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
    variant: 'outline',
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

export const Variants: Story = {
  parameters: { docs: { description: { story: 'Every variant: an outline (the default) and a secondary fill.' } } },
  render: () => (
    <Stack gap="xl">
      {VARIANTS.map((variant) => (
        <Item key={variant} variant={variant}>
          <InboxContent title={`${variant} variant`} description="The paint of the row." />
        </Item>
      ))}
    </Stack>
  ),
};

export const WithIcon: Story = {
  parameters: { docs: { description: { story: 'A plain icon as media, with an action on the right.' } } },
  render: () => (
    <Item variant="outline">
      <Media variant="plain">
        <Icon name="shield-check" />
      </Media>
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
      <Item variant="outline">
        <Media>
          <Avatar size="lg">
            <AvatarImage src={evilrabbitAvatar} alt="Evil Rabbit" />
            <AvatarFallback>ER</AvatarFallback>
          </Avatar>
        </Media>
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
      <Item variant="outline">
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
        <Item key={person.username} render={<label />} role="listitem">
          <Checkbox name={person.username} defaultChecked={index === 0} aria-label={person.username} />
          <ItemContent>
            <ItemTitle>{person.username}</ItemTitle>
            <ItemDescription>{person.email}</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  ),
};

export const WithImage: Story = {
  parameters: { docs: { description: { story: 'An image as media, with a second content column for the duration.' } } },
  render: () => (
    <ItemGroup>
      {MUSIC.map((song) => (
        <Item key={song.title} variant="outline" render={<a href="#item-song" />} role="listitem">
          <Media kind="image">
            <img src={song.cover} alt={song.title} width={32} height={32} />
          </Media>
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
      {PEOPLE.map((person) => (
        <Item key={person.username}>
          <Media>
            <Avatar>
              <AvatarImage src={person.avatar} alt="" />
              <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
            </Avatar>
          </Media>
          <ItemContent>
            <ItemTitle>{person.username}</ItemTitle>
            <ItemMeta>Last seen 2 days ago</ItemMeta>
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  ),
};

export const Group: Story = {
  parameters: { docs: { description: { story: 'An `ItemGroup` with a label and separators between its rows.' } } },
  render: () => (
    <ItemGroup>
      <ItemGroupLabel>People</ItemGroupLabel>
      {PEOPLE.map((person, index) => (
        <React.Fragment key={person.username}>
          <Item>
            <Media>
              <Avatar>
                <AvatarImage src={person.avatar} alt={person.username} />
                <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
              </Avatar>
            </Media>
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
        <Item key={person.username} variant="outline">
          <Media>
            <Avatar>
              <AvatarImage src={person.avatar} alt="" />
              <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
            </Avatar>
          </Media>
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
      <Item variant="outline" render={<a href="#item-external" target="_blank" rel="noopener noreferrer" />}>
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
        {PEOPLE.map((person) => (
          <Item key={person.username} variant="outline">
            <Media>
              <Avatar>
                <AvatarImage src={person.avatar} alt="" />
                <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
              </Avatar>
            </Media>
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
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>
            Regular title
            <Badge variant="info">Beta</Badge>
          </ItemTitle>
          <ItemDescription>A short title beside its badge.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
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

export const DropdownItemLayout: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'An `Item` can be the content of a menu row. The item drops its own padding and border, since the menu row already pads it.',
      },
    },
  },
  render: () => (
    <Flex justify="center">
      <DropdownMenu>
        <DropdownMenuTrigger variant="outline">
          Select
          <Icon name="chevron-down" />
        </DropdownMenuTrigger>
        <DropdownMenuPopup align="center">
          <DropdownMenuContent>
            <DropdownMenuGroup>
              {PEOPLE.map((person) => (
                <DropdownMenuItem key={person.username}>
                  <Item bordered={false} px="0" py="0">
                    <Media>
                      <Avatar size="sm">
                        <AvatarImage src={person.avatar} alt="" />
                        <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
                      </Avatar>
                    </Media>
                    <ItemContent>
                      <ItemTitle>{person.username}</ItemTitle>
                      <ItemDescription>{person.email}</ItemDescription>
                    </ItemContent>
                  </Item>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenuPopup>
      </DropdownMenu>
    </Flex>
  ),
};
