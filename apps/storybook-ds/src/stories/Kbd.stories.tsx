import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { InputGroup } from '@workspace/ds/input-group';
import { Kbd } from '@workspace/ds/kbd';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { Tooltip } from '@workspace/ds/tooltip';

const meta = {
  title: 'Components/Kbd',
  component: Kbd.Root,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text', description: 'The key label.' },
    className: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A key cap that names a key or a shortcut. Use `Kbd.Group` to line several keys up. '
          + 'Place it in a `Button`, an `InputGroup.Addon` or a `Tooltip.Content` to show the shortcut of that control.',
      },
    },
  },
} satisfies Meta<typeof Kbd.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Demo: Story = {
  args: { children: 'K' },
  parameters: { docs: { description: { story: 'A single key cap. Use the controls to change its label.' } } },
};

export const Group: Story = {
  parameters: { docs: { description: { story: '`Kbd.Group` lines several keys up in one row, with plain text between them.' } } },
  render: () => (
    <Stack gap="lg" align="center">
      <Kbd.Group>
        <Kbd.Root>⌘</Kbd.Root>
        <Kbd.Root>⇧</Kbd.Root>
        <Kbd.Root>⌥</Kbd.Root>
        <Kbd.Root>⌃</Kbd.Root>
      </Kbd.Group>
      <Kbd.Group>
        <Kbd.Root>Ctrl</Kbd.Root>
        <Text>+</Text>
        <Kbd.Root>B</Kbd.Root>
      </Kbd.Group>
    </Stack>
  ),
};

export const InButton: Story = {
  parameters: { docs: { description: { story: 'A key cap inside a `Button` shows the shortcut that runs it.' } } },
  render: () => (
    <Button variant="outline">
      Accept <Kbd.Root size="xs">⏎</Kbd.Root>
    </Button>
  ),
};

export const InInputGroup: Story = {
  parameters: {
    storyWidth: 'md',
    docs: { description: { story: 'A key cap in an `InputGroup.Addon` shows the shortcut that focuses the input.' } },
  },
  render: () => (
    <InputGroup.Root>
      <Input placeholder="Search..." aria-label="Search" />
      <InputGroup.Addon>
        <Icon name="search" />
      </InputGroup.Addon>
      <InputGroup.Addon align="inline-end">
        <Kbd.Root>⌘ K</Kbd.Root>
      </InputGroup.Addon>
    </InputGroup.Root>
  ),
};

export const InTooltip: Story = {
  parameters: {
    screenshot: 'popup',
    docs: { description: { story: 'In a `Tooltip.Content` the key cap takes a translucent fill so it reads on the dark popup.' } },
  },
  render: (_args, { viewMode }) => (
    <Tooltip.Root defaultOpen={viewMode !== 'docs'}>
      <Tooltip.Trigger render={<Button variant="outline" />}>Print</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner side="bottom" align="start">
          <Tooltip.Popup>
            <Tooltip.Content>
              Print Document{' '}
              <Kbd.Group>
                <Kbd.Root variant="contrast">Ctrl</Kbd.Root>
                <Kbd.Root variant="contrast">P</Kbd.Root>
              </Kbd.Group>
              <Tooltip.Arrow />
            </Tooltip.Content>
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  ),
};

export const Rtl: Story = {
  parameters: { docs: { description: { story: 'In a right-to-left page the keys run from the right.' } } },
  render: () => (
    <Stack gap="lg" align="center" dir="rtl">
      <Kbd.Group>
        <Kbd.Root>⌘</Kbd.Root>
        <Kbd.Root>⇧</Kbd.Root>
        <Kbd.Root>⌥</Kbd.Root>
        <Kbd.Root>⌃</Kbd.Root>
      </Kbd.Group>
      <Kbd.Group>
        <Kbd.Root>Ctrl</Kbd.Root>
        <Text>+</Text>
        <Kbd.Root>B</Kbd.Root>
      </Kbd.Group>
    </Stack>
  ),
};
