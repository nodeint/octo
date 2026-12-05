import type { Meta, StoryObj } from '@storybook/react-vite';
import type { AvatarSize } from '@workspace/ds/avatar';
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@workspace/ds/avatar';
import { Stack } from '@workspace/ds/stack';

import { PlusIcon } from '../support/icons';
import { Captioned } from '../support/matrix';

const SIZES = ['sm', 'md', 'lg'] as const satisfies readonly AvatarSize[];

function portrait(letter: string, color: string): string {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">'
    + `<rect width="96" height="96" fill="${color}"/>`
    + `<text x="48" y="62" font-size="44" font-family="sans-serif" text-anchor="middle" fill="#fff">${letter}</text></svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const PEOPLE = [
  { alt: '@shadcn', fallback: 'CN', src: portrait('S', '#6366f1') },
  { alt: '@maxleiter', fallback: 'LR', src: portrait('M', '#f97316') },
  { alt: '@evilrabbit', fallback: 'ER', src: portrait('E', '#10b981') },
] as const;

const ONLINE = { backgroundColor: 'var(--success-strong, #16a34a)' } as const;

function Person({ person }: { person: (typeof PEOPLE)[number] }): React.JSX.Element {
  return (
    <Avatar>
      <AvatarImage src={person.src} alt={person.alt} />
      <AvatarFallback>{person.fallback}</AvatarFallback>
    </Avatar>
  );
}

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'inline-radio',
      options: SIZES,
      description: 'The control height the avatar follows: `sm`, `md` (default) or `lg`.',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A round picture of a person or entity, with initials as a fallback while the image is missing or loading. '
          + 'Add `AvatarBadge` for a status dot and wrap several in `AvatarGroup` to stack them. '
          + 'Use `Media` for a square or ratio-shaped mark.',
      },
    },
  },
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { size: 'md' },
  parameters: { docs: { description: { story: 'An avatar with an image and a fallback. Use the controls to change its size.' } } },
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src={PEOPLE[0].src} alt={PEOPLE[0].alt} />
      <AvatarFallback>{PEOPLE[0].fallback}</AvatarFallback>
    </Avatar>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="xl" align="end">
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Avatar size={size}>
            <AvatarImage src={PEOPLE[0].src} alt={PEOPLE[0].alt} />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Fallback: Story = {
  parameters: { docs: { description: { story: 'An image that has no source shows the fallback text instead, at every size.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="xl" align="end">
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Avatar size={size}>
            <AvatarImage src="" alt="" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Badges: Story = {
  parameters: { docs: { description: { story: 'A status dot, and a badge with an icon, which is hidden at `sm`.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="xl" align="end">
      {SIZES.map((size) => (
        <Captioned key={`dot-${size}`} caption={`dot ${size}`}>
          <Avatar size={size}>
            <AvatarImage src={PEOPLE[2].src} alt={PEOPLE[2].alt} />
            <AvatarFallback>ER</AvatarFallback>
            <AvatarBadge style={ONLINE} />
          </Avatar>
        </Captioned>
      ))}
      {SIZES.map((size) => (
        <Captioned key={`icon-${size}`} caption={`icon ${size}`}>
          <Avatar size={size}>
            <AvatarImage src={PEOPLE[1].src} alt={PEOPLE[1].alt} />
            <AvatarFallback>PP</AvatarFallback>
            <AvatarBadge>
              <PlusIcon />
            </AvatarBadge>
          </Avatar>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Groups: Story = {
  parameters: { docs: { description: { story: 'Avatars stacked in a group: plain, with a count, and with an icon in the count.' } } },
  render: () => (
    <Stack gap="xl">
      <Captioned caption="plain">
        <AvatarGroup>
          {PEOPLE.map((person) => <Person key={person.alt} person={person} />)}
        </AvatarGroup>
      </Captioned>
      <Captioned caption="count">
        <AvatarGroup>
          {PEOPLE.map((person) => <Person key={person.alt} person={person} />)}
          <AvatarGroupCount>+3</AvatarGroupCount>
        </AvatarGroup>
      </Captioned>
      <Captioned caption="icon">
        <AvatarGroup>
          {PEOPLE.map((person) => <Person key={person.alt} person={person} />)}
          <AvatarGroupCount>
            <PlusIcon />
          </AvatarGroupCount>
        </AvatarGroup>
      </Captioned>
    </Stack>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left container the group overlaps toward the start edge.' } } },
  render: () => (
    <div dir="rtl">
      <Stack orientation="horizontal" gap="2xl">
        <Person person={PEOPLE[0]} />
        <Avatar>
          <AvatarImage src={PEOPLE[2].src} alt={PEOPLE[2].alt} />
          <AvatarFallback>ER</AvatarFallback>
          <AvatarBadge style={ONLINE} />
        </Avatar>
        <AvatarGroup>
          {PEOPLE.map((person) => <Person key={person.alt} person={person} />)}
          <AvatarGroupCount>+3</AvatarGroupCount>
        </AvatarGroup>
      </Stack>
    </div>
  ),
};
