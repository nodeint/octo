import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Card, CardContent, CardHeader, CardHeaderContent } from '@workspace/ds/card';
import { Header, HeaderAction, HeaderContent, HeaderDescription, HeaderMedia, HeaderTitle } from '@workspace/ds/header';
import { Stack } from '@workspace/ds/stack';
import * as React from 'react';

import { Framed } from '../support/matrix';

const meta = {
  title: 'Components/Header',
  component: Header,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      description: 'The type set of the title and description. Default `md`.',
    },
  },
  parameters: {
    storyWidth: 'md',
    docs: {
      description: {
        component:
          'A title and description with optional media and actions, for the top of a card, panel or section. '
          + 'Use Card or Panel when you also need a body and a footer.',
      },
    },
  },
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

const noGapStyle: React.CSSProperties & Record<'--header-gap', string> = { '--header-gap': '0' };
const wideGapStyle: React.CSSProperties & Record<'--header-gap', string> = { '--header-gap': '2rem' };

const LONG_TEXT =
  'A long description that keeps going so it runs past several lines and shows how the header clamps its text at '
  + 'the line count of its own size, however deeply it is nested inside other headers on the page.';

const SIZES = ['sm', 'md', 'lg'] as const;
const GAPS = ['default gap', 'no gap'] as const;
const ACTIONS = ['with actions', 'without actions'] as const;

export const Demo: Story = {
  parameters: { docs: { description: { story: 'A header with media, a title, a description and an action, with a control for its size.' } } },
  render: (args) => (
    <Header {...args}>
      <HeaderMedia size="lg">A</HeaderMedia>
      <HeaderContent>
        <HeaderTitle>Title</HeaderTitle>
        <HeaderDescription>Description</HeaderDescription>
      </HeaderContent>
      <HeaderAction><Button>Edit</Button></HeaderAction>
    </Header>
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'The two type sets, `md` and `sm`, with the same content.' } } },
  render: () => (
    <Stack gap="lg">
      {SIZES.map((size) => (
        <Framed key={size} caption={`size="${size}"`}>
          <Header size={size} style={{ width: '100%' }}>
            <HeaderContent>
              <HeaderTitle>Scheduled reports</HeaderTitle>
              <HeaderDescription>Weekly snapshots. No more manual exports.</HeaderDescription>
            </HeaderContent>
          </Header>
        </Framed>
      ))}
    </Stack>
  ),
};

export const Slots: Story = {
  parameters: { docs: { description: { story: 'Each slot filled and left out: content only, a title or a description alone, an action or media with the content slot empty, and media beside content.' } } },
  render: () => (
    <Stack gap="lg">
      <Framed caption="title and description, content only">
        <Header style={{ width: '100%' }}>
          <HeaderContent>
            <HeaderTitle>Title</HeaderTitle>
            <HeaderDescription>Description</HeaderDescription>
          </HeaderContent>
        </Header>
      </Framed>
      <Framed caption="title only, no description">
        <Header style={{ width: '100%' }}>
          <HeaderContent>
            <HeaderTitle>Title</HeaderTitle>
          </HeaderContent>
        </Header>
      </Framed>
      <Framed caption="description only, no title">
        <Header style={{ width: '100%' }}>
          <HeaderContent>
            <HeaderDescription>Description</HeaderDescription>
          </HeaderContent>
        </Header>
      </Framed>
      <Framed caption="content and action">
        <Header style={{ width: '100%' }}>
          <HeaderContent>
            <HeaderTitle>Title</HeaderTitle>
            <HeaderDescription>Description</HeaderDescription>
          </HeaderContent>
          <HeaderAction><Button>Edit</Button></HeaderAction>
        </Header>
      </Framed>
      <Framed caption="action only, content slot empty">
        <Header style={{ width: '100%' }}>
          <HeaderAction><Button>Edit</Button></HeaderAction>
        </Header>
      </Framed>
      <Framed caption="media only, content slot empty">
        <Header style={{ width: '100%' }}>
          <HeaderMedia size="lg">A</HeaderMedia>
        </Header>
      </Framed>
      <Framed caption="media and content">
        <Header style={{ width: '100%' }}>
          <HeaderMedia size="lg">A</HeaderMedia>
          <HeaderContent>
            <HeaderTitle>Title</HeaderTitle>
            <HeaderDescription>Description</HeaderDescription>
          </HeaderContent>
        </Header>
      </Framed>
    </Stack>
  ),
};

