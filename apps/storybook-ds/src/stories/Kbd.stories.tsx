import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { InputGroup, InputGroupAddon } from '@workspace/ds/input-group';
import { Kbd, KbdGroup } from '@workspace/ds/kbd';
import { Stack } from '@workspace/ds/stack';
import { Tooltip, TooltipContent, TooltipPopup, TooltipTrigger } from '@workspace/ds/tooltip';

const meta = {
  title: 'Components/Kbd',
  component: Kbd,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text', description: 'The key label.' },
    className: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A key cap that names a key or a shortcut. Use `KbdGroup` to line several keys up. '
          + 'Place it in a `Button`, an `InputGroupAddon` or a `TooltipContent` to show the shortcut of that control.',
      },
    },
  },
} satisfies Meta<typeof Kbd>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { children: 'K' },
  parameters: { docs: { description: { story: 'A single key cap. Use the controls to change its label.' } } },
};

export const Group: Story = {
  parameters: { docs: { description: { story: '`KbdGroup` lines several keys up in one row, with plain text between them.' } } },
  render: () => (
    <Stack gap="lg" align="center">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>⇧</Kbd>
        <Kbd>⌥</Kbd>
        <Kbd>⌃</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <span>+</span>
        <Kbd>B</Kbd>
      </KbdGroup>
    </Stack>
  ),
};

export const InButton: Story = {
  parameters: { docs: { description: { story: 'A key cap inside a `Button` shows the shortcut that runs it.' } } },
  render: () => (
    <Button variant="outline">
      Accept <Kbd>⏎</Kbd>
    </Button>
  ),
};

export const InInputGroup: Story = {
  parameters: {
    storyWidth: 'md',
    docs: { description: { story: 'A key cap in an `InputGroupAddon` shows the shortcut that focuses the input.' } },
  },
  render: () => (
    <InputGroup>
      <Input placeholder="Search..." aria-label="Search" />
      <InputGroupAddon>
        <Icon name="search" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <Kbd>⌘ K</Kbd>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const InTooltip: Story = {
  parameters: {
    screenshot: 'popup',
    docs: { description: { story: 'In a `TooltipContent` the key cap takes a translucent fill so it reads on the dark popup.' } },
  },
  render: (_args, { viewMode }) => (
    <Tooltip defaultOpen={viewMode !== 'docs'}>
      <TooltipTrigger render={<Button variant="outline" />}>Print</TooltipTrigger>
      <TooltipPopup side="bottom" align="start">
        <TooltipContent>
          Print Document{' '}
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>P</Kbd>
          </KbdGroup>
        </TooltipContent>
      </TooltipPopup>
    </Tooltip>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left page the keys run from the right.' } } },
  render: () => (
    <Stack gap="lg" align="center" dir="rtl">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>⇧</Kbd>
        <Kbd>⌥</Kbd>
        <Kbd>⌃</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <span>+</span>
        <Kbd>B</Kbd>
      </KbdGroup>
    </Stack>
  ),
};
