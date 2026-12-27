import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Card } from '@workspace/ds/card';
import { Header } from '@workspace/ds/header';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { Framed } from '../support/matrix';

const meta = {
  title: 'Components/Header',
  component: Header.Root,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      description: 'The type set of the title and description. Default `md`.',
    },
  },
  parameters: {
    storyWidth: 'lg',
    docs: {
      description: {
        component:
          'A title and description with optional media and actions, for the top of a card, panel or section. '
          + 'Use Card or Panel when you also need a body and a footer.',
      },
    },
  },
} satisfies Meta<typeof Header.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

const LONG_TEXT =
  'A long description that keeps going so it runs past several lines and shows how the header clamps its text at '
  + 'the line count of its own size, however deeply it is nested inside other headers on the page.';

const SIZES = ['sm', 'md', 'lg'] as const;
const GAPS = ['default gap', 'no gap'] as const;
const ACTIONS = ['with actions', 'without actions'] as const;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A header with media, a title, a description and an action, with a control for its size.' } } },
  render: (args) => (
    <Header.Root {...args}>
      <Header.Media size="lg">A</Header.Media>
      <Header.Content>
        <Header.Title>Title</Header.Title>
        <Header.Description>Description</Header.Description>
      </Header.Content>
      <Header.Action><Button>Edit</Button></Header.Action>
    </Header.Root>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'The two type sets, `md` and `sm`, with the same content.' } } },
  render: () => (
    <Stack gap="xl">
      {SIZES.map((size) => (
        <Framed key={size} caption={`size="${size}"`}>
          <Header.Root size={size} style={{ width: '100%' }}>
            <Header.Content>
              <Header.Title>Scheduled reports</Header.Title>
              <Header.Description>Weekly snapshots. No more manual exports.</Header.Description>
            </Header.Content>
          </Header.Root>
        </Framed>
      ))}
    </Stack>
  ),
};

export const Slots: Story = {
  parameters: { docs: { description: { story: 'Each slot filled and left out: content only, a title or a description alone, an action or media with the content slot empty, and media beside content.' } } },
  render: () => (
    <Stack gap="xl">
      <Framed caption="title and description, content only">
        <Header.Root style={{ width: '100%' }}>
          <Header.Content>
            <Header.Title>Title</Header.Title>
            <Header.Description>Description</Header.Description>
          </Header.Content>
        </Header.Root>
      </Framed>
      <Framed caption="title only, no description">
        <Header.Root style={{ width: '100%' }}>
          <Header.Content>
            <Header.Title>Title</Header.Title>
          </Header.Content>
        </Header.Root>
      </Framed>
      <Framed caption="description only, no title">
        <Header.Root style={{ width: '100%' }}>
          <Header.Content>
            <Header.Description>Description</Header.Description>
          </Header.Content>
        </Header.Root>
      </Framed>
      <Framed caption="content and action">
        <Header.Root style={{ width: '100%' }}>
          <Header.Content>
            <Header.Title>Title</Header.Title>
            <Header.Description>Description</Header.Description>
          </Header.Content>
          <Header.Action><Button>Edit</Button></Header.Action>
        </Header.Root>
      </Framed>
      <Framed caption="action only, content slot empty">
        <Header.Root style={{ width: '100%' }}>
          <Header.Action><Button>Edit</Button></Header.Action>
        </Header.Root>
      </Framed>
      <Framed caption="media only, content slot empty">
        <Header.Root style={{ width: '100%' }}>
          <Header.Media size="lg">A</Header.Media>
        </Header.Root>
      </Framed>
      <Framed caption="media and content">
        <Header.Root style={{ width: '100%' }}>
          <Header.Media size="lg">A</Header.Media>
          <Header.Content>
            <Header.Title>Title</Header.Title>
            <Header.Description>Description</Header.Description>
          </Header.Content>
        </Header.Root>
      </Framed>
    </Stack>
  ),
};