export const MediaPlacements: Story = {
  parameters: {
    docs: { description: { story: '`HeaderMedia` sits beside the content with the default `placement`, or on its own line above it with `placement="top"`.' } },
  },
  render: () => (
    <Stack gap="lg">
      {(['start', 'top'] as const).map((placement) => (
        <Framed key={placement} caption={`placement="${placement}"`}>
          <Header style={{ width: '100%' }}>
            <HeaderMedia size="lg" placement={placement}>A</HeaderMedia>
            <HeaderContent>
              <HeaderTitle>Title</HeaderTitle>
              <HeaderDescription>Description</HeaderDescription>
            </HeaderContent>
            <HeaderAction><Button>Edit</Button></HeaderAction>
          </Header>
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
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 14rem)', gap: '1.5rem' }}>
      {GAPS.flatMap((gap) => ACTIONS.map((actions) => (
        <Framed key={`${gap}-${actions}`} caption={`${gap}, ${actions}`}>
          <Header style={gap === 'no gap' ? { ...noGapStyle, width: '100%' } : { width: '100%' }}>
            <HeaderMedia size="fill">A</HeaderMedia>
            <HeaderContent>
              <HeaderTitle>Title</HeaderTitle>
              <HeaderDescription>Description</HeaderDescription>
            </HeaderContent>
            {actions === 'with actions' ? <HeaderAction><Button>Edit</Button></HeaderAction> : null}
          </Header>
        </Framed>
      )))}
    </div>
  ),
};
export const GapOverride: Story = {
  parameters: { docs: { description: { story: 'Set `--header-gap` on the header to replace the gap between its parts.' } } },
  render: (args) => (
    <Header {...args} style={wideGapStyle}>
      <HeaderMedia size="lg">A</HeaderMedia>
      <HeaderContent>
        <HeaderTitle>Title</HeaderTitle>
        <HeaderDescription>Description</HeaderDescription>
      </HeaderContent>
      <HeaderAction><Button>Edit</Button></HeaderAction>
    </Header>
  ),
};

export const TextOutsideHeader: Story = {
  parameters: { docs: { description: { story: 'The title and description keep their type set outside a header.' } } },
  render: () => (
    <div>
      <HeaderTitle>Title outside a header</HeaderTitle>
      <HeaderDescription>{LONG_TEXT}</HeaderDescription>
    </div>
  ),
};

export const NestedSizes: Story = {
  parameters: { docs: { description: { story: 'A header inside another header sets its own type set and line clamp.' } } },
  render: () => (
    <Header size="sm">
      <HeaderContent>
        <HeaderTitle>Outer small header</HeaderTitle>
        <HeaderDescription>{LONG_TEXT} {LONG_TEXT}</HeaderDescription>
        <Header size="md">
          <HeaderContent>
            <HeaderTitle>Inner medium header</HeaderTitle>
            <HeaderDescription>{LONG_TEXT}</HeaderDescription>
          </HeaderContent>
        </Header>
      </HeaderContent>
    </Header>
  ),
};

export const NestedInSmallCard: Story = {
  parameters: { docs: { description: { story: 'A standalone header keeps the medium type inside a small card header.' } } },
  render: () => (
    <Card size="sm">
      <CardHeader>
        <CardHeaderContent>
          <Header>
            <HeaderContent>
              <HeaderTitle>Standalone header</HeaderTitle>
              <HeaderDescription>{LONG_TEXT}</HeaderDescription>
            </HeaderContent>
          </Header>
        </CardHeaderContent>
      </CardHeader>
      <CardContent>
        <p>The header keeps the medium type inside a small card header.</p>
      </CardContent>
    </Card>
  ),
};

export const NarrowWrapping: Story = {
  parameters: {
    storyWidth: 'sm',
    docs: { description: { story: 'In a narrow width the header wraps its actions and keeps the description visible.' } },
  },
  render: (args) => (
    <Header {...args}>
      <HeaderMedia size="xl">A</HeaderMedia>
      <HeaderContent>
        <HeaderTitle>Title</HeaderTitle>
        <HeaderDescription>Description stays visible</HeaderDescription>
      </HeaderContent>
      <HeaderAction><Button>Edit</Button><Button>More</Button></HeaderAction>
    </Header>
  ),
};
