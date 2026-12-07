import type { Meta, StoryObj } from '@storybook/react-vite';
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList, ComboboxPopup } from '@workspace/ds/combobox';
import { Icon } from '@workspace/ds/icon';
import { Select, SelectContent, SelectItem, SelectPopup, SelectTrigger, SelectValue } from '@workspace/ds/select';
import { Stack } from '@workspace/ds/stack';
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarSeparator,
  ToolbarToggle,
} from '@workspace/ds/toolbar';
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
  component: Toolbar,
  tags: ['autodocs'],
  argTypes: {
    emphasis: { control: 'inline-radio', options: ['surface', 'solid-subtle', 'ghost'] },
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Toolbar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Toolbar {...args}>
      <ToolbarButton shape="icon" aria-label="Search">
        <Icon name="search" />
      </ToolbarButton>
      <ToolbarButton shape="icon" aria-label="Settings">
        <Icon name="settings" />
      </ToolbarButton>
    </Toolbar>
  ),
};

export const WithGroupsAndSeparator: Story = {
  render: (args) => (
    <Toolbar {...args}>
      <ToolbarGroup>
        <ToolbarButton shape="icon" aria-label="Add">
          <Icon name="plus" />
        </ToolbarButton>
        <ToolbarButton shape="icon" aria-label="Edit">
          <Icon name="edit" />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarButton shape="icon" aria-label="Delete">
          <Icon name="trash" />
        </ToolbarButton>
      </ToolbarGroup>
    </Toolbar>
  ),
};

export const WithToggle: Story = {
  render: (args) => (
    <Toolbar {...args}>
      <ToolbarToggle aria-label="Favorite">
        <Icon name="star" />
      </ToolbarToggle>
      <ToolbarToggle pressed aria-label="Favorite pressed">
        <Icon name="star" />
      </ToolbarToggle>
      <ToolbarButton>Share</ToolbarButton>
    </Toolbar>
  ),
};

export const WithInput: Story = {
  render: (args) => (
    <Toolbar {...args}>
      <ToolbarInput placeholder="Search" aria-label="Search" />
      <ToolbarButton shape="icon" aria-label="Search">
        <Icon name="search" />
      </ToolbarButton>
    </Toolbar>
  ),
};

export const WithSelect: Story = {
  parameters: { docs: { description: { story: 'A `Select` trigger joins the strip like a button and shares its edges.' } } },
  render: (args) => (
    <Toolbar {...args}>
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
      <ToolbarSeparator />
      <ToolbarButton shape="icon" aria-label="Filter">
        <Icon name="list-filter" />
      </ToolbarButton>
      <ToolbarButton shape="icon" aria-label="Settings">
        <Icon name="settings" />
      </ToolbarButton>
    </Toolbar>
  ),
};

export const WithCombobox: Story = {
  parameters: { docs: { description: { story: 'A `Combobox` input runs edge to edge in the strip, beside the buttons that act on it.' } } },
  render: (args) => (
    <Toolbar {...args}>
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
      <ToolbarButton shape="icon" aria-label="Filter">
        <Icon name="list-filter" />
      </ToolbarButton>
      <ToolbarButton shape="icon" aria-label="Settings">
        <Icon name="settings" />
      </ToolbarButton>
    </Toolbar>
  ),
};

export const WithSelectAndCombobox: Story = {
  parameters: { docs: { description: { story: 'A `Select` and a `Combobox` in one strip, split by a separator.' } } },
  render: (args) => (
    <Toolbar {...args}>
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
      <ToolbarSeparator />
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
      <ToolbarButton shape="icon" aria-label="Settings">
        <Icon name="settings" />
      </ToolbarButton>
    </Toolbar>
  ),
};

export const Separators: Story = {
  parameters: { docs: { description: { story: 'A separator stops short of the toolbar edges by default; `bleed` runs it the full height.' } } },
  render: (args) => (
    <Stack gap="lg">
      {([false, true] as const).map((bleed) => (
        <Captioned key={String(bleed)} caption={bleed ? 'bleed' : 'default'}>
          <Toolbar {...args}>
            <ToolbarButton shape="icon" aria-label="Add">
              <Icon name="plus" />
            </ToolbarButton>
            <ToolbarSeparator bleed={bleed} />
            <ToolbarButton shape="icon" aria-label="Edit">
              <Icon name="edit" />
            </ToolbarButton>
          </Toolbar>
        </Captioned>
      ))}
    </Stack>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Stack gap="lg">
      {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
        <Toolbar key={size} {...args} size={size}>
          <ToolbarButton shape="icon" aria-label="Add">
            <Icon name="plus" />
          </ToolbarButton>
          <ToolbarToggle aria-label="Favorite">
            <Icon name="star" />
          </ToolbarToggle>
          <ToolbarSeparator />
          <ToolbarInput placeholder="Search" aria-label="Search" />
        </Toolbar>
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
