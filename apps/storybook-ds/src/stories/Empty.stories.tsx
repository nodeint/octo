import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from '@workspace/ds/avatar';
import { Button } from '@workspace/ds/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@workspace/ds/empty';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { InputGroup, InputGroupAddon } from '@workspace/ds/input-group';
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
  component: Empty,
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
          + 'Compose `EmptyMedia`, `EmptyHeader` (with `EmptyTitle` and `EmptyDescription`) and `EmptyContent` for the next action. '
          + 'Use `Banner` to report a state of the page rather than an absence of content.',
      },
    },
  },
} satisfies Meta<typeof Empty>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { bordered: true, borderType: 'dashed', radius: 'lg' },
  parameters: { docs: { description: { story: 'An empty state with media, a header, actions and a link. Use the controls to change its frame.' } } },
  render: (args) => (
    <Empty {...args}>
      <EmptyMedia size="md">
        <Icon name="folder" />
      </EmptyMedia>
      <EmptyHeader>
        <EmptyTitle>No Projects Yet</EmptyTitle>
        <EmptyDescription>
          You haven&apos;t created any projects yet. Get started by creating your first project.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
          <Button>Create Project</Button>
          <Button variant="outline">Import Project</Button>
        </div>
      </EmptyContent>
      <LinkButton href="#learn-more">
        Learn More <Icon name="external-link" />
      </LinkButton>
    </Empty>
  ),
};

export const Frames: Story = {
  parameters: { docs: { description: { story: 'The default dashed frame, and `bordered={false}` for use inside a bordered container.' } } },
  render: () => (
    <Empty bordered={false}>
      <EmptyMedia size="md">
        <Icon name="cloud" />
      </EmptyMedia>
      <EmptyHeader>
        <EmptyTitle>Cloud Storage Empty</EmptyTitle>
        <EmptyDescription>Upload files to your cloud storage to access them anywhere.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">Upload Files</Button>
      </EmptyContent>
    </Empty>
  ),
};

export const MediaSizes: Story = {
  parameters: { docs: { description: { story: 'A bare `Media` leaves the glyph unframed; `size="md"` frames it in a tile.' } } },
  render: () => (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <Captioned caption="Media, bare">
        <Empty>
          <EmptyMedia>
            <Icon name="inbox" />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>Default media</EmptyTitle>
            <EmptyDescription>The media stays bare.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </Captioned>
      <Captioned caption="Media size: lg">
        <Empty>
          <EmptyMedia size="lg">
            <Icon name="inbox" />
          </EmptyMedia>
          <EmptyHeader size="sm">
            <EmptyTitle>Icon media</EmptyTitle>
            <EmptyDescription>The media frames the glyph in a tile.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </Captioned>
    </div>
  ),
};

export const AvatarMedia: Story = {
  parameters: { docs: { description: { story: 'An `Avatar` as the media, with one action.' } } },
  render: () => (
    <Empty>
      <EmptyMedia>
        <Avatar size="lg">
          <AvatarImage src={portrait('L', '#6366f1')} alt="" />
          <AvatarFallback>LR</AvatarFallback>
        </Avatar>
      </EmptyMedia>
      <EmptyHeader>
        <EmptyTitle>User Offline</EmptyTitle>
        <EmptyDescription>
          This user is currently offline. You can leave a message to notify them or try again later.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Leave Message</Button>
      </EmptyContent>
    </Empty>
  ),
};

export const AvatarGroupMedia: Story = {
  parameters: { docs: { description: { story: 'An `AvatarGroup` as the media, with an invite action.' } } },
  render: () => (
    <Empty>
      <EmptyMedia>
        <AvatarGroup>
          <Avatar size="lg">
            <AvatarImage src={portrait('S', '#6366f1')} alt="" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarImage src={portrait('M', '#f97316')} alt="" />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarImage src={portrait('E', '#10b981')} alt="" />
            <AvatarFallback>ER</AvatarFallback>
          </Avatar>
        </AvatarGroup>
      </EmptyMedia>
      <EmptyHeader>
        <EmptyTitle>No Team Members</EmptyTitle>
        <EmptyDescription>Invite your team to collaborate on this project.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">
          <Icon name="plus" />
          Invite Members
        </Button>
      </EmptyContent>
    </Empty>
  ),
};

export const InInputGroup: Story = {
  parameters: { docs: { description: { story: '`EmptyContent` holds an `InputGroup` with a search hint, followed by a second description.' } } },
  render: () => (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>404 - Not Found</EmptyTitle>
        <EmptyDescription>
          The page you&apos;re looking for doesn&apos;t exist. Try searching for what you need below.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <InputGroup>
          <InputGroupAddon>
            <Icon name="search" />
          </InputGroupAddon>
          <Input aria-label="Search pages" placeholder="Try searching for pages..." />
          <InputGroupAddon align="inline-end">
            <Kbd>/</Kbd>
          </InputGroupAddon>
        </InputGroup>
        <EmptyDescription>
          Need help? <a href="#support">Contact support</a>
        </EmptyDescription>
      </EmptyContent>
    </Empty>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left page the content stays centered and reads from the right.' } } },
  render: () => (
    <Empty dir="rtl">
      <EmptyHeader>
        <EmptyMedia size="md">
          <Icon name="folder" />
        </EmptyMedia>
        <EmptyTitle>لا توجد مشاريع بعد</EmptyTitle>
        <EmptyDescription>لم تقم بإنشاء أي مشاريع بعد. ابدأ بإنشاء مشروعك الأول.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
          <Button>إنشاء مشروع</Button>
          <Button variant="outline">استيراد مشروع</Button>
        </div>
      </EmptyContent>
    </Empty>
  ),
};