export const MediaPlacements: Story = {
  parameters: {
    docs: { description: { story: '`Header.Media` sits beside the content with the default `placement`, or on its own line above it with `placement="top"`.' } },
  },
  render: () => (
    <Stack gap="xl">
      {(['start', 'top'] as const).map((placement) => (
        <Framed key={placement} caption={`placement="${placement}"`}>
          <Header.Root style={{ width: '100%' }}>
            <Header.Media size="lg" placement={placement}>A</Header.Media>
            <Header.Content>
              <Header.Title>Title</Header.Title>
              <Header.Description>Description</Header.Description>
            </Header.Content>
            <Header.Action><Button>Edit</Button></Header.Action>
          </Header.Root>
        </Framed>
      ))}
    </Stack>
  ),
};
export const FillMedia: Story = {
  parameters: {
    storyWidth: 'lg',
    docs: { description: { story: 'Fill media spans the header width above the title, with and without actions and with the default or no gap.' } },
  },
  render: () => (
    <Box style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 14rem)', gap: '1.5rem' }}>
      {GAPS.flatMap((gap) => ACTIONS.map((actions) => (
        <Framed key={`${gap}-${actions}`} caption={`${gap}, ${actions}`}>
          <Header.Root gap={gap === 'no gap' ? '0' : undefined} style={{ width: '100%' }}>
            <Header.Media size="fill">A</Header.Media>
            <Header.Content>
              <Header.Title>Title</Header.Title>
              <Header.Description>Description</Header.Description>
            </Header.Content>
            {actions === 'with actions' ? <Header.Action><Button>Edit</Button></Header.Action> : null}
          </Header.Root>
        </Framed>
      )))}
    </Box>
  ),
};
export const GapOverride: Story = {
  parameters: { docs: { description: { story: 'Set `gap` on the header to replace the gap between its parts.' } } },
  render: (args) => (
    <Header.Root {...args} gap="2xl">
      <Header.Media size="lg">A</Header.Media>
      <Header.Content>
        <Header.Title>Title</Header.Title>
        <Header.Description>Description</Header.Description>
      </Header.Content>
      <Header.Action><Button>Edit</Button></Header.Action>
    </Header.Root>
  ),
};

export const TextOutsideHeader: Story = {
  parameters: { docs: { description: { story: 'The title and description keep their type set outside a header.' } } },
  render: () => (
    <Box>
      <Header.Title>Title outside a header</Header.Title>
      <Header.Description>{LONG_TEXT}</Header.Description>
    </Box>
  ),
};

export const NestedSizes: Story = {
  parameters: { docs: { description: { story: 'A header inside another header sets its own type set and line clamp.' } } },
  render: () => (
    <Header.Root size="sm">
      <Header.Content>
        <Header.Title>Outer small header</Header.Title>
        <Header.Description>{LONG_TEXT} {LONG_TEXT}</Header.Description>
        <Header.Root size="md">
          <Header.Content>
            <Header.Title>Inner medium header</Header.Title>
            <Header.Description>{LONG_TEXT}</Header.Description>
          </Header.Content>
        </Header.Root>
      </Header.Content>
    </Header.Root>
  ),
};

export const NestedInSmallCard: Story = {
  parameters: { docs: { description: { story: 'A standalone header keeps the medium type inside a small card header.' } } },
  render: () => (
    <Card.Root size="sm">
      <Card.Header>
        <Card.HeaderContent>
          <Header.Root>
            <Header.Content>
              <Header.Title>Standalone header</Header.Title>
              <Header.Description>{LONG_TEXT}</Header.Description>
            </Header.Content>
          </Header.Root>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content>
        <Text render={<p />}>The header keeps the medium type inside a small card header.</Text>
      </Card.Content>
    </Card.Root>
  ),
};

export const NarrowWrapping: Story = {
  parameters: {
    storyWidth: 'sm',
    docs: { description: { story: 'In a narrow width the header wraps its actions and keeps the description visible.' } },
  },
  render: (args) => (
    <Header.Root {...args}>
      <Header.Media size="lg">A</Header.Media>
      <Header.Content>
        <Header.Title>Title</Header.Title>
        <Header.Description>Description stays visible</Header.Description>
      </Header.Content>
      <Header.Action><Button>Edit</Button><Button>More</Button></Header.Action>
    </Header.Root>
  ),
};
