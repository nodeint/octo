import type { Meta, StoryObj } from '@storybook/react-vite';
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList, ComboboxPopup } from '@workspace/ds/combobox';
import { Icon } from '@workspace/ds/icon';
import { Select, SelectContent, SelectItem, SelectPopup, SelectTrigger, SelectValue } from '@workspace/ds/select';
import { Stack } from '@workspace/ds/stack';
import { Toolbar } from '@workspace/ds/toolbar';
import { expect, userEvent } from 'storybook/test';

import { Captioned } from '../support/matrix';

const RECORD_TYPES = [
  { label: 'A', value: 'a' },
  { label: 'AAAA', value: 'aaaa' },
  { label: 'CNAME', value: 'cname' },
  { label: 'MX', value: 'mx' },
  { label: 'TXT', value: 'txt' },
] as const;

const DOMAINS = ['example.com', 'example.org', 'octo.dev', 'octo.app', 'internal.octo.dev'] as const;

const meta = {
  title: 'Components/Toolbar',
  component: Toolbar.Root,
  tags: ['autodocs'],
  argTypes: {
    emphasis: { control: 'inline-radio', options: ['surface', 'solid-subtle', 'ghost'] },
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Toolbar.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Toolbar.Root {...args}>
      <Toolbar.Button shape="icon" aria-label="Search">
        <Icon name="search" />
      </Toolbar.Button>
      <Toolbar.Button shape="icon" aria-label="Settings">
        <Icon name="settings" />
      </Toolbar.Button>
    </Toolbar.Root>
  ),
};

export const WithGroupsAndSeparator: Story = {
  render: (args) => (
    <Toolbar.Root {...args}>
      <Toolbar.Group>
        <Toolbar.Button shape="icon" aria-label="Add">
          <Icon name="plus" />
        </Toolbar.Button>
        <Toolbar.Button shape="icon" aria-label="Edit">
          <Icon name="edit" />
        </Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator />
      <Toolbar.Group>
        <Toolbar.Button shape="icon" aria-label="Delete">
          <Icon name="trash" />
        </Toolbar.Button>
      </Toolbar.Group>
    </Toolbar.Root>
  ),
};

export const WithToggle: Story = {
  render: (args) => (
    <Toolbar.Root {...args}>
      <Toolbar.Toggle aria-label="Favorite">
        <Icon name="star" />
      </Toolbar.Toggle>
      <Toolbar.Toggle pressed aria-label="Favorite pressed">
        <Icon name="star" />
      </Toolbar.Toggle>
      <Toolbar.Button>Share</Toolbar.Button>
    </Toolbar.Root>
  ),
};

export const WithInput: Story = {
  render: (args) => (
    <Toolbar.Root {...args}>
      <Toolbar.Input placeholder="Search" aria-label="Search" />
      <Toolbar.Button shape="icon" aria-label="Search">
        <Icon name="search" />
      </Toolbar.Button>
    </Toolbar.Root>
  ),
};

export const WithSelect: Story = {
  parameters: { docs: { description: { story: 'A `Select` trigger joins the strip like a button and shares its edges.' } } },
  render: (args) => (
    <Toolbar.Root {...args}>
      <Select items={RECORD_TYPES} defaultValue="a">
        <SelectTrigger aria-label="Record type">
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          <SelectContent>
            {RECORD_TYPES.map((type) => (
              <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
            ))}
          </SelectContent>
        </SelectPopup>
      </Select>
      <Toolbar.Separator />
      <Toolbar.Button shape="icon" aria-label="Filter">
        <Icon name="list-filter" />
      </Toolbar.Button>
      <Toolbar.Button shape="icon" aria-label="Settings">
        <Icon name="settings" />
      </Toolbar.Button>
    </Toolbar.Root>
  ),
};

export const WithCombobox: Story = {
  parameters: { docs: { description: { story: 'A `Combobox` input runs edge to edge in the strip, beside the buttons that act on it.' } } },
  render: (args) => (
    <Toolbar.Root {...args}>
      <Combobox items={DOMAINS}>
        <ComboboxInput placeholder="Search domains" aria-label="Domain" />
        <ComboboxPopup>
          <ComboboxContent>
            <ComboboxEmpty>No domains found.</ComboboxEmpty>
            <ComboboxList>
              {(domain: string) => <ComboboxItem key={domain} value={domain}>{domain}</ComboboxItem>}
            </ComboboxList>
          </ComboboxContent>
        </ComboboxPopup>
      </Combobox>
      <Toolbar.Button shape="icon" aria-label="Filter">
        <Icon name="list-filter" />
      </Toolbar.Button>
      <Toolbar.Button shape="icon" aria-label="Settings">
        <Icon name="settings" />
      </Toolbar.Button>
    </Toolbar.Root>
  ),
};

export const WithSelectAndCombobox: Story = {
  parameters: { docs: { description: { story: 'A `Select` and a `Combobox` in one strip, split by a separator.' } } },
  render: (args) => (
    <Toolbar.Root {...args}>
      <Select items={RECORD_TYPES} defaultValue="a">
        <SelectTrigger aria-label="Record type">
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          <SelectContent>
            {RECORD_TYPES.map((type) => (
              <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
            ))}
          </SelectContent>
        </SelectPopup>
      </Select>
      <Toolbar.Separator />
      <Combobox items={DOMAINS}>
        <ComboboxInput placeholder="Search domains" aria-label="Domain" />
        <ComboboxPopup>
          <ComboboxContent>
            <ComboboxEmpty>No domains found.</ComboboxEmpty>
            <ComboboxList>
              {(domain: string) => <ComboboxItem key={domain} value={domain}>{domain}</ComboboxItem>}
            </ComboboxList>
          </ComboboxContent>
        </ComboboxPopup>
      </Combobox>
      <Toolbar.Button shape="icon" aria-label="Settings">
        <Icon name="settings" />
      </Toolbar.Button>
    </Toolbar.Root>
  ),
};

export const Separators: Story = {
  parameters: { docs: { description: { story: 'A separator stops short of the toolbar edges by default; `bleed` runs it the full height.' } } },
  render: (args) => (
    <Stack gap="lg">
      {([false, true] as const).map((bleed) => (
        <Captioned key={String(bleed)} caption={bleed ? 'bleed' : 'default'}>
          <Toolbar.Root {...args}>
            <Toolbar.Button shape="icon" aria-label="Add">
              <Icon name="plus" />
            </Toolbar.Button>
            <Toolbar.Separator bleed={bleed} />
            <Toolbar.Button shape="icon" aria-label="Edit">
              <Icon name="edit" />
            </Toolbar.Button>
          </Toolbar.Root>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Stack gap="lg">
      {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
        <Toolbar.Root key={size} {...args} size={size}>
          <Toolbar.Button shape="icon" aria-label="Add">
            <Icon name="plus" />
          </Toolbar.Button>
          <Toolbar.Toggle aria-label="Favorite">
            <Icon name="star" />
          </Toolbar.Toggle>
          <Toolbar.Separator />
          <Toolbar.Input placeholder="Search" aria-label="Search" />
        </Toolbar.Root>
      ))}
    </Stack>
  ),
};

export const FocusedCombobox: Story = {
  parameters: { docs: { description: { story: 'The focus ring of a field in the strip is drawn over its neighbors on every side.' } } },
  play: async ({ canvas }) => {
    await userEvent.tab();
    await userEvent.tab();
    await expect(canvas.getByRole('combobox', { name: 'Domain' })).toHaveFocus();
  },
  render: WithSelectAndCombobox.render,
};
