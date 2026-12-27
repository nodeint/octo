import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from '@workspace/ds/avatar';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Empty } from '@workspace/ds/empty';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { InputGroup } from '@workspace/ds/input-group';
import { Kbd } from '@workspace/ds/kbd';
import { LinkButton } from '@workspace/ds/link-button';

import { Captioned } from '../support/matrix';

function portrait(letter: string, color: string): string {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">'
    + `<rect width="96" height="96" fill="${color}"/>`
    + `<text x="48" y="62" font-size="44" font-family="sans-serif" text-anchor="middle" fill="#fff">${letter}</text></svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const meta = {
  title: 'Components/Empty',
  component: Empty.Root,
  tags: ['autodocs'],
  argTypes: {
    bordered: { control: 'boolean', description: 'Draws the dashed frame. Turn it off inside a container that already has a border.' },
    borderType: { control: 'inline-radio', options: ['dashed', 'solid', 'dotted'], description: 'The frame style.' },
    radius: { control: 'inline-radio', options: ['0', 'xs', 'sm', 'md', 'lg'], description: 'The frame corner radius.' },
    className: { table: { disable: true } },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component:
          'A placeholder for a region that has nothing to show yet. '
          + 'Compose `Empty.Media`, `Empty.Header` (with `Empty.Title` and `Empty.Description`) and `Empty.Content` for the next action. '
          + 'Use `Banner` to report a state of the page rather than an absence of content.',
      },
    },
  },
} satisfies Meta<typeof Empty.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { bordered: true, borderType: 'dashed', radius: 'lg' },
  parameters: { docs: { description: { story: 'An empty state with media, a header, actions and a link. Use the controls to change its frame.' } } },
  render: (args) => (
    <Empty.Root {...args}>
      <Empty.Media size="md">
        <Icon name="folder" />
      </Empty.Media>
      <Empty.Header>
        <Empty.Title>No Projects Yet</Empty.Title>
        <Empty.Description>
          You haven&apos;t created any projects yet. Get started by creating your first project.
        </Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <Box style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
          <Button>Create Project</Button>
          <Button variant="outline">Import Project</Button>
        </Box>
      </Empty.Content>
      <LinkButton href="#learn-more">
        Learn More <Icon name="external-link" />
      </LinkButton>
    </Empty.Root>
  ),
};

export const Frames: Story = {
  parameters: { docs: { description: { story: 'The default dashed frame, and `bordered={false}` for use inside a bordered container.' } } },
  render: () => (
    <Empty.Root bordered={false}>
      <Empty.Media size="md">
        <Icon name="cloud" />
      </Empty.Media>
      <Empty.Header>
        <Empty.Title>Cloud Storage Empty</Empty.Title>
        <Empty.Description>Upload files to your cloud storage to access them anywhere.</Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <Button variant="outline" size="sm">Upload Files</Button>
      </Empty.Content>
    </Empty.Root>
  ),
};

export const MediaSizes: Story = {
  parameters: { docs: { description: { story: 'A bare `Media` leaves the glyph unframed; `size="md"` frames it in a tile.' } } },
  render: () => (
    <Box style={{ display: 'grid', gap: '1.5rem' }}>
      <Captioned caption="Media, bare">
        <Empty.Root>
          <Empty.Media>
            <Icon name="inbox" />
          </Empty.Media>
          <Empty.Header>
            <Empty.Title>Default media</Empty.Title>
            <Empty.Description>The media stays bare.</Empty.Description>
          </Empty.Header>
        </Empty.Root>
      </Captioned>
      <Captioned caption="Media size: lg">
        <Empty.Root>
          <Empty.Media size="lg">
            <Icon name="inbox" />
          </Empty.Media>
          <Empty.Header>
            <Empty.Title>Icon media</Empty.Title>
            <Empty.Description>The media frames the glyph in a tile.</Empty.Description>
          </Empty.Header>
        </Empty.Root>
      </Captioned>
    </Box>
  ),
};

export const AvatarMedia: Story = {
  parameters: { docs: { description: { story: 'An `Avatar` as the media, with one action.' } } },
  render: () => (
    <Empty.Root>
      <Empty.Media>
        <Avatar.Root size="lg">
          <Avatar.Image src={portrait('L', '#6366f1')} alt="" />
          <Avatar.Fallback>LR</Avatar.Fallback>
        </Avatar.Root>
      </Empty.Media>
      <Empty.Header>
        <Empty.Title>User Offline</Empty.Title>
        <Empty.Description>
          This user is currently offline. You can leave a message to notify them or try again later.
        </Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <Button size="sm">Leave Message</Button>
      </Empty.Content>
    </Empty.Root>
  ),
};

export const AvatarGroupMedia: Story = {
  parameters: { docs: { description: { story: 'An `Avatar.Group` as the media, with an invite action.' } } },
  render: () => (
    <Empty.Root>
      <Avatar.Group>
        <Avatar.Root size="lg">
          <Avatar.Image src={portrait('S', '#6366f1')} alt="" />
          <Avatar.Fallback>CN</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root size="lg">
          <Avatar.Image src={portrait('M', '#f97316')} alt="" />
          <Avatar.Fallback>LR</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root size="lg">
          <Avatar.Image src={portrait('E', '#10b981')} alt="" />
          <Avatar.Fallback>ER</Avatar.Fallback>
        </Avatar.Root>
      </Avatar.Group>
      <Empty.Header>
        <Empty.Title>No Team Members</Empty.Title>
        <Empty.Description>Invite your team to collaborate on this project.</Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <Button size="sm">
          <Icon name="plus" />
          Invite Members
        </Button>
      </Empty.Content>
    </Empty.Root>
  ),
};

export const InInputGroup: Story = {
  parameters: { docs: { description: { story: '`Empty.Content` holds an `InputGroup` with a search hint, followed by a second description.' } } },
  render: () => (
    <Empty.Root>
      <Empty.Header>
        <Empty.Title>404 - Not Found</Empty.Title>
        <Empty.Description>
          The page you&apos;re looking for doesn&apos;t exist. Try searching for what you need below.
        </Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <InputGroup.Root>
          <InputGroup.Addon>
            <Icon name="search" />
          </InputGroup.Addon>
          <Input aria-label="Search pages" placeholder="Try searching for pages..." />
          <InputGroup.Addon align="inline-end">
            <Kbd.Root>/</Kbd.Root>
          </InputGroup.Addon>
        </InputGroup.Root>
        <Empty.Description>
          Need help? <LinkButton href="#support">Contact support</LinkButton>
        </Empty.Description>
      </Empty.Content>
    </Empty.Root>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left page the content stays centered and reads from the right.' } } },
  render: () => (
    <Empty.Root dir="rtl">
      <Empty.Media size="md">
        <Icon name="folder" />
      </Empty.Media>
      <Empty.Header>
        <Empty.Title>لا توجد مشاريع بعد</Empty.Title>
        <Empty.Description>لم تقم بإنشاء أي مشاريع بعد. ابدأ بإنشاء مشروعك الأول.</Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <Box style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
          <Button>إنشاء مشروع</Button>
          <Button variant="outline">استيراد مشروع</Button>
        </Box>
      </Empty.Content>
    </Empty.Root>
  ),
};
