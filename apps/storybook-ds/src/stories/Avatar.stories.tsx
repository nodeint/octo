import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from '@workspace/ds/avatar';
import { Box } from '@workspace/ds/box';
import { Stack } from '@workspace/ds/stack';

import { PlusIcon } from '../support/icons';
import { Captioned, Matrix } from '../support/matrix';
import { SEMANTIC_TONES, SWATCH_TONES } from '../support/tones';

const SIZES = ['sm', 'md', 'lg'] as const satisfies readonly Avatar.Size[];

const TONES = [...SEMANTIC_TONES, ...SWATCH_TONES];

const EMPHASES = [
  'control-solid', 'control-soft', 'control-ghost', 'control-subtle', 'surface', 'surface-card', 'surface-popover', 'surface-modal', 'surface-secondary',
] as const satisfies readonly NonNullable<Avatar.Fallback.Props['emphasis']>[];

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
    <Avatar.Root>
      <Avatar.Image src={person.src} alt={person.alt} />
      <Avatar.Fallback>{person.fallback}</Avatar.Fallback>
    </Avatar.Root>
  );
}

const meta = {
  title: 'Components/Avatar',
  component: Avatar.Root,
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
          + 'Add `Avatar.Badge` for a status dot and wrap several in `Avatar.Group` to stack them. '
          + 'Use `Media` for a square or ratio-shaped mark.',
      },
    },
  },
} satisfies Meta<typeof Avatar.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { size: 'md' },
  parameters: { docs: { description: { story: 'An avatar with an image and a fallback. Use the controls to change its size.' } } },
  render: (args) => (
    <Avatar.Root {...args}>
      <Avatar.Image src={PEOPLE[0].src} alt={PEOPLE[0].alt} />
      <Avatar.Fallback>{PEOPLE[0].fallback}</Avatar.Fallback>
    </Avatar.Root>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'Every size, smallest first.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="xl" align="end">
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Avatar.Root size={size}>
            <Avatar.Image src={PEOPLE[0].src} alt={PEOPLE[0].alt} />
            <Avatar.Fallback>CN</Avatar.Fallback>
          </Avatar.Root>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Tones: Story = {
  parameters: { docs: { description: { story: '`tone` colors the fallback, painted `control-soft` unless `emphasis` says otherwise.' } } },
  render: () => (
    <Matrix rows={TONES} columns={['fallback']} parts={4}>
      {(tone) => (
        <Avatar.Root>
          <Avatar.Fallback tone={tone}>CN</Avatar.Fallback>
        </Avatar.Root>
      )}
    </Matrix>
  ),
};

export const Emphases: Story = {
  parameters: { docs: { description: { story: '`emphasis` sets how the fallback paints in its `tone`.' } } },
  render: () => (
    <Matrix rows={EMPHASES} columns={['blue']}>
      {(emphasis, tone) => (
        <Avatar.Root>
          <Avatar.Fallback tone={tone} emphasis={emphasis}>CN</Avatar.Fallback>
        </Avatar.Root>
      )}
    </Matrix>
  ),
};

export const Fallback: Story = {
  parameters: { docs: { description: { story: 'An image that has no source shows the fallback text instead, at every size.' } } },
  render: () => (
    <Stack orientation="horizontal" gap="xl" align="end">
      {SIZES.map((size) => (
        <Captioned key={size} caption={size}>
          <Avatar.Root size={size}>
            <Avatar.Image src="" alt="" />
            <Avatar.Fallback>CN</Avatar.Fallback>
          </Avatar.Root>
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
          <Avatar.Root size={size}>
            <Avatar.Image src={PEOPLE[2].src} alt={PEOPLE[2].alt} />
            <Avatar.Fallback>ER</Avatar.Fallback>
            <Avatar.Badge style={ONLINE} />
          </Avatar.Root>
        </Captioned>
      ))}
      {SIZES.map((size) => (
        <Captioned key={`icon-${size}`} caption={`icon ${size}`}>
          <Avatar.Root size={size}>
            <Avatar.Image src={PEOPLE[1].src} alt={PEOPLE[1].alt} />
            <Avatar.Fallback>PP</Avatar.Fallback>
            <Avatar.Badge>
              <PlusIcon />
            </Avatar.Badge>
          </Avatar.Root>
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
        <Avatar.Group>
          {PEOPLE.map((person) => <Person key={person.alt} person={person} />)}
        </Avatar.Group>
      </Captioned>
      <Captioned caption="count">
        <Avatar.Group>
          {PEOPLE.map((person) => <Person key={person.alt} person={person} />)}
          <Avatar.GroupCount>+3</Avatar.GroupCount>
        </Avatar.Group>
      </Captioned>
      <Captioned caption="icon">
        <Avatar.Group>
          {PEOPLE.map((person) => <Person key={person.alt} person={person} />)}
          <Avatar.GroupCount>
            <PlusIcon />
          </Avatar.GroupCount>
        </Avatar.Group>
      </Captioned>
    </Stack>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left container the group overlaps toward the start edge.' } } },
  render: () => (
    <Box dir="rtl">
      <Stack orientation="horizontal" gap="2xl">
        <Person person={PEOPLE[0]} />
        <Avatar.Root>
          <Avatar.Image src={PEOPLE[2].src} alt={PEOPLE[2].alt} />
          <Avatar.Fallback>ER</Avatar.Fallback>
          <Avatar.Badge style={ONLINE} />
        </Avatar.Root>
        <Avatar.Group>
          {PEOPLE.map((person) => <Person key={person.alt} person={person} />)}
          <Avatar.GroupCount>+3</Avatar.GroupCount>
        </Avatar.Group>
      </Stack>
    </Box>
  ),
};
